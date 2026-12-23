import { cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const db = getFirestore();
const notes = [
  "Slow progress still counts.", "Rest is not a reward. Take it anyway.",
  "Send the application. Let them be the ones to say no.", "Call your person. Don't wait for a reason.",
  "You're not late. Your road is just different.", "Save something, even if it's small.",
  "Ask the question. Someone else is wondering too.", "Ship it ugly, then make it fine.",
  "Drink water before you reply that message.", "The year was hard and you're still here. Well done.",
  "Be kind to the you who didn't know better.", "One skill, practised weekly, will surprise you.",
  "Not every argument needs your presence.", "Celebrate the small wins out loud.",
  "Start before you feel ready.",
];
for (const [i, text] of notes.entries()) {
  await db.collection("notes").doc(`seed-${i}`).set({ text, device: "seed", rand: Math.random(), status: "live", featured: i < 6, reportCount: 0, createdAt: new Date() });
}
console.log(`Seeded ${notes.length} notes`);
