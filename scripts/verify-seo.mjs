/**
 * Post-build SEO smoke test. Run against a running server:
 *   node scripts/verify-seo.mjs [baseUrl]
 */
const base = process.argv[2] ?? "http://localhost:3000";

const routes = [
  "/",
  "/airport",
  "/real-estate",
  "/hotels",
  "/tourist-places",
  "/news",
  "/faq",
  "/blog",
  "/about",
  "/contact",
  "/privacy",
  "/blog/bhogapuram-airport-inauguration-pm-modi",
  "/blog/asr-international-airport-complete-guide",
  "/blog/bhogapuram-airport-flights-vtz-code-shift",
  "/blog/how-to-reach-bhogapuram-airport-from-visakhapatnam",
  "/blog/hotels-near-bhogapuram-airport",
  "/blog/bhogapuram-real-estate-after-airport",
  "/blog/bhogapuram-real-estate-before-airport",
  "/blog/bhogapuram-land-plot-prices-investment-guide",
  "/blog/buying-plots-in-bhogapuram-legal-checklist",
  "/blog/tourist-places-near-bhogapuram-airport",
  "/blog/who-was-alluri-sitarama-raju",
  "/blog/bhogapuram-aerotropolis-jobs-economic-impact",
  "/blog/flights-from-bhogapuram-airport",
  "/blog/bhogapuram-airport-code",
  "/blog/is-bhogapuram-airport-started",
  "/blog/bhogapuram-airport-opening-date",
];

const pick = (html, re) => {
  const match = html.match(re);
  return match ? match[1] : null;
};

let failures = 0;
const rows = [];

for (const route of routes) {
  const res = await fetch(base + route);
  const html = await res.text();

  const title = pick(html, /<title>([^<]*)<\/title>/);
  const description = pick(html, /<meta name="description" content="([^"]*)"/);
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const ogImage = pick(html, /<meta property="og:image" content="([^"]*)"/);
  const robots = pick(html, /<meta name="robots" content="([^"]*)"/);
  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  const h2Count = (html.match(/<h2[\s>]/g) ?? []).length;
  const faqCount = (html.match(/"@type":"Question"/g) ?? []).length;
  const internalLinks = new Set(
    [...html.matchAll(/href="(\/[a-z0-9\-/]*)"/g)].map((m) => m[1])
  ).size;

  // Validate every JSON-LD block parses.
  const blocks = [...html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
  )];
  let schemaOk = true;
  for (const block of blocks) {
    try {
      JSON.parse(block[1]);
    } catch {
      schemaOk = false;
    }
  }

  const problems = [];
  if (res.status !== 200) problems.push(`status ${res.status}`);
  if (!title) problems.push("no title");
  else if (title.length > 70) problems.push(`title ${title.length} chars`);
  if (!description) problems.push("no description");
  else if (description.length < 80 || description.length > 185)
    problems.push(`desc ${description.length} chars`);
  if (!canonical) problems.push("no canonical");
  if (!ogImage) problems.push("no og:image");
  if (h1Count !== 1) problems.push(`${h1Count} h1`);
  if (!schemaOk) problems.push("invalid JSON-LD");
  if (blocks.length === 0) problems.push("no JSON-LD");

  if (problems.length) failures++;

  rows.push({
    route,
    title: title ? title.length : 0,
    desc: description ? description.length : 0,
    h1: h1Count,
    h2: h2Count,
    faqs: faqCount,
    links: internalLinks,
    schema: blocks.length,
    robots: robots ? "set" : "-",
    problems: problems.join(", ") || "ok",
  });
}

console.table(rows);
console.log(
  failures === 0
    ? `\nAll ${routes.length} routes passed SEO checks.`
    : `\n${failures} route(s) have problems.`
);

const crawlerFiles = ["/robots.txt", "/llms.txt", "/llm.txt", "/sitemap.xml"];
for (const path of crawlerFiles) {
  const res = await fetch(base + path);
  const text = await res.text();
  const crawlerProblems = [];
  if (res.status !== 200) crawlerProblems.push(`status ${res.status}`);
  if (path === "/robots.txt") {
    if (!/Allow:\s*\//i.test(text)) crawlerProblems.push("missing Allow: /");
    if (!/Sitemap:/i.test(text)) crawlerProblems.push("missing Sitemap");
    if (!/GPTBot/i.test(text)) crawlerProblems.push("missing GPTBot");
  }
  if (path === "/llms.txt" || path === "/llm.txt") {
    if (!/Bhogaapuram\.com/.test(text)) crawlerProblems.push("missing site title");
    if (!/VTZ/.test(text)) crawlerProblems.push("missing VTZ");
    if (!/Canonical answers/.test(text)) crawlerProblems.push("missing canonical answers");
  }
  if (path === "/sitemap.xml") {
    if (!/bhogapuram-airport-code/.test(text)) crawlerProblems.push("missing new blog slugs");
    if (!/llms\.txt/.test(text)) crawlerProblems.push("missing llms.txt");
  }
  if (crawlerProblems.length) {
    failures++;
    console.error(`${path}: ${crawlerProblems.join(", ")}`);
  } else {
    console.log(`${path}: ok (${text.length} bytes)`);
  }
}

process.exit(failures === 0 ? 0 : 1);
