# Surya Shreevathsa portfolio

Next.js (App Router, static export) and Tailwind CSS, with a blueprint-style design.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run lint
```

## Edit content

All public copy lives in `src/content/site.ts`. The reviewed wording is in `docs/CONTENT.md` and the design notes are in `docs/STYLE.md`.

Rules for this site: no phone number, no location, and Meen Motors work is described by purpose only (why it exists, what it does, what it solves).

## Resume PDF

The source is `resume/resume.html`. To rebuild the PDF, print that HTML to `resume/Surya-Shreevathsa-Resume.pdf` with a headless Chromium (a snap Chromium can only read files under your home folder, so copy the HTML there first). `npm run build` copies the PDF into `public/` automatically; the copy in `public/` is git-ignored, so edit only the one in `resume/`.

## Social preview image

`og/og-card.html` is the source for `public/og.png` (1200x630). It reads the portrait from `public/surya-portrait.jpg`. Render it with a headless Chromium at a 1200x630 window and save the screenshot over `public/og.png`.

## Deploy to Vercel

Use Node 22 or newer (`engines` in `package.json`, `.nvmrc`). The post-build SEO check imports `src/content/site.ts` using Node's built-in TypeScript support, which needs Node 22.18 or newer. In Vercel, set Project Settings, General, Node.js Version to 22.x or 24.x.

1. Push this folder to a Git repository and import it in Vercel (framework: Next.js; output is static).
2. Set the environment variable `NEXT_PUBLIC_SITE_URL` to the final public URL, for example `https://yourname.us.kg`. It is used for canonical, Open Graph and sitemap URLs.
3. Add your custom domain under Project Settings, Domains, and follow the DNS records Vercel shows.

## Custom domain from DigitalPlat FreeDomain

DigitalPlat FreeDomain only registers the name and delegates it to external nameservers. It has no DNS record editor and no hosting, so DNS records must be created in an external DNS service (the FreeDomain guide uses Cloudflare as its example).

1. Create a free account with an external DNS service (for example Cloudflare) and add your full domain there as a new zone. Copy every nameserver hostname it assigns.
2. Register the name at https://dash.domain.digitalplat.org/ (for example a `.us.kg` name) and enter those nameserver hostnames, never IP addresses, during registration or in the domain's nameserver settings.
3. In Vercel, add the domain to the project (Project Settings, Domains) and note the exact DNS records it asks for.
4. Create those records in the external DNS service. Vercel typically asks for an `A` record for the root domain and a `CNAME` for `www`. If you use Cloudflare, set these records to DNS only (grey cloud) so Vercel can issue the HTTPS certificate.
5. Check delegation with `dig NS yourname.us.kg`, wait for propagation, and confirm that Vercel shows the domain as valid and HTTPS works.
6. Set `NEXT_PUBLIC_SITE_URL` to the final URL and redeploy.

Free `.us.kg` style domains can be flagged by some spam filters and may look less credible to some recruiters, so keep the `*.vercel.app` address as a fallback and check email deliverability if you use the domain for mail.

## SEO and structured data

Approach adapted from the Meen Labs SEO/AEO/GEO source of truth, scaled to a single-page site.

- **Static HTML:** the page is prerendered, so crawlers and AI bots get full content, metadata and structured data without running JavaScript.
- **Head:** title and description mention freelance work, one canonical, Open Graph and Twitter large-image card using `public/og.png`, and `max-image-preview: large`. The canonical and robots tags live in `src/app/page.tsx`, so the 404 page stays `noindex` with no canonical and no structured data.
- **Structured data** (`src/lib/structured-data.ts`): `WebSite`, `ProfilePage`, `Person` (with `sameAs` to LinkedIn and GitHub and `makesOffer`), six `Service` nodes and `FAQPage`. There is no telephone, address, `areaServed`, `LocalBusiness` or ratings. `dateCreated` and `dateModified` come from `siteCreated` and `contentUpdated` in `src/content/site.ts`: bump `contentUpdated` by hand when you change the content.
- **What to expect from rich results:** since 2023 Google shows FAQ rich results only for well-known government and health sites, so this site will not get FAQ rich results. `ProfilePage` and `Person` markup helps search engines understand who you are and link your site, LinkedIn and GitHub, but it does not guarantee any special result.
- **Answers for assistants:** the visible FAQ and the `FAQPage` markup come from the same array in `src/content/site.ts`. `/llms.txt` is generated from the same content. No major AI search engine has confirmed that it reads `llms.txt`, so treat it as a low-cost extra. `robots.txt` allows all crawlers.
- **Guardrails:** `npm run build` ends with `scripts/check-seo.mjs`, which fails the build on:
  - a missing or duplicate h1 or canonical, or a canonical that differs from the sitemap URL
  - a bad title or description length, or a wrong OG image size
  - a 404 page that is indexable or has a canonical or structured data
  - JSON-LD that does not parse, has an unresolved `@id`, or whose FAQ differs from the visible FAQ
  - a phone number, location, extra email, Meen implementation term or banned claim in the built pages, `llms.txt`, the resume source or the resume PDF text
  - on Vercel only: any `localhost` URL or a non-https canonical

After deploying:
1. Set `NEXT_PUBLIC_SITE_URL` in Vercel to the exact final URL (including `https://`), then redeploy.
2. Add the site in Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.
3. Run the Rich Results Test and the Schema Markup Validator on the live URL.
4. Put the website URL in your LinkedIn and GitHub profiles. This helps search engines associate the three profiles with the same person.
5. Check the live response headers with `curl -I` for `/llms.txt`, `/robots.txt`, `/sitemap.xml`, `/og.png`, the resume PDF and a bad URL (which should return 404).
