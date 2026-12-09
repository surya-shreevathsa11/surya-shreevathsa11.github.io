# Surya Shreevathsa: website handbook

Everything about this site in one place: what it is, how it looks, what it says, how it ranks and gets quoted, how it ships, and the rules it follows. Last updated 2026-12-09.

Older notes in this folder are partly superseded: `docs/STYLE.md` describes an earlier "Blueprint" look (blue and copper) and `docs/CONTENT.md` still carries the old role line and software-first emphasis. Where they disagree with this file, this file wins.

---

## 1. At a glance

| | |
|---|---|
| Owner | Surya Shreevathsa K. S. |
| Live URL | https://surya-shreevathsa11.github.io/ |
| Repo | https://github.com/surya-shreevathsa11/surya-shreevathsa11.github.io (branch `main`) |
| Hosting | GitHub Pages, deployed by GitHub Actions on every push to `main` |
| Stack | Next.js 16 (App Router, `output: "export"`, `trailingSlash`), React 19, Tailwind CSS v4 (`@theme`), TypeScript, ESLint, Prettier |
| Node | 22.18 or newer (`.nvmrc`); the post-build check imports TypeScript directly |
| Type | One-page static portfolio, no backend, no cookies, no analytics, no forms |
| Positioning | Embedded systems engineer. Web and app work exists but is never labelled "primary" or "secondary" |
| Availability line | "Open to freelance, contract and full-time roles" |
| Contact | Email, LinkedIn, GitHub only. No phone, no location on the site |
| Single source of truth | `src/content/site.ts` |

### Custom domain history

`suryashreevathsa.qd.je` (DigitalPlat FreeDomain) was set up on 2026-12-04 and dropped on 2026-12-09. GitHub could not issue its HTTPS certificate (state `bad_authz`) even though the DNS records were correct, so the site is **GitHub Pages only**. There is no `public/CNAME`. If a domain is ever added: add `public/CNAME`, set the repo variable `NEXT_PUBLIC_SITE_URL` to the new origin, and let the certificate finish before enforcing HTTPS.

---

## 2. Brand kit

### 2.1 Idea

Warm paper, near-black ink, one hot orange. Big tight type, generous space, and motion that feels physical. The look follows ashishtewari.in (the reference the redesign copied) with Surya's own content, illustration and imagery. The site should read as an embedded engineer's site through order, scale and imagery, without announcing it.

### 2.2 Colour tokens (`src/app/globals.css`, `@theme`)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#f4f2ee` | Page background, theme colour |
| `ink` | `#0e0e0e` | Text, buttons, icon strokes |
| `ink-2` | `#2a2927` | Secondary text, dark cards |
| `muted` | `#67635c` | Body copy on paper |
| `dim` | `#8a867f` | Labels, captions, the grey half of the statement |
| `line` | `rgba(14,14,14,0.11)` | Hairlines, borders |
| `accent` | `#ff4d1f` | Brand orange: favicon, CTAs, highlights |
| `hero` | `#e98a33` | Hero panel and star pattern warmth |
| `panel` | `#fffaf5` | Light cards on orange |
| `brown` | `#1d0902` | Deep brown text and cards |
| `brown-2` | `#7d5a47` | Soft brown |
| `amber` | `#bd5105` | Copper accent text |
| `cvcard` | `#f6ece3` | Résumé card |
| `sand` | `#ece9e3` | Neutral blocks |

Rules: orange is the only saturated colour. No gradients except the warm hero panel and image fades. No glow, no neon, no purple-blue "AI" gradients (the owner rejected these twice). Flat fills, hairlines and real photography or renders.

### 2.3 Typography (next/font, loaded in `src/app/layout.tsx`)

| Font | Variable | Used for |
|---|---|---|
| Inter | `--font-inter` (`font-sans`) | Body and most headings |
| Mona Sans | `--font-mona` | Display accents |
| Big Shoulders (800) | `--font-big` | The huge hero and closing name |
| Martian Mono | `--font-martian` | Small uppercase labels and captions |
| Spline Sans Mono | `--font-spline` | Chip text, code-like details |

Headlines use tight negative tracking (around `-0.05em`), weight 600 to 650. Statement headline class: `.t-stmt`, `clamp(2.8rem, 6.7vw, 6.04rem)`.

### 2.4 Logo and icon

- **Name mark:** the text "Surya Shreevathsa" (header and hero logo come from `identity.alternateName`). The long form "Surya Shreevathsa K. S." is the formal name used in metadata and the résumé.
- **Favicon / app icon:** a bold black "S" built from a circuit trace (square 45-degree bends, round caps) on the brand orange `#ff4d1f`, rounded square. Source: `src/app/icon.svg`. Generated: `src/app/favicon.ico` (16, 32), `src/app/apple-icon.png` (180, full-bleed), `public/icon-192.png`, `public/icon-512.png` (full-bleed, also used as maskable). The S is drawn as a path, not a font, so it renders identically everywhere.
- **Do not** put a coloured background behind the S other than orange, and keep the S black.

### 2.5 Imagery

- **Illustration:** `public/surya-illustration.webp`, a flat character illustration of Surya (no beard shading, no dark circles, no tilt, upright posture). It follows the cursor in the hero.
- **Portrait photo:** `public/surya-portrait.jpg` (750x1000), used for structured data and the résumé; the hero uses the illustration, not the photo.
- **Work images:** `public/work/*.webp`, real renders and screenshots (KiCad 3D renders of the ECU and buck boards composited on flat `#1b1a18`, Blender renders of FreeCAD enclosures, terminal and dashboard screenshots for software). Card images have `fit` (cover or contain), optional `bg` and `credit`.
- **Share card:** `public/og.png` (1200x630), built from `og/og-card.html`.

### 2.6 Motion

- Launch loader on the first visit per session (`sessionStorage.launched`); skipped for reduced motion. A pre-paint inline script adds `ld` to `<html>`; the hero entrance runs when `hero-in` is added.
- Hero entrance uses compositor-only transforms and CSS transitions with timings copied from the reference.
- Cursor: custom cursor and an image/badge trail under the statement (round skill badges, fine pointers only).
- Scroll reveals via `InView` / `Reveal`. Everything has `prefers-reduced-motion` fallbacks and CSS fail-safes so content is never stuck hidden.

### 2.7 Voice

Plain, specific, first person, short sentences. No hype words ("world-class", "cutting-edge", "seamless", "guaranteed", "best developer"); the build fails on these. Say what was built, what it does, and what state it is in (shipped, prototype, open source).

Headline statement (current): "If it has a processor and a job to do, I can build it." with the grey line "That's my work." Supporting line used in places: "Board, firmware and enclosure."

---

## 3. Page structure

Single page (`src/app/page.tsx`), in order:

1. **Loader** and **Hero**: name, "Embedded systems engineer" caption, intro panel, CV download, illustration that follows the cursor.
2. **Statement** (`#intro`): the headline, a row of skill chips (every résumé skill, in résumé order), three columns (What I do / Who it's for / What you get), star pattern and the cursor badge trail.
3. **Selected work** (`#works`, "Projects" in nav): grouped cards. Meen Vel ECU, companion firmware and in-car agent, dual-battery powertrain, ECU hardware (sense board and buck PSU), PlanOS-Z, electric go-kart, CloGem, Varalabs booking platform, ClipGem, Pixii Market Intel, then a final **Enclosures** group (FreeCAD: Meen Vel ECU, buck PSU, sense board, 300 W 20 A buck module, RIDEN XL7015 module).
4. **Services** (`#services`): "What I do" list with images, then a **Skills** block (`#skills`) grouped as the résumé groups them.
5. **Process**: Requirements, Design, Build, Launch and support (flat schematic-line glyphs).
6. **About** (`#about`): statement and illustration.
7. **Résumé** (`#resume`, also anchors `#experience`, `#education`): experience, education, certifications, tools, download card.
8. **FAQ** (`#faq`): six questions (see 5.6).
9. **Closing / contact** (`#contact`): big "SURYA" lockup, portrait and links.
10. **Footer.**

Navigation: About, Services, Skills, Experience, Projects, FAQ, Contact, plus a "Start a project" button (mailto with a subject line).

---

## 4. Content rules

Content lives in `src/content/site.ts`. Pages, JSON-LD, llms.txt and the checks all read from it, so they cannot drift. Bump `contentUpdated` whenever public content changes; it drives the sitemap `lastmod` and `ProfilePage.dateModified`.

Hard rules:

- **No phone number and no city or location** anywhere on the site, in metadata, in JSON-LD or in llms.txt. The résumé PDF is published exactly as Surya supplied it (decision 2026-12-09) and is therefore not scanned by the content check.
- **No labels** such as primary, secondary, first or second for any kind of work.
- **"Software" means web development and app work**, never embedded software.
- **Avoid vehicle- or car-specific wording in general copy** (hero, statement, services, metadata, JSON-LD). Vehicles appear only in the real Meen Vel project descriptions, so the site does not limit Surya to automotive or to non-robotics embedded work.
- **Meen Motors work:** real images and résumé-level detail are allowed (owner decision 2026-12-09). The HV/LV electrical diagram must never be shown in full, only the small partial fragment already used. Do not publish anything beyond what the résumé says without asking.
- **Honest status:** PlanOS-Z is a prototype that has not yet been flashed on hardware (the check enforces this caveat in `llms.txt`). Do not present blocked or open work as shipped. Third-party models (for example XHM603) are excluded.
- **No fabricated proof:** no invented client names, testimonials, ratings or statistics.
- Unverifiable claims and unsupported hardware claims (for example IRLZ parts, HM-10, FreeRTOS, "CAN bus") fail the build.

Résumé skills (source: the résumé PDF, mirrored in `skills` in `site.ts`):

- **Embedded:** Teensy 4.1, ESP32, Arduino, PlatformIO, ESP-IDF, Zephyr RTOS
- **Languages:** C, C++, Python
- **Electronics and hardware:** digital, analog and power electronics, KiCad, PCB design, schematic design, soldering, FreeCAD, enclosure design
- **Communication:** UART, SPI, I2C, USB, BLE, Wi-Fi
- **Systems:** Linux, Embedded Linux, Raspberry Pi
- Spoken: English, Kannada, Hindi (shown in About, not in the skills block)

---

## 5. SEO, AEO and GEO

The approach is adapted from the Meen Labs site (`/data/Meen/meen-core/meen-labs`): one canonical per page, one H1, JSON-LD that mirrors visible content, honest claims, a sitemap that matches the canonical, and an `llms.txt` for AI assistants. It is scaled down to a single page and does not copy Meen Labs' multi-page service and work routes. Meen Labs' studio-specific rules (Bangalore address, phone, Organization schema) are deliberately **not** copied: this is a personal site with no location or phone.

### 5.1 Where the URL comes from (`src/lib/site-url.ts`)

1. `NEXT_PUBLIC_SITE_URL` if set (must be an `https://` origin, no path).
2. Otherwise, in GitHub Actions: `https://surya-shreevathsa11.github.io`.
3. Otherwise (local builds): `http://localhost:3000`.

The repo variable `NEXT_PUBLIC_SITE_URL` was deleted on 2026-12-09. Leave it unset. If it is ever set to an old domain, canonical, Open Graph, robots and sitemap all follow it silently, which is exactly what went wrong once.

### 5.2 Metadata

- **Title:** "Surya Shreevathsa | Embedded Engineer & Freelance Developer" (must be at most 65 characters and mention freelance).
- **Description:** "Surya Shreevathsa K. S. is an embedded systems engineer open to freelance, contract and full-time work: firmware, PCB design, enclosures, plus web and apps." (70 to 160 characters, mentions freelance, no vehicle wording).
- **Canonical:** `/` (set in `page.tsx` only, so the 404 gets none).
- **Robots meta:** `index, follow`, plus `googlebot` with `max-image-preview:large` and `max-snippet:-1`.
- **Open Graph:** type `profile` (first name Surya, last name Shreevathsa), locale `en_IN`, site name, title, description, URL and the share image with width, height and alt text.
- **Twitter:** `summary_large_image` with the same image and alt text.
- **Other:** authors, creator, publisher, keywords, category, `formatDetection` off (stops phones auto-linking), `alternates.types` pointing at `/llms.txt`, theme colour `#f4f2ee`, `lang="en"`.

### 5.3 Share card and link previews

- File: `public/og.png`, 1200x630 PNG (the build checks the exact size). Source: `og/og-card.html`.
- Layout: orange S badge and "Embedded Systems Engineer", big name "Surya Shreevathsa", the statement, an "Open to freelance, contract and full-time roles" pill, a skills line (ESP32, Teensy 4.1, KiCad, C / C++, FreeCAD), and the illustration on a warm brown-orange panel.
- To regenerate: copy `og/og-card.html` and `public/surya-illustration.webp` into a folder under the home directory (the snap Chromium cannot read `/tmp`), keep the relative path `../public/surya-illustration.webp`, then run headless Chromium with `--window-size=1200,630 --screenshot=og.png`, and copy the result to `public/og.png`. Delete the temporary folder afterwards.
- Apps cache previews. After changing the card, refresh LinkedIn with Post Inspector and Facebook/WhatsApp with the Sharing Debugger.

### 5.4 Icons and manifest

`src/app/icon.svg`, `favicon.ico`, `apple-icon.png` (Next adds the `<link>` tags) and `src/app/manifest.ts` (web manifest with 192 and 512 icons, `display: standalone`, paper background and theme). See 2.4 for how to regenerate the icons.

### 5.5 robots.txt and sitemap.xml

- `src/app/robots.ts`: `Allow: /` for everyone, plus explicit allow for AI search and assistant crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended), and the `Sitemap:` line on the canonical origin. Nothing is blocked. To block AI training crawlers later, give them their own `Disallow: /` rule.
- `src/app/sitemap.ts`: the home page first (must equal the canonical; includes the share image and portrait as image entries) and the résumé PDF. `lastmod` is `contentUpdated`.
- After any domain change, submit the new sitemap in Google Search Console and Bing Webmaster Tools. Verification needs the owner's account.

### 5.6 Structured data (JSON-LD, `src/lib/structured-data.ts`)

One `@graph` on the home page, all linked by `@id`:

- `WebSite`, `ProfilePage` (with `mainEntity`, `primaryImageOfPage`, `dateCreated`, `dateModified`), `Person` (name, alternate name, job title, description, email, `sameAs` = exactly LinkedIn and GitHub, `knowsAbout` = site topics plus every résumé skill, `knowsLanguage`, `worksFor`, `alumniOf`, `makesOffer`), two `ImageObject` nodes (portrait and share card), one `Service` per service, and `FAQPage`.
- Deliberately absent (and enforced by the build): `LocalBusiness`, `aggregateRating`, `areaServed`, `telephone`, any address or geo.
- Every `@id` reference must resolve to a node; every `Service.provider` points at the `Person`; the FAQ in JSON-LD must match the visible FAQ word for word.

### 5.7 AEO (answer engines) and GEO (generative engines)

What helps an assistant quote Surya correctly:

- **Direct answers on the page.** The FAQ answers the questions people actually ask: availability for freelance work, project types, booking sites with payments, hardware and software together, what can be said about the Meen Motors work, and how to make contact. Each answer is short and self-contained, and is mirrored in `FAQPage` JSON-LD.
- **Plain facts in the first screen.** The statement, availability line and the skill chips state role, skills and availability in text, not only in images.
- **`/llms.txt`** (`src/app/llms.txt/route.ts`, served as `text/plain`): H1 name, one-paragraph summary, background, skills grouped as on the résumé, services, selected projects (Meen Motors items described by purpose), boundaries, FAQ, links (portfolio, résumé PDF, LinkedIn, GitHub) and contact. Built from `site.ts`. No major AI search engine has confirmed it reads this file, so treat it as a cheap extra, not a ranking lever.
- **Consistent entity data.** The same name, role and links appear in the title, JSON-LD, llms.txt, résumé and footer. Keep `identity` in `site.ts` as the only place to change them.
- **Crawlable by design.** Static HTML with the content in the markup (no client-only text), semantic headings (one H1), descriptive alt text, and a résumé PDF that is linked and in the sitemap.
- **Off-site signals** (not code, worth doing): keep the LinkedIn headline, GitHub profile README and pinned repos aligned with the site's wording; link the site from both; list it in Google Search Console; get the site mentioned on the project repos (CloGem, ClipGem, PlanOS-Z, Pixii) with a link back.

### 5.8 404 page

`src/app/not-found.tsx`: a branded "That page isn't here." page with a link home. It is `noindex` (Next adds this itself), has no canonical and no JSON-LD. The build fails if any of that changes.

### 5.9 Accessibility notes that also help SEO

One `<h1>`, skip-friendly landmarks (`<main id="main">`), keyboard-reachable controls, visible focus, alt text on every image, contrast checked on text over the orange hero, reduced-motion fallbacks.

---

## 6. Build, checks and deployment

### 6.1 Commands

```bash
npm ci               # install
npm run dev          # dev server (use --webpack if Turbopack hits the file-watch limit)
npm run lint         # eslint
npx tsc --noEmit     # typecheck
npm run build        # prebuild copies the résumé, next build, postbuild runs the SEO checks
```

`npm run build` runs `scripts/copy-resume.mjs` first (copies `resume/Surya-Shreevathsa-Resume.pdf` into `public/`), then `next build`, then `scripts/check-seo.mjs`. A failing check fails the build, so a broken SEO state cannot deploy.

Run Prettier on files you touched, not the whole `src` tree (it reformats files that should stay as they are).

### 6.2 What `scripts/check-seo.mjs` enforces

- Required outputs exist: `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `og.png`, the résumé PDF, `manifest.webmanifest`, `favicon.ico`, both app icons.
- One `<h1>`, one canonical; title length and "freelance"; description length and "freelance"; `og:image` is `/og.png` at exactly 1200x630; `twitter:card` is `summary_large_image`; alt text, `og:locale`, large image preview, icon, apple-touch-icon and manifest links; manifest icons exist.
- Canonical equals the first sitemap `<loc>`; sitemap `lastmod` equals `contentUpdated`; robots has `Allow` and `Sitemap`, never blocks the whole site, and uses the canonical origin; every sitemap URL is on that origin.
- On real deployments (`GITHUB_ACTIONS` or `CHECK_PROD`): no `localhost` anywhere and an `https` canonical.
- 404: noindex, exactly one robots meta, no canonical, no JSON-LD.
- JSON-LD: exactly one block, valid, the node types in 5.6, no banned types, every `@id` resolves, FAQ matches the page and `site.ts`.
- Visible content: availability line present; LinkedIn and GitHub links at least three times each; external links use `rel="noopener"`.
- `llms.txt`: H1 name, summary blockquote, email, LinkedIn, GitHub, availability, and the PlanOS-Z prototype caveat.
- Copy guard over built text, the résumé source and `resume/resume.html`: no phone numbers or `tel:`, no city or state names, no unsupported hardware claims, no hype words, no email except the one in `identity`.

To test the production URL locally: `GITHUB_ACTIONS=true npm run build`.

### 6.3 Deployment (`.github/workflows/deploy.yml`)

Push to `main` (or run the workflow by hand) runs: checkout, Node from `.nvmrc`, `npm ci`, `npm run build` (with `NEXT_PUBLIC_SITE_URL` set from the repo variable if one exists, otherwise `https://surya-shreevathsa11.github.io`), upload `out/`, deploy to Pages. A deploy takes about 45 seconds. Pages source must be **GitHub Actions** (Settings, Pages).

GitHub Pages cannot set custom response headers, so security headers are not available. Static files keep their normal MIME types (`llms.txt` is `text/plain` from its extension).

If the site shows a stale redirect or old domain after a settings change, re-run the latest deploy workflow.

### 6.4 Local preview

The review setup serves `out/` with no caching: `/data/personal-projs/.claude/serve_nocache.py` on port 3000 (launch config `portfolio-site`). It only updates when `npm run build` is re-run. A hidden or background browser pane stalls animations, so bring the preview pane forward before judging motion.

---

## 7. Repository map

| Path | Purpose |
|---|---|
| `src/content/site.ts` | All copy and data (identity, SEO strings, skills, projects, services, FAQ, résumé, statement) |
| `src/app/layout.tsx` | Fonts, global metadata, viewport, pre-paint loader script |
| `src/app/page.tsx` | The page, page-level SEO, JSON-LD script |
| `src/app/globals.css` | Tokens, hero entrance timings, loader, fail-safes |
| `src/app/robots.ts`, `sitemap.ts`, `manifest.ts`, `llms.txt/route.ts` | Generated crawler and AI files |
| `src/app/not-found.tsx` | 404 |
| `src/app/icon.svg`, `favicon.ico`, `apple-icon.png` | Favicon set |
| `src/lib/site-url.ts` | Origin resolution (see 5.1) |
| `src/lib/structured-data.ts` | JSON-LD graph |
| `src/components/` | Hero, SiteHeader, Works, ServicesList, Skills, Process, Closing, ImageTrail, Loader, CustomCursor, and shared pieces |
| `public/` | `og.png`, icons, illustration, portrait, `work/*.webp`, résumé PDF (copied at build) |
| `resume/` | Résumé PDF (as supplied) and `resume.html` |
| `og/og-card.html` | Source of the share card |
| `scripts/` | `copy-resume.mjs`, `check-seo.mjs` |
| `docs/` | This file, plus the older `CONTENT.md` and `STYLE.md` |
| `.github/workflows/deploy.yml` | Build and deploy |
| `AGENTS.md` | Written by `next dev` (Next.js agent notes); not part of the site, leave it out of commits unless you want it |

---

## 8. Common tasks

- **Change copy, skills, projects, FAQ, links:** edit `src/content/site.ts`, bump `contentUpdated`, run `npm run build`. The FAQ in the page and JSON-LD update together.
- **Add a project:** add it to `projects` (with an `org`, `status` and `what`), add its image to `public/work/` and a `CARDS` entry. Meen Motors items: check section 4 first.
- **Change the share card:** edit `og/og-card.html`, regenerate `public/og.png` (5.3), rebuild, then refresh link-preview caches.
- **Change the favicon:** edit `src/app/icon.svg`, regenerate the PNGs and `.ico` (2.4), rebuild.
- **Change the résumé:** replace `resume/Surya-Shreevathsa-Resume.pdf` (and `resume/resume.html` if it should match), bump `contentUpdated`, rebuild.
- **Add a custom domain:** see 1 (custom domain history) and 5.1.
- **Check the live site:**

```bash
curl -sI https://surya-shreevathsa11.github.io/ | head -1
curl -s https://surya-shreevathsa11.github.io/robots.txt
curl -s https://surya-shreevathsa11.github.io/sitemap.xml
curl -s https://surya-shreevathsa11.github.io/llms.txt | head -20
```

---

## 9. Open items and known gaps

- Google Search Console and Bing Webmaster Tools are not set up (need the owner's accounts); submit the sitemap once they are.
- The résumé PDF contains contact and location details by the owner's choice; the site pages do not.
- No analytics are installed on purpose. Add a privacy-friendly one only if wanted, and update this file and the privacy expectations of the page.
- `docs/STYLE.md` and parts of `docs/CONTENT.md` are out of date (see the top of this file) and could be rewritten or removed.
- Vehicle-specific wording still appears in a few general places that were not part of the agreed rewording: the hero sub line, the "Selected work" side note, the résumé card text and the project group intro. The statement and "What I do" text are already neutral.
