// Post-build SEO and content-integrity checks. Runs after `next build`
// (npm "postbuild"), so a broken SEO state cannot be deployed.
// Adapted from the Meen Labs SEO source of truth: one canonical, one h1,
// JSON-LD that is consistent with the visible page, honest claims, no leaks.
//
// Requires Node >= 22.18 (it imports src/content/site.ts using Node's built-in
// TypeScript support). Keep site.ts free of "@/" imports and non-erasable TS.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "out");
const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
};

const site = await import("../src/content/site.ts");
const { identity, faq, services, availability, contentUpdated } = site;

const read = (p) => readFileSync(join(OUT, p), "utf8");
const exists = (p) => existsSync(join(OUT, p));

const unescapeHtml = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
const visibleHas = (html, text) =>
  html.includes(text) || html.includes(escapeHtml(text));

for (const f of [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "og.png",
  "Surya-Shreevathsa-Resume.pdf",
  "manifest.webmanifest",
  "favicon.ico",
  "icon-192.png",
  "icon-512.png",
]) {
  check(exists(f), `missing out/${f}`);
}
if (failures.length) finish();

const html = read("index.html");
const notFound = read("404.html");
const llms = read("llms.txt");
const robots = read("robots.txt");
const sitemap = read("sitemap.xml");

const count = (re, s = html) => (s.match(re) || []).length;
const strict = Boolean(process.env.GITHUB_ACTIONS || process.env.CHECK_PROD);

// ---- head tags ----
check(count(/<h1[\s>]/g) === 1, "page must have exactly one <h1>");
check(
  count(/<link rel="canonical"/g) === 1,
  "page must have exactly one canonical",
);
const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
const title = unescapeHtml(
  (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "",
);
check(
  title.length > 0 && title.length <= 65,
  `title length ${title.length} should be 1-65`,
);
check(/freelance/i.test(title), "title should mention freelance");
const desc = unescapeHtml(
  (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "",
);
check(
  desc.length >= 70 && desc.length <= 160,
  `meta description length ${desc.length} should be 70-160`,
);
check(/freelance/i.test(desc), "meta description should mention freelance");
check(
  /<meta property="og:image" content="[^"]+\/og\.png"/.test(html),
  "og:image should point to /og.png",
);
check(
  /<meta name="twitter:card" content="summary_large_image"/.test(html),
  "twitter:card should be summary_large_image",
);
check(
  !/<meta name="robots" content="[^"]*noindex/.test(html),
  "home page must not be noindex",
);
check(/<html[^>]*lang="en"/.test(html), "html lang=en missing");

// OG image really is 1200x630 (PNG IHDR)
const png = readFileSync(join(OUT, "og.png"));
const w = png.readUInt32BE(16);
const h = png.readUInt32BE(20);
check(w === 1200 && h === 630, `og.png is ${w}x${h}, expected 1200x630`);

// canonical must equal the sitemap <loc>
const loc = (sitemap.match(/<loc>([^<]+)<\/loc>/) || [])[1];
check(
  canonical && loc && canonical === loc,
  `canonical (${canonical}) must equal sitemap loc (${loc})`,
);
check(
  sitemap.includes(`<lastmod>${contentUpdated}`),
  `sitemap lastmod should be contentUpdated (${contentUpdated})`,
);

// strict checks for real deployments
if (strict) {
  for (const [name, text] of [
    ["index.html", html],
    ["robots.txt", robots],
    ["sitemap.xml", sitemap],
    ["llms.txt", llms],
  ]) {
    check(!/localhost/i.test(text), `${name} must not contain localhost`);
  }
  check(
    /^https:\/\//.test(canonical || ""),
    "canonical must be https on a real deployment",
  );
}

// ---- 404 page: noindex, no canonical, no structured data ----
check(
  !/<link rel="canonical"/.test(notFound),
  "404.html must not have a canonical",
);
check(
  !/application\/ld\+json/.test(notFound),
  "404.html must not have JSON-LD",
);
check(
  /<meta name="robots" content="noindex/.test(notFound),
  "404.html must be noindex",
);
check(
  count(/<meta name="robots"/g, notFound) === 1,
  "404.html must have exactly one robots meta",
);

// ---- JSON-LD ----
const ldBlocks = [
  ...html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  ),
];
check(
  ldBlocks.length === 1,
  `expected exactly 1 JSON-LD block, found ${ldBlocks.length}`,
);
let graph = [];
try {
  const data = JSON.parse(ldBlocks[0][1]);
  check(
    data["@context"] === "https://schema.org",
    "JSON-LD @context must be schema.org",
  );
  graph = data["@graph"] || [];
} catch (e) {
  check(false, `JSON-LD does not parse: ${e.message}`);
}
const byType = (t) => graph.filter((n) => n["@type"] === t);
for (const t of ["WebSite", "ProfilePage", "Person", "Service", "FAQPage"]) {
  check(byType(t).length > 0, `JSON-LD missing ${t}`);
}
check(
  byType("Service").length === services.length,
  "Service nodes must match services list",
);
const ldText = JSON.stringify(graph);
for (const banned of [
  "LocalBusiness",
  "aggregateRating",
  "areaServed",
  "telephone",
  "streetAddress",
  "addressLocality",
  '"geo"',
  '"address"',
]) {
  check(!ldText.includes(banned), `JSON-LD must not contain ${banned}`);
}
const person = byType("Person")[0];
check(person?.email === identity.email, "Person email mismatch");
check(
  JSON.stringify(person?.sameAs) ===
    JSON.stringify([identity.linkedin, identity.github]),
  "Person sameAs must be exactly LinkedIn and GitHub",
);

// every {"@id": ...} reference must resolve to a node, and key links must point at the Person
const ids = new Set(graph.map((n) => n["@id"]).filter(Boolean));
const refs = [];
(function collect(value, isRoot) {
  if (Array.isArray(value)) return value.forEach((v) => collect(v, false));
  if (value && typeof value === "object") {
    const keys = Object.keys(value);
    if (!isRoot && keys.length === 1 && keys[0] === "@id")
      refs.push(value["@id"]);
    Object.values(value).forEach((v) => collect(v, false));
  }
})(graph, true);
for (const r of refs)
  check(ids.has(r), `JSON-LD @id reference does not resolve: ${r}`);
const personId = person?.["@id"];
check(
  byType("ProfilePage")[0]?.mainEntity?.["@id"] === personId,
  "ProfilePage.mainEntity must reference the Person",
);
for (const s of byType("Service")) {
  check(
    s.provider?.["@id"] === personId,
    `Service ${s.name} provider must reference the Person`,
  );
}

// FAQ: count, question and answer text all match the visible page
const faqNode = byType("FAQPage")[0];
check(
  faqNode?.mainEntity?.length === faq.length,
  "FAQPage question count must match visible FAQ",
);
faq.forEach((f, i) => {
  const node = faqNode?.mainEntity?.[i];
  check(
    node?.name === f.q,
    `FAQ JSON-LD question ${i + 1} differs from site.ts`,
  );
  check(
    node?.acceptedAnswer?.text === f.a,
    `FAQ JSON-LD answer ${i + 1} differs from site.ts`,
  );
  check(visibleHas(html, f.q), `visible FAQ missing question: ${f.q}`);
  check(visibleHas(html, f.a), `visible FAQ missing answer for: ${f.q}`);
});

// ---- visible content ----
check(visibleHas(html, availability), "availability line missing from page");
const linkRe = (u) => new RegExp(`href="${u.replace(/[/.]/g, "\\$&")}"`, "g");
check(
  count(linkRe(identity.linkedin)) >= 3,
  "LinkedIn link should appear at least 3 times",
);
check(
  count(linkRe(identity.github)) >= 3,
  "GitHub link should appear at least 3 times",
);
check(
  /rel="[^"]*noopener[^"]*"/.test(html),
  "external links need rel=noopener",
);

// ---- llms.txt ----
check(
  llms.startsWith(`# ${identity.name}`),
  "llms.txt must start with the name as H1",
);
check(/^> /m.test(llms), "llms.txt needs a summary blockquote");
for (const needle of [
  identity.email,
  identity.linkedin,
  identity.github,
  availability,
]) {
  check(llms.includes(needle), `llms.txt missing: ${needle}`);
}
check(
  /not yet flashed on hardware/i.test(llms),
  "llms.txt must keep the PlanOS-Z prototype caveat",
);

// ---- icons, manifest, share-image tags ----
check(
  /<link rel="icon"[^>]*href="[^"]*\.svg/.test(html) ||
    /<link rel="icon"/.test(html),
  "page must link an icon",
);
check(
  /<link rel="apple-touch-icon"/.test(html),
  "page must link an apple-touch-icon",
);
check(/<link rel="manifest"/.test(html), "page must link the web manifest");
check(
  /<meta property="og:image:alt"/.test(html) &&
    /<meta name="twitter:image:alt"/.test(html),
  "og/twitter image alt text missing",
);
check(/<meta property="og:locale"/.test(html), "og:locale missing");
check(
  /<meta name="googlebot" content="[^"]*max-image-preview:large/.test(html),
  "googlebot meta should allow large image previews",
);
{
  const m = JSON.parse(read("manifest.webmanifest"));
  check(
    m.name && m.start_url && Array.isArray(m.icons) && m.icons.length >= 2,
    "manifest needs name, start_url and icons",
  );
  for (const i of m.icons)
    check(exists(i.src.replace(/^\//, "")), `manifest icon missing: ${i.src}`);
}

// ---- robots / sitemap ----
check(
  /Allow: \//.test(robots) && /Sitemap: /.test(robots),
  "robots.txt needs Allow and Sitemap",
);
check(
  !/Disallow: \/\s*$/m.test(robots),
  "robots.txt must not block the whole site",
);
check(
  robots.includes(
    `Sitemap: ${new URL(canonical || "http://x").origin}/sitemap.xml`,
  ),
  "robots.txt Sitemap must use the canonical origin",
);
for (const [, u] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  check(
    u.startsWith(new URL(canonical || "http://x").origin),
    `sitemap URL on a different origin: ${u}`,
  );
}

// ---- copy guard across all public text (built output, resume source, resume PDF) ----
function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (name === "_next") continue;
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(html|txt|xml)$/.test(name)) yield p;
  }
}
const banned = [
  [
    /(\+\d{1,3}[ -]?\d{4,}|\b\d{5}[ -]?\d{5}\b|\btel:)/i,
    "phone number or tel: link",
  ],
  [/\b(Bengaluru|Bangalore|Mysuru|Mysore|Kodagu|Karnataka)\b/i, "location"],
  // Meen implementation details (RFID, MOSFET, VESC, 48 V ...) are allowed since
  // 2026-12-09: the owner chose to publish the resume's level of detail.
  [/\b(IRLZ\w*|HM-?10|FreeRTOS|CAN bus)\b/i, "unsupported hardware claim"],
  [
    /\b(top-rated|world-class|guaranteed|cutting-edge|seamless|best (developer|engineer|freelancer|in class))\b/i,
    "unverifiable claim",
  ],
];
const emailRe =
  /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
const imageExt = /\.(png|jpe?g|gif|webp|svg|ico)$/i;

const targets = [...walk(OUT)].map((f) => [
  f.replace(ROOT + "/", ""),
  readFileSync(f, "utf8"),
]);
targets.push([
  "resume/resume.html",
  readFileSync(join(ROOT, "resume/resume.html"), "utf8"),
]);
// The resume PDF is published as supplied by Surya (decision 2026-12-09): it
// intentionally includes contact and location details, so it is not scanned
// by the content rules below. The site pages themselves still are.
for (const [name, text] of targets) {
  for (const [re, label] of banned) {
    const m = text.match(re);
    check(!m, `${name}: contains ${label} (${m && m[0]})`);
  }
  for (const e of text.match(emailRe) || []) {
    if (imageExt.test(e)) continue;
    check(e === identity.email, `${name}: unexpected email ${e}`);
  }
}

finish();

function finish() {
  if (failures.length) {
    console.error("\nSEO checks FAILED:");
    for (const f of failures) console.error(`  - ${f}`);
    process.exit(1);
  }
  console.log("SEO checks passed.");
}
