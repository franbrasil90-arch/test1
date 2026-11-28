# Corre Certo — site

Mobile-first site in Portuguese (pt-BR) for people who want to start delivering through apps in Brazil.
A 6-question quiz recommends a combo of 2–3 apps; city, app and guide pages answer the questions people
search for. Built for low-end Android phones on mobile data.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # recommendation engine + referral code rotation
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` in production (used by metadata, sitemap and robots).

## Pages

| Route | What |
|---|---|
| `/` | Landing page |
| `/teste` | Quiz (the only client-side JavaScript) |
| `/resultado` | Recommended combo with requirements and sign-up buttons |
| `/bonus` | Weekly bonus board by city |
| `/apps`, `/apps/[app]` | App directory and one guide per app |
| `/cidades`, `/cidades/[cidade]` | Cities and one page per city |
| `/cidades/[cidade]/[app]` | 18 city × app pages (search landing pages, FAQ structured data) |
| `/guias`, `/guias/[slug]` | 4 how-to guides |
| `/como-funciona` | How recommendations work and how the site earns money |
| `/termos`, `/privacidade` | Terms of use and LGPD privacy policy (drafts for legal review) |
| `/r/[app]-[cidade]` | Sign-up redirect: logs the click, rotates referral codes under their caps |

## Where things live

| Path | What |
|---|---|
| `data/catalog.ts` | Apps (incl. brand colours), cities, bonuses, referral codes — **sample data** |
| `data/guides.ts` | Guide content |
| `lib/recommend.ts` | Rules-based recommendation engine |
| `lib/codes.ts` | Referral code rotation (in-memory store; swap for a database later) |
| `components/ui.tsx`, `components/bits.tsx` | Layout, brand, icons, shared blocks |
| `app/globals.css` | Design system (tokens at the top) |
| `public/img` | Photos as WebP at 480 and 960px, plus `og.jpg` for link previews |

Brand: Big Shoulders Display (headlines) + Hanken Grotesk (text), ink `#111111`, paper `#F2EDE4`,
signal green `#19E27A`. Photos were generated in Figma (file "Corre Certo — Brand & Imagery").

## Before real traffic

- [ ] Replace the sample bonuses, approval times and referral links in `data/catalog.ts`, then set `SAMPLE_DATA = false`.
- [ ] Confirm each app's brand colour (`brand` in `data/catalog.ts`) against its official guidelines.
- [ ] Fill in the company details marked `[...]` in `/termos` and `/privacidade` and have a lawyer review them.
- [ ] Confirm the domain (`correcerto.com.br` is assumed) and set `NEXT_PUBLIC_SITE_URL`.
- [ ] Move code usage counts and click events to a database (the redirect currently logs to stdout).
