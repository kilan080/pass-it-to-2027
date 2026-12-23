# Pass It to 2027

1. `npx create-next-app@latest pass-it --ts --tailwind --app --no-src-dir` (import alias `@/*`)
2. Copy these files into it, replacing the defaults. Then `npm i firebase-admin`.
3. In Firebase: create a Firestore database, publish `firestore.rules`, and download a service account key.
4. Create `.env.local` (never commit it):
   FIREBASE_SERVICE_ACCOUNT='<the key JSON on one line>'
   HASH_SALT=<any long random string>
5. `node --env-file=.env.local scripts/seed.mjs`
6. `npm run dev`. The first submit logs a link to create the index (status + rand). Open it.
7. Deploy on Vercel with the same two variables.

Optional: set a Firestore TTL policy on `limits.expiresAt`.
