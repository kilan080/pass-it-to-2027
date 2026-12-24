import Link from "next/link";
import { db } from "@/lib/db";

export const revalidate = 300;

export default async function Wall() {
  const latest = await db
    .collection("notes")
    .orderBy("createdAt", "desc")
    .limit(60)
    .get();
  const docs = latest.docs.filter((d) => d.data().status === "live");
  return (
    <main>
      <p className="brand">Pass It to 2027</p>
      <h1>The wall</h1>
      {docs.length === 0 && <p>No notes yet. Leave the first line.</p>}
      {docs.map((d) => (
        <p className="card" key={d.id}>
          “{d.data().text}”
        </p>
      ))}
      <Link className="btn" href="/">
        Leave your own line
      </Link>
    </main>
  );
}
