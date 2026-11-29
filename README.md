# Manuvantar Technologies website

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lenis · Lucide

See **STRATEGY.md** for the audit, sitemap, service-group model, service ↔ industry map, SEO plan and the list of content still needed.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values as needed
npm run dev                  # http://localhost:3000
```

Production: `npm run build && npm start`. The site deploys as-is to Vercel or Netlify, or to any Node 20+ host.

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical domain (default `https://manuvantar.com`) |
| `NEXT_PUBLIC_GA_ID` | GA4 ID. Analytics loads only if this is set |
| `GOOGLE_SITE_VERIFICATION` | Search Console HTML-tag token |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Mail server for the contact form |
| `CONTACT_TO`, `CONTACT_FROM` | Recipient and sender addresses for enquiries |

Without SMTP settings the form logs submissions to the console in development. In production it shows a message asking visitors to email info@manuvantar.com. Spam protection: a honeypot field, a minimum fill time and per-IP rate limiting. To add Cloudflare Turnstile or reCAPTCHA later, start in `app/api/contact/route.ts`.

## Editing content

All copy is typed data in `content/`, so no page code needs to change:

| File | What it controls |
|---|---|
| `content/groups.ts` | The four capability groups and their service order |
| `content/services.ts` | The ten service pages (copy, offerings, FAQs, SEO) |
| `content/industries.ts` | The ten industry pages (challenges, FAQs, SEO) |
| `content/connections.ts` | **The service ↔ industry map.** Add a line here and the link appears on the service page, the industry page, the homepage selector and the capability map |
| `content/work.ts` | Portfolio. Only entries with `published: true` are shown |
| `content/insights.ts` | Articles |
| `content/site.ts` | Email, address, social links |

These files are CMS-ready. To move to a headless CMS (Sanity, Contentful, Strapi and others), replace the exported arrays with fetches that return the same shapes (`content/types.ts`).

## Images and video

`components/Plate.tsx` draws original line illustrations wherever real assets are missing. To use real media, pass a source:

```tsx
<Plate visual="wireframe" src="/work/pump/cover.jpg" alt="3D cutaway of pump assembly" />
<Plate visual="wireframe" src="/work/pump/poster.jpg" video="/work/pump/preview.mp4" />
```

Keep preview videos short (5–10 s), muted, H.264 MP4, under about 3 MB.

## Brand and motion

- **Palette:** brand navy `#003B89` (from the existing logo) on warm paper `#F5F3EF`, deep navy `#031634` for dark sections, sky `#9CC2FF` for highlights on navy, and a small signal orange `#FF7A33` used only for hero highlights and map hover states. The tokens are in `app/globals.css`.
- **Logo:** `components/Logo.tsx` (vector redraw of the existing mark) and `app/icon.svg` (favicon).
- **Motion components:** `Loader` (intro, once per session), `ScrollMarquee` (scroll-linked giant type), `ScrollPath` (line drawn by scrolling), `DrawOnView` (line drawings draw themselves in), `CapabilityNetwork` (interactive service × industry infographic), `CountUp`, `ProcessLine` (approach timeline filled by scrolling), `Parallax`, `HeroCanvas`.

## Service explainer videos

A service shows a click-to-play explainer at the top of its page when it has a `video` entry in `content/services.ts`
(files in `public/video/<slug>/`: video, poster, captions). The page also gets a transcript and `VideoObject` schema.
Production files for re-rendering or making new videos are in `video-src/`.

## Accessibility and motion

- Skip link, visible focus states, semantic landmarks, one H1 per page, labelled form fields with inline errors.
- With `prefers-reduced-motion`, smooth scrolling, reveals, page transitions and the hero animation are all turned off.
- Mega menus work with keyboard (toggle buttons, Escape to close).
