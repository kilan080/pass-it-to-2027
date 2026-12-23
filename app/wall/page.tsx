import Link from "next/link";
import { db } from "@/lib/db";

export const revalidate = 60;

export default async function Wall() {
  const snap = await db.collection("notes").where("featured", "==", true).where("status", "==", "live").limit(30).get();
  return (
    <main>
      <p className="brand">Pass It to 2027</p>
      <h1>The wall</h1>
      {snap.empty && <p>No favourites yet. Leave the first line.</p>}
      {snap.docs.map((d) => <p className="card" key={d.id}>“{d.data().text}”</p>)}
      <Link href="/">Leave your own line</Link>
    </main>
  );
}
