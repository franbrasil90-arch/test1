# Corre Certo — site MVP

Landing page, 6-question quiz, recommendation results, weekly bonus page and the `/r/` referral redirect for
the "Copiloto del repartidor" strategy. Portuguese (pt-BR), built mobile-first for low-end Android phones.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # recommendation engine + code rotation
npm run build
```

## What's where

| Path | What |
|---|---|
| `app/page.tsx` | Landing page |
| `components/Quiz.tsx` | Quiz (the only client-side JS) |
| `app/resultado/page.tsx` | Result: 2–3 recommended apps, requirements, sign-up buttons |
| `app/bonus/page.tsx` | Public bonus tracker by city |
| `app/r/[slug]/route.ts` | Sign-up redirect: logs the click, picks a referral code under its cap |
| `middleware.ts` | Stores first-touch UTM parameters in a cookie |
| `lib/recommend.ts` | Rules-based recommendation engine |
| `lib/codes.ts` | Referral code rotation (in-memory store, swap for Supabase later) |
| `data/catalog.ts` | Platforms, cities, bonuses and codes — **sample data** |

## Before real traffic

- [ ] Replace everything in `data/catalog.ts` with the verified referral inventory, then set `SAMPLE_DATA = false`.
- [ ] Load real ambassador referral links into `referralCodes`.
- [ ] Confirm the domain (`correcerto.com.br` is assumed in metadata and the share text).
- [ ] Legal review of `/privacidade` and `/termos` (drafts).
- [ ] Move code usage counts and click events to the database (the redirect currently logs to stdout).
