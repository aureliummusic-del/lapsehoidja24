# Lapsehoidja24 / Babysitter24

Find trusted babysitters near you – fast and easy. Lapsehoidja24 – where care meets trust.

- Tech: Next.js 16 (App Router), Tailwind v4, next-intl v4, Firebase (Auth + Firestore)
- Localized routes: /et (default), /en, /ru

## Quick start

1) Install deps

```bash
npm install
```

2) Create `.env.local` in project root (see docs/ENV.sample)

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_ADMIN_EMAILS=your@email
```

3) Run dev server

```bash
npm run dev
```

Open:
- http://localhost:3000/et
- http://localhost:3000/en
- http://localhost:3000/ru

## Firebase setup (free Spark tier)

1) Create a Firebase project at https://console.firebase.google.com
2) Add a Web App → copy the config to `.env.local` vars above
3) Enable Authentication → Sign-in method → Email link (passwordless)
4) Enable Firestore Database → Start in production or test mode
5) Security rules (starter, tighten later):

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /babysitters/{doc} {
      allow read: if true;
      allow create: if request.auth != null;
      // In production, restrict updates/deletes to admins via custom claims.
      allow delete, update: if request.auth != null;
    }
    match /bookings/{doc} {
      allow read: if true;
      allow create: if true;
    }
    match /reviews/{doc} {
      allow read: if true;
      allow create: if true;
    }
  }
}
```

## Vercel deployment

1) Push this repo to GitHub (or import directly in Vercel)
2) In Vercel → New Project → Import
3) Build command: `next build`
4) Output directory: `.next`
5) Add environment variables (same as `.env.local`)
6) Deploy → After deploy, set `NEXT_PUBLIC_SITE_URL` to your Vercel URL and redeploy

## Features implemented (MVP)

- Public listings with filters (city, age group, experience)
- Post babysitter offer (email-link auth)
- Admin dashboard (allowlist via `NEXT_PUBLIC_ADMIN_EMAILS`) for deleting listings
- i18n (ET/EN/RU) with localized routes and middleware
- Responsive minimalist theme: white / blue (#2563EB) / light pink (#FCE7F3)

## Project structure

- `app/[locale]/*` localized pages (home, listings, post, admin)
- `i18n/*` routing + request config
- `messages/*` translation files (nested keys)
- `lib/firebase.ts` Firebase init + email-link auth helpers
- `lib/data.ts` Firestore helpers
- `components/*` UI components (Header, LanguageSwitcher, Auth, ListingCard)

## Notes

- Contact is mailto link for MVP; chat can be added later.
- Bookings and reviews collections are scaffolded; forms can be added.
- Migrate middleware to proxy in a follow-up.

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
