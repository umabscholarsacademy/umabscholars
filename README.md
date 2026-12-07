# UMAB Scholars Academy – Next.js site

Next.js (App Router) + TypeScript + Tailwind CSS v4, converted from the original static HTML/CSS/JS site.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type-checks)
npm start
```

> `next/font` downloads Poppins and Nunito from Google **at build time** (it then self-hosts them),
> so the first `npm run dev` / `npm run build` needs an internet connection.

## Routes

| Route | File | Old URL (now 301-redirects here) |
| --- | --- | --- |
| `/` | `app/page.tsx` | `/index.html` |
| `/programs` | `app/programs/page.tsx` | `/programs.html` |
| `/team` | `app/team/page.tsx` | `/team.html` |
| `/contact` | `app/contact/page.tsx` | `/contact.html` |
| 404 | `app/not-found.tsx` | `404.html` |

Also generated: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`.

## Project layout

```
app/          routes, layout (fonts, base metadata), globals.css (Tailwind theme + tokens)
components/   Navbar, Footer, Hero/PageHero, Programs, Team, Faq, ContactSection, ContactForm, ...
lib/          site.ts (name, phone, WhatsApp, analytics IDs), data.ts (all page content),
              seo-content.ts + seo.ts (metadata), schema.ts (JSON-LD), ui.ts (shared class strings)
public/       favicons, og-image-v2.jpg, images/logo.png, images/poster.webp, images/team/*.jpg
```

Edit programs, team, features and steps in `lib/data.ts`, FAQ text in `components/Faq.tsx`, and the
phone number, WhatsApp link, map link and analytics IDs in `lib/site.ts`.

## Things to know

* **Images:** every image is rendered with `next/image`, which creates the small WebP/AVIF sizes on demand.
  Only the full-size originals are kept in `public/` — the pre-resized copies from the old site
  (`logo-52.webp`, `team-*-130.webp`, `poster-400.avif`, …) are no longer needed.
* **Navigation:** on the home page the menu scrolls to sections (as before); on the other pages it links to routes.
* **Analytics:** Google Analytics (`G-8PD7N8RCEZ`) and Tag Manager (`GTM-NM98FNH6`) still load only after the
  first interaction or ~5 s after page load. Change the IDs in `lib/site.ts`.
* **Custom domain:** set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) so canonical, OpenGraph,
  sitemap and JSON-LD URLs use it. Default is `https://umabscholars.vercel.app`.
* **Sitemap dates:** the `lastModified` date in `app/sitemap.ts` is the one from the old `sitemap.xml`.
