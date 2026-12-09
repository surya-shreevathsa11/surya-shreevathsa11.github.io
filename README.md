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

Rules for this site: no phone number and no location on the pages. Meen Motors work is described in the same detail as the resume (decision 2026-12-09).

## Resume PDF

The source is `resume/resume.html`. To rebuild the PDF, print that HTML to `resume/Surya-Shreevathsa-Resume.pdf` with a headless Chromium (a snap Chromium can only read files under your home folder, so copy the HTML there first). `npm run build` copies the PDF into `public/` automatically; the copy in `public/` is git-ignored, so edit only the one in `resume/`.

## Social preview image

`og/og-card.html` is the source for `public/og.png` (1200x630). It reads the portrait from `public/surya-portrait.jpg`. Render it with a headless Chromium at a 1200x630 window and save the screenshot over `public/og.png`.

## Deploy to GitHub Pages

The site is deployed by `.github/workflows/deploy.yml` on every push to `main`: it runs `npm ci`, `npm run build` (which includes the SEO checks) and publishes `out/`.

One-time setup:

1. Create a public repository named `surya-shreevathsa11.github.io`. That name makes GitHub Pages serve the site at the root, `https://surya-shreevathsa11.github.io/`.
2. In the repository, go to Settings, Pages, and set Source to **GitHub Actions**.
3. Optional: add the repository variable `NEXT_PUBLIC_SITE_URL` (Settings, Secrets and variables, Actions, Variables) once you have a custom domain, for example `https://suryashreevathsa.qd.je`. Without it, the build uses `https://surya-shreevathsa11.github.io`. The value must be an origin: `https://`, no path.

The build uses Node 22 from `.nvmrc`. The post-build SEO check imports `src/content/site.ts` with Node's built-in TypeScript support, so it needs Node 22.18 or newer.

GitHub Pages cannot set custom response headers, so the security headers from the earlier `vercel.json` do not apply. The `llms.txt` file is served as `text/plain` from its `.txt` extension.

## Custom domain from DigitalPlat FreeDomain

The live domain is `suryashreevathsa.qd.je`, registered with DigitalPlat FreeDomain on the free domain slot. Its DNS records are managed in the DigitalPlat dashboard (Domains, the domain, DNS), not in Cloudflare.

Records on the domain (all managed in DigitalPlat):
- `A` for `@` to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
- `CNAME` for `www` to `surya-shreevathsa11.github.io.` (note the trailing dot, so the editor does not append the domain)

The custom domain is set in two places, and both must match:
- `public/CNAME` contains `suryashreevathsa.qd.je`, so GitHub Pages serves the site from that name.
- The repository variable `NEXT_PUBLIC_SITE_URL` is `https://suryashreevathsa.qd.je`, so canonical, Open Graph and sitemap URLs use it.

Check the records from public DNS with `dig A suryashreevathsa.qd.je` and `dig CNAME www.suryashreevathsa.qd.je`. Once the site serves HTTPS, enable **Enforce HTTPS** under Settings, Pages.

Free domains can be flagged by some spam filters and may look less credible to some recruiters, so keep `surya-shreevathsa11.github.io` as a fallback and check email deliverability if you use the domain for mail.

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
  - in GitHub Actions only: any `localhost` URL or a non-https canonical

After deploying:
1. Set the repository variable `NEXT_PUBLIC_SITE_URL` to the exact final URL (including `https://`), then re-run the deploy workflow.
2. Add the site in Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.
3. Run the Rich Results Test and the Schema Markup Validator on the live URL.
4. Put the website URL in your LinkedIn and GitHub profiles. This helps search engines associate the three profiles with the same person.
5. Check the live response headers with `curl -I` for `/llms.txt`, `/robots.txt`, `/sitemap.xml`, `/og.png`, the resume PDF and a bad URL (which should return 404).
