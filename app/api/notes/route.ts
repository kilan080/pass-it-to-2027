import { createHash, randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isDistress, problemWith } from "@/lib/filter";

async function allow(key: string, max: number) {
  const hour = Math.floor(Date.now() / 3_600_000);
  const id = createHash("sha256").update(`${process.env.HASH_SALT}:${key}:${hour}`).digest("hex");
  const ref = db.collection("limits").doc(id);
  return db.runTransaction(async (tx) => {
    const count = (await tx.get(ref)).data()?.count ?? 0;
    if (count >= max) return false;
    tx.set(ref, { count: count + 1, expiresAt: new Date((hour + 2) * 3_600_000) });
    return true;
  });
}

async function strangerNote(device: string) {
  const live = db.collection("notes").where("status", "==", "live").orderBy("rand");
  let docs = (await live.startAt(Math.random()).limit(5).get()).docs;
  let found = docs.find((d) => d.data().device !== device);
  if (!found) {
    docs = (await live.limit(10).get()).docs;
    found = docs.find((d) => d.data().device !== device);
  }
  return found ? { id: found.id, text: found.data().text as string } : null;
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim().replace(/\s+/g, " ") : "";
  const distress = isDistress(text);
  const problem = distress ? null : problemWith(text);
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });

  const device = req.cookies.get("device")?.value ?? randomUUID();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!distress && (!(await allow(`ip:${ip}`, 20)) || !(await allow(`dev:${device}`, 3)))) {
    return NextResponse.json({ error: "Too many notes for now. Try again in an hour." }, { status: 429 });
  }

  await db.collection("notes").add({
    text: text.slice(0, 500), device, rand: Math.random(),
    status: distress ? "held" : "live",
    featured: false, reportCount: 0, createdAt: new Date(),
  });

  const res = NextResponse.json(distress ? { support: true } : { note: await strangerNote(device) });
  res.cookies.set("device", device, { httpOnly: true, sameSite: "lax", maxAge: 31_536_000 });
  return res;
}
