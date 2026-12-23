import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const device = req.cookies.get("device")?.value;
  if (!device) return NextResponse.json({ ok: false }, { status: 401 });

  const note = db.collection("notes").doc(id);
  const report = note.collection("reports").doc(device);
  await db.runTransaction(async (tx) => {
    const [n, r] = await Promise.all([tx.get(note), tx.get(report)]);
    if (!n.exists || r.exists) return;
    const count = n.data()!.reportCount + 1;
    tx.set(report, { createdAt: new Date() });
    tx.update(note, { reportCount: count, ...(count >= 3 && { status: "hidden" }) });
  });
  return NextResponse.json({ ok: true });
}
