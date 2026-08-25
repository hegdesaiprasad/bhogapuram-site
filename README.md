# Bhogaapuram.com

A fast, multi-page, SEO/AEO/GEO-optimised information portal for **Bhogapuram, Andhra Pradesh**
and the **Alluri Sitarama Raju International Airport** (ASR International Airport, IATA: `VTZ`).

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4** and
**shadcn/ui**. Every route is statically prerendered, so pages ship as HTML with no client-side
data fetching on the critical path.

---

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint    # eslint
```

### SEO smoke test

With a server running, this checks every route for title length, description length,
canonical, `og:image`, a single `h1`, and valid parseable JSON-LD:

```bash
node scripts/verify-seo.mjs http://localhost:3000
```

---

## Before you go live — 6 required edits

Everything below lives in **`lib/site.ts`** unless stated otherwise.

| # | What | Where | Why |
|---|---|---|---|
| 1 | Google HTML verification file | `public/googleebc89b1f14d5119f.html` | Served at `/googleebc89b1f14d5119f.html` for Search Console → *HTML file* method. |
| 2 | `googleSiteVerification` | `lib/site.ts` / `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional alternate: paste the token from Search Console → *HTML tag* method. |
| 3 | `bingSiteVerification` | `lib/site.ts` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Same for Bing Webmaster Tools. Optional but cheap. |
| 4 | `url` | `lib/site.ts` | Set to your canonical host — `https://www.bhogaapuram.com` or `https://bhogaapuram.com`. **Pick one and never change it.** Every canonical, sitemap entry and JSON-LD `@id` derives from this. |
| 5 | `email`, `phone`, `socials` | `lib/site.ts` | Real contact details are an E-E-A-T signal and feed the `Organization` schema. |
| 6 | Supabase leads migration | `supabase/migrations/20260825112207_leads.sql` | Apply it so validated contact, property, hotel and advertising enquiries are stored and visible at `/admin/leads`. |

---

## Google Search Console — do this first, then request indexing

The airport inauguration is a spike event. Being indexed **within hours** rather than weeks is
the whole game. Follow this order.

### 1. Verify the property

1. Go to [Google Search Console](https://search.google.com/search-console) → *Add property*.
2. Choose **Domain** property (`bhogaapuram.com`) if you can add a DNS TXT record — it covers
   every subdomain and both protocols in one go. Otherwise choose **URL prefix**
   (`https://www.bhogaapuram.com`).
3. **HTML file method (already wired):** Search Console → *HTML file upload*. The file
   `public/googleebc89b1f14d5119f.html` is served at:

   ```
   https://www.bhogaapuram.com/googleebc89b1f14d5119f.html
   ```

   Redeploy, confirm that URL returns the verification line, then click *Verify*.
4. **HTML tag method (alternate):** copy the token out of the meta tag
   (`<meta name="google-site-verification" content="THIS_PART">`) into the
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` env var (or `siteConfig.googleSiteVerification`).
   Redeploy, then click *Verify*. The tag is emitted by `app/layout.tsx` only when set.

### 2. Submit the sitemap

Search Console → *Sitemaps* → submit:

```
https://www.bhogaapuram.com/sitemap.xml
```

The sitemap is generated at build time from `app/sitemap.ts` and always includes every static
route plus every blog post, with sensible `priority` and `changeFrequency` values.

### 3. Force-index the money pages

Search Console → *URL Inspection* → paste the URL → **Request indexing**. Do these first,
in this order (Google rate-limits this, so spend the quota where it matters):

```
https://www.bhogaapuram.com/
https://www.bhogaapuram.com/airport
https://www.bhogaapuram.com/blog/bhogapuram-airport-inauguration-pm-modi
https://www.bhogaapuram.com/news
https://www.bhogaapuram.com/blog/bhogapuram-airport-flights-vtz-code-shift
https://www.bhogaapuram.com/real-estate
https://www.bhogaapuram.com/hotels
https://www.bhogaapuram.com/faq
```

### 4. Same day, do these too

- **Bing Webmaster Tools** — import directly from Search Console, then use *IndexNow*, which
  is near-instant. Bing data also feeds ChatGPT search.
- **Google Business Profile** — if there is a physical office, create one. Local packs are
  the fastest route to "near me" traffic.
- **Get three or four real inbound links.** Local news sites, an Andhra Pradesh subreddit,
  a Quora answer, LinkedIn, a press release. For a brand-new domain this matters more than
  any on-page tweak — it is what gets the crawler to come back tomorrow instead of next month.
- **Post the inauguration article to social** with the OG image. Social shares drive first crawls.

### 5. Then monitor

- Search Console → *Pages* to confirm indexing status.
- Search Console → *Performance* → filter to queries containing `bhogapuram` to see what is
  actually landing. Write more of whatever wins.
- Re-request indexing for `/news` and `/airport` whenever you add a significant update.

---

## What has been built for SEO, AEO and GEO

### Classic SEO
- **Static prerendering** for every route — HTML arrives complete, no hydration needed to read it.
- **Canonical URLs** on every page via `alternates.canonical`.
- **Title templates** — `%s | Bhogaapuram.com`, with hand-written titles under 60 characters.
- **Meta descriptions** of 140–160 characters, written per page.
- **Keyword clusters** in `lib/site.ts` (`airport`, `realEstate`, `stay`, `travel`, `local`),
  applied per route with `keywordsFor(...)`.
- **`app/sitemap.ts`** — full XML sitemap, auto-updating.
- **`app/robots.ts`** — with ~20 AI crawlers explicitly allowed (see below).
- **`app/feed.xml`** — RSS for every post.
- **Semantic HTML** — one `h1` per page, ordered headings, `<time datetime>`, `<table>` with
  `<caption>` and `<th scope>`, `aria-labelledby` on sections, skip-to-content link.
- **Dynamic OG images** generated per route and per blog post via `next/og`.
- **Internal linking** — every page links to at least four others; the footer carries a
  "popular searches" block that gives Google an anchor-text map of the whole site.
- **Mobile-first, accessible, fast.** No layout-shifting hero images, fonts loaded with
  `display: swap`, zero blocking third-party scripts.

### AEO — Answer Engine Optimisation
Getting quoted in Google's AI Overviews, "People also ask" and voice results.

- **`QuickAnswer` block** on every significant page: a 40–70 word, self-contained answer placed
  above the fold, styled distinctly, and marked as `speakable` in JSON-LD. This is the passage
  extraction models lift.
- **`FAQPage` schema everywhere** — every blog post carries 7–10 FAQs, and `/faq` carries
  30+ questions grouped by theme. Answers are written to stand alone with zero context.
- **Question-shaped headings** — "How far is Bhogapuram airport from Visakhapatnam?" rather
  than "Distance".
- **Fact tables** — `KeyFacts` renders label/value tables that answer engines extract verbatim.
- **Explicit entity naming** — "Alluri Sitarama Raju International Airport (ASR International
  Airport, IATA: VTZ) at Bhogapuram" is repeated rather than pronouns, because extraction
  models lose the referent.

### GEO — Generative Engine Optimisation
Being retrievable and citable by ChatGPT, Perplexity, Claude and Gemini.

- **`/llms.txt`** — a curated Markdown map of the site with a verified fact block at the top,
  telling models what this domain is authoritative about and where each canonical answer lives.
- **AI crawlers allowed by name** in `robots.ts`: `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`,
  `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Amazonbot`,
  `meta-externalagent`, `CCBot` and more.
- **Sourced, verifiable claims.** Every post carries a `sources` array linking to The Hindu,
  the Times of India, The New Indian Express and Ministry of Civil Aviation notifications.
  Generative engines weight citable, attributable content far more heavily.
- **Balanced content.** Risks and caveats are stated plainly — particularly in the property
  guides. Hype does not get cited; measured analysis does.

### Structured data emitted
`Organization` (as `NewsMediaOrganization`), `WebSite` with `SearchAction`, `Airport`,
`Event` (the inauguration), `BlogPosting`, `FAQPage`, `BreadcrumbList`, `ItemList`,
`CollectionPage`, `TouristAttraction`, `AboutPage`, `ContactPage`, `WebPage` with
`SpeakableSpecification`.

Validate with the [Rich Results Test](https://search.google.com/test/rich-results) and
[Schema Markup Validator](https://validator.schema.org/) after deploying.

---

## Project structure

```
app/
  layout.tsx              Root layout, fonts, global metadata, site-wide JSON-LD
  page.tsx                Home
  airport/page.tsx        Flagship pillar page — the primary ranking target
  real-estate/page.tsx    Land prices, micro-markets, risks
  hotels/page.tsx         Hotels, OYO, Airbnb, homestays by area
  tourist-places/page.tsx Beaches, temples, Araku, Borra Caves
  news/page.tsx           Milestone timeline
  faq/page.tsx            30+ Q&As — the dedicated AEO page
  blog/page.tsx           Blog index
  blog/[slug]/page.tsx    Article template + per-post OG image
  about, contact, privacy, search
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg
  feed.xml/route.ts       RSS
  llms.txt/route.ts       AI-engine site map

components/
  site-header, site-footer, mobile-nav, page-header
  content-blocks.tsx      Section, SectionHeading, QuickAnswer, KeyFacts,
                          KeyTakeaways, StatGrid, CtaBand
  faq-section, post-card, countdown, json-ld, contact-form,
  search-client, brand-mark, social-icons
  ui/                     shadcn/ui components

content/blog/             10 long-form posts as typed .tsx modules
  index.ts                Registry — add new posts here

lib/
  site.ts                 Single source of truth: config, verified airport facts,
                          navigation, keyword clusters
  seo.ts                  buildMetadata + every JSON-LD builder
  blog.ts, blog-types.ts  Blog registry, helpers and types
```

---

## Adding a new blog post

1. Create `content/blog/<slug>.tsx` exporting `meta: PostMeta` and a default component.
2. Register it in `content/blog/index.ts`.

Everything else — the route, the sitemap entry, the RSS item, the OG image, `BlogPosting` and
`FAQPage` schema, related-post links and the search index — is derived automatically.

Keep to the house rules that make the content rank:

- `quickAnswer`: 40–70 words, standalone, names the entity and the key number.
- 6–9 `<h2>` sections with `id`s that match the `toc` array.
- Question-shaped headings.
- 7–10 FAQs, each answer 40–90 words and complete on its own.
- At least four internal links.
- Real `sources`. Never invent a statistic.

---

## Content accuracy

Airport facts are drawn from Ministry of Civil Aviation gazette notifications and national
press coverage from July 2026, and are centralised in `lib/site.ts` so they cannot drift
between pages. Property prices are **market estimates** and are labelled as such wherever
they appear.

If a fact changes, update `lib/site.ts` — the airport page, the home page, `/llms.txt` and
the structured data all read from it.

---

## Deploying

The site is a standard Next.js app and deploys to Vercel with no configuration:

```bash
npx vercel --prod
```

Point `bhogaapuram.com` at the deployment, choose **one** canonical host (with or without
`www`) and set the same value in `siteConfig.url`. Then work through the Search Console
checklist above.
