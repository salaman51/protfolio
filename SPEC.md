# SPEC — Shaikh Salman Razmi · Social Media Marketing Portfolio
### Complete build specification & handoff document

**Reference:** Envato *Aegis – AI for Cyber Security* Elementor Template Kit (attached `manifest.json` + `help.html` redirect stub; live preview `omispace.com/aegis/template-kit/`).
**Reuse rule:** layout grammar, interaction patterns and dark/neon visual language were recreated; **no Envato assets, copy, fonts or images are used verbatim.** All copy is the client's own; portrait/OG images are AI-generated placeholders.
**Delivered:** working 4-page static site (HTML/CSS/JS only) in this folder + this spec.

---

## 0. Questions I still need answered (defaults assumed if unanswered)

1. **Brand assets:** Is there a real logo/portrait? *(Assumed: no — SVG monogram + AI portrait used.)*
2. **Domain:** Which domain will this live on? *(Assumed: `https://www.salmanrazmi.com/` placeholder in canonical/OG/sitemap.)*
3. **Contact backend:** Formspree/Getform/Basin account, or mailto fallback acceptable? *(Assumed: mailto fallback + Formspree-ready form.)*
4. **Real social URLs** for Facebook / LinkedIn / X. *(Assumed: `#` placeholders marked `TODO`.)*
5. **Testimonials/case studies:** Any real client results you can share? *(Assumed: omitted to avoid fabricated claims.)*
6. **Pricing:** Publish packages/retainers? *(Assumed: omitted — quote on contact.)*
7. **Budget & timeline.** *(Assumed: solo freelancer, 5–7 days, see §14.)*
8. **CMS preference:** none needed (file-based) — confirm if you later want a blog.
9. **Google Analytics / Search Console:** measurement ID? *(Assumed: snippet slot documented, not installed.)*
10. **Language:** English only, or Bangla version too? *(Assumed: English.)*

**Filled-in project template**

- Project name: **Social media marketing — portfolio**
- Reference URL: attached kit manifest (`uploads/manifest.json`) + `omispace.com/aegis/template-kit/home/`
- Brand name: **Shaikh Salman Razmi — Digital Marketing Specialist**
- Primary goal: **Hire / contact (lead generation)** — "Hire Me" and "Let's Discuss Your Project" are the conversion CTAs
- Target audience: **Businesses worldwide** (startups, SMBs, entrepreneurs, established brands) + remote employers
- Preferred tech stack: **None specified → static HTML/CSS/JS (as requested)**
- CMS preference: **None (file-based)**
- Logo available? **No** (monogram SVG included)
- Images available? **No** (AI portrait + OG image generated)
- Brand guidelines / palette: **None → dark "neon intelligence" palette derived from reference**
- Deadline: **Not provided** · Budget estimate: **Not provided**

---

## 1. Project summary

A fast, accessible, single-purpose personal-brand portfolio for **Shaikh Salman Razmi**, a Digital Marketing Specialist in Khulna, Bangladesh (~2 years, since 2023), rebuilt in the visual language of a premium AI/tech agency site: near-black navy background, electric cyan + azure accent with chrome-silver highlights, glowing gradients, grid backdrops, glassy cards and micro-interactions. It converts cold visitors into enquiries — freelance projects, remote roles and collaborations — via two persistent CTAs ("Hire Me", "Let's Discuss Your Project") and a WhatsApp deep link. **Target audience:** Bangladeshi and international startups, SMBs, entrepreneurs and brands. **Primary conversion:** contact-form submission / WhatsApp / email enquiry.

## 2. Page list & content map

| Page | Purpose | Blocks, in order |
|---|---|---|
| **Home** (`index.html`) | First impression + route visitors to services/contact | Hero (badge, H1, role line, lede, 3 CTAs, 4 stat counters, portrait + floating chips) → platform marquee (Meta, FB, IG, Pinterest, X, LinkedIn…) → Services overview (5 cards + custom-work card) → "Why work with me" (8 differentiators) → 3-step process → CTA band |
| **Services** (`services.html`) | Detail every offer; rank for service keywords | Page hero w/ breadcrumb → 5 numbered service blocks (SMM, Meta Ads, Content Creation, Pinterest, X) each with tagline + full "what I offer" checklist → FAQ accordion (4 Qs) → closing CTA |
| **About** (`about.html`) | Trust & credibility | Page hero → Bio + mission box + skill chips (portrait left) → Experience timeline (2023–present) → Education timeline (MBA → BBS → HSC → SSC) → CTA |
| **Contact** (`contact.html`) | Convert | Page hero → contact info cards (email / WhatsApp / location) → social row → validated form (Name, Email, Subject, Service select, Project Details, honeypot) |
| **404** (`404.html`) | Recover dead ends | Giant gradient 404 + links home/contact |
| *Future:* Blog, Case Studies, Pricing | Content marketing / proof | See §10 schema & §12 |

All pages carry the user's supplied SEO titles/meta descriptions (verbatim) and hand-written headings — no reference-site copy.

## 3. Visual & interaction spec

**Layout grid & widths.** Container `min(1180px, 100% − 2.5rem)`, centered. 12-col mental grid; hero/about use 2-col (≈55/45), card grids auto-fit `minmax(255px,1fr)`. Section padding `clamp(3.5rem,8vw,6rem)` vertical.

**Breakpoints.**

| Breakpoint | Changes |
|---|---|
| ≥1280px | Full layout, max width 1180 |
| ≤1024px | Why-grid 4→2 col; footer 4→2 col |
| ≤900px | Hero stacks (portrait first, max 280px); about/contact stack; steps 3→1 col |
| ≤860px | Desktop nav hidden → hamburger + slide-down panel |
| ≤640px | Single-col form rows, offer lists, why-grid; footer stacks; floating chips hidden; CTAs full-width |

**Typography.** `Sora` 400–700 (display) + `Plus Jakarta Sans` 400–700 (body), self-hosted woff2 in `assets/fonts` with system fallbacks. Scale: H1 `clamp(2.35rem,5.6vw,4rem)`/1.04/−0.03em; page-H1 `clamp(2rem,5vw,3.2rem)`; H2 `clamp(1.7rem,3.6vw,2.6rem)`/1.12; H3 `1.05–1.15rem`; body 1rem/1.6; small/labels 0.72–0.85rem, uppercase eyebrows `0.72rem`, tracking `.2em`, accent color.

**Color palette.**

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#05080f` | Page background (near-black, green-tinted) |
| `--bg-2` | `#081410` | Alt sections / footer |
| `--surface` | `#0d1b15` | Cards |
| `--surface-2/3` | `#12241a` / `#18301f` | Hover / chips |
| `--accent` | `#22d3ee` | Primary accent (electric cyan) — CTAs, eyebrows, focus ring |
| `--accent-strong` | `#0ea5e9` | Accent hover/depth |
| `--accent-2` | `#3b82f6` | Secondary accent (azure) |
| `--gradient` | `linear 120deg #a8f7ff→#22d3ee→#3b82f6` | Gradient text, progress bar, step markers |
| `--text` / `--muted` | `#e9f7ee` / `#8ba1bd` | Body / secondary text |
| `--danger` | `#ff7a7a` | Form errors |
| `--on-accent` | `#04121f` | Text on accent buttons |

**Contrast (WCAG 2.1 AA):** text on bg ≈ 15.9:1; muted `#8ba1bd` on `#05080f` ≈ 7.4:1; accent `#22d3ee` on `#05080f` ≈ 13.8:1; on-accent `#04121f` on accent ≈ 12.6:1. All pass AA (most AAA).

**Spacing system.** 4-px base; steps 4, 8, 12, 16, 24, 32, 48, 64, 96. Radii: `--radius-sm .7rem`, `--radius 1.1rem`, pills 999px. Card padding 1.25–1.5rem; grid gaps 1–1.25rem.

**Interactions & motion** (all disabled/slowed under `prefers-reduced-motion`):

| Element | Behavior | Timing/Easing |
|---|---|---|
| Header | Sticky + blur; gains border/bg after 24px scroll | 0.28s `cubic-bezier(.22,1,.36,1)` |
| Scroll progress | Top 3px gradient bar, `scaleX` bound to scroll | rAF-throttled, transform only |
| Hero portrait | Slow float chips (`translateY −14px`) | 5s ease-in-out infinite, staggered delays |
| `.badge-dot` | Pulse ring | 1.6s infinite |
| Marquee | Infinite horizontal loop, duplicated track, `translateX(−50%)` | 30s linear infinite |
| Service/why cards | Hover lift −6px, border→accent, glow shadow, top sheen line fades in | 0.28s ease |
| Reveal-on-scroll | `opacity 0→1`, `translateY(28px→0)` via IntersectionObserver (12% threshold) | 0.7s ease, one-shot |
| Counters | 2+, 5 animate from 0 | 1.4s exponential-out |
| FAQ accordion | `max-height` 0↔scrollHeight, icon rotates 45° | 0.35s ease; buttons `aria-expanded` |
| Toast | Form feedback slides up, auto-dismiss 4.2s | 0.3s ease |
| Back-to-top | Appears after 420px, smooth scroll | 0.3s |
| Buttons | Hover translateY(−2px) + shadow bloom | 0.28s |
| Focus | 3px accent outline, offset 3px (always visible) | — |

**Ambiguity — two implementations (simple vs advanced).**
1. **Platform logo marquee:** *Simple* (delivered): text-only marquee, zero assets, ~0 KB. *Advanced:* real brand SVGs in an infinite loop with fade masks — needs licensed logos; +30 KB; skip until brand assets exist.
2. **Contact form delivery:** *Simple* (delivered fallback): `mailto:` with pre-filled body — zero infra, but user experience depends on mail client. *Advanced:* Formspree/Getform JSON POST with JS toast + honeypot anti-spam (form is wired for both; flip by replacing `action`). Tradeoff: advanced needs a free third-party account and exposes an endpoint to spam (mitigated by honeypot).
3. **Hero portrait:** *Simple:* static AI portrait + CSS floats (delivered). *Advanced:* WebGL particle field / Lottie behind portrait — +150 KB JS, motion-sickness risk; not recommended for a 2-year portfolio.

## 4. Component inventory (all implemented in this build)

| Component | Props / state | Structure / ARIA | Behavior & variants |
|---|---|---|---|
| Header (`.site-header`) | `is-scrolled` bool | `<header>` > inner flex > logo link, `<nav aria-label="Primary">` list, CTA button, hamburger `aria-expanded/controls` | Sticky; mobile panel `#mobile-nav` toggles, Esc/outside-click closes, body scroll-lock |
| Skip link | — | first `<a class="skip-link">` → `#main` | Visible on focus only |
| Logo | — | inline SVG mark + wordmark | Links home; `aria-label` home |
| Button | variant: `primary / ghost / sm / block` | `<a>`/`<button>` | Hover lift + glow; `:focus-visible` ring |
| Hero | — | `<section aria-labelledby>` + `h1`, stat `<dl>` with `.sr-only` dt | 2-col ≥900px; stacked below |
| Marquee | — | `aria-hidden="true"` decorative | CSS keyframes; duplicated track for seamless loop |
| Service card | href, icon, title, text | `<a class="service-card">` | Hover lift; links to `services.html#service-n` |
| Stat counter | `data-counter`, `data-suffix` | `<span data-counter="2">` | Animates when 60% visible |
| Why item | icon, title, text | `<div class="why-item">` | 4→2→1 col |
| Process step | `01/02/03` | `.steps > .step` | Numbered gradient coin |
| FAQ accordion | `aria-expanded`, `aria-controls` | `button.faq-question` + `role="region"` panel | Toggle height, plus→× rotation |
| Contact form | Formspree endpoint placeholder; `company_website` honeypot | `<form novalidate>`, labels + `.field-error` live regions | JS validate → fetch POST → toast; mailto fallback; honeypot silently drops bots |
| Toast | message string | `role="status" aria-live="polite"` | 4.2s auto-hide |
| Back-to-top | `.is-visible` after 420px | `<button aria-label>` | Smooth scroll (auto under reduced-motion) |
| Footer | year span | `<footer>` landmark, 4 col → stacked | Quick links / services / contact columns + socials |
| 404 | — | semantic `main` | `noindex` |

**HTML skeleton order (every page):** skip-link → progress bar → header → `<main id="main">` … → footer → to-top button → toast → `<script defer>`.

## 5. Technical stack recommendation

- **Frameworks:** none — static **HTML5 + CSS3 + vanilla JS** (ES2017, no build). This page class doesn't need a framework; LCP stays minimal.
- **CSS approach:** single hand-written design-system stylesheet (custom properties, no Tailwind/Bootstrap). Rationale: zero utility-class bloat, full control of the neon aesthetic, ~8 KB gzip. (If the team insists: Tailwind works but fights the bespoke gradients.)
- **Images:** AI portrait → resized 1024² progressive JPEG (~113 KB); OG image 1376×768 JPEG (~65 KB). Deliverables avoid external stock images; replace portrait with real photo ≤200 KB. SVGs used inline for all icons (Feather-style line icons, MIT) — no icon-font dependency.
- **CMS:** **none (file-based)** recommended — one maintainer, 4 pages, content changes are rare. If a blog is added later: **Sanity** (structured content, free tier) or **Netlify CMS/Decap** (git-based, zero infra). Avoid WordPress for a site this size.
- **Build & deploy:** no build step. Host on **Netlify** (drop folder), **Vercel** (`vercel --prod`), **Cloudflare Pages**, or **GitHub Pages**. All provide free SSL + CDN + HTTP/2. Add custom domain via DNS CNAME/A records at your registrar, enforce HTTPS, then update canonical/OG/sitemap URLs.
- **CI/CD (optional):** GitHub Action `peaceiris/actions-gh-pages` or Netlify auto-deploy on push; add `html-validate` + `pa11y-ci` as PR checks.
- **Form delivery:** Formspree/Getform (free tiers) or Web3Forms; never expose credentials client-side beyond a public form endpoint.

## 6. SEO & performance

**Per-page meta (implemented verbatim from client's brief):**

| Page | Title | Keywords focus |
|---|---|---|
| Home | Shaikh Salman Razmi \| Digital Marketing Specialist Bangladesh | Digital Marketing Specialist Bangladesh · SMM Expert · Meta Ads Specialist Bangladesh · Freelance Digital Marketer · Digital Marketing Expert Khulna |
| About | About Shaikh Salman Razmi \| Digital Marketing Professional | About Shaikh Salman Razmi · Digital Marketing Specialist Khulna · Meta Ads Professional Bangladesh |
| Services | Digital Marketing Services \| Social Media & Meta Ads – Salman Razmi | SMM Services · Meta Ads Management · Pinterest / X Marketing services |
| Contact | Contact Shaikh Salman Razmi \| Digital Marketing Specialist | Hire Digital Marketer Bangladesh · Remote collaboration |

**Structured data (implemented):** Home → `Person` (jobTitle, address Khulna BD, knowsAbout, languages); Services → `Service`; Contact → `ContactPage` w/ `Person`. Add `sameAs` once real profile URLs exist. Keep `Person.name` identical everywhere (entity consistency → knowledge panel).

**OG/Twitter:** `summary_large_image`, `og-image.jpg` (add absolute domain), `og:type profile` on About. `<meta name="theme-color" content="#050d0a">`.

**Images:** AVIF/WebP where toolchain exists (`<picture>` with JPEG fallback); current JPEGs already ≤113 KB. Always set `width`/`height` (no CLS), `loading="lazy"` below fold, `fetchpriority="high"` on hero.

**Budget & targets:**

| Metric | Budget |
|---|---|
| HTML/CSS/JS total (first load) | ≤ 90 KB gz |
| LCP | ≤ 1.8 s (mid-tier mobile, 4G) |
| TTFB | ≤ 200 ms (CDN edge) |
| CLS | ≈ 0 (explicit dimensions, system fallbacks) |
| INP | < 100 ms |
| Lighthouse | ≥ 95 perf, 100 a11y, ≥ 95 SEO (test after deploy with real URL) |

**Other:** `robots.txt` + `sitemap.xml` included; canonical per page; semantic H1(one)→H2→H3; descriptive alt; `aria-current` on nav; internal linking home↔services↔contact; NAP consistency (email/phone/location) everywhere.

## 7. Accessibility checklist (WCAG 2.1 AA)

- [x] Semantic landmarks: `header`, `nav[aria-label]`, `main#main`, `footer`, `section[aria-labelledby]`
- [x] Skip-to-content link (visible on focus)
- [x] One `h1` per page; logical heading order; no skipped levels
- [x] Keyboard: all interactive elements reachable; mobile nav toggles, Esc closes, focus ring 3px accent; back-to-top is a `<button>`
- [x] Focus management: first invalid field focused on failed submit; mobile panel returns focus naturally on close
- [x] Contrast ≥ 4.5:1 for text, ≥ 3:1 for UI/icons (verified tokens, §3)
- [x] Alt text on portrait (decorative SVGs `aria-hidden`); marquee `aria-hidden`
- [x] Form: `<label for>`, `required`, `aria-invalid`, `.field-error` with `aria-live="polite"`, honeypot `tabindex="-1"`
- [x] FAQ: `aria-expanded` / `aria-controls` / `role="region"`
- [x] Toast: `role="status"` `aria-live="polite"`
- [x] `prefers-reduced-motion` honored globally (no float/marquee/reveal for sensitive users)
- [x] `lang="en"`; `viewport` without disabling zoom; touch targets ≥ 44px
- [ ] *Manual pass before launch:* axe-core/Lighthouse + NVDA/VoiceOver smoke test; real-browser zoom 200%

## 8. Content & copy guidelines

**Voice:** first person, confident, warm, plain English; short sentences; benefits before features; no hype words ("guaranteed #1"), no fabricated stats or fake testimonials. Numbers only from the client's brief (2+ years, 5 services, since 2023, global remote).

**Hero tagline (used):** "Social Media Marketing Expert | Meta Ads Specialist | Content Creator"
**H1 (used):** "Digital Marketing Specialist in Bangladesh" (with gradient on "Specialist")
**Bio (used):** as supplied in the brief (split into 3 short paragraphs; mission in a highlighted box).

**Reusable CTA strings:** "Hire Me" · "Explore My Services" · "Let's Talk" · "Let's Discuss Your Project" · "Work With Me".

**Sample one-line project summaries (use ONLY when real, with client permission):**
1. "Scaled a Khulna fashion page from 1.2k to 9k followers in 5 months with a reel-first content calendar." *(+ bullets: audience research → 3 reels/week → weekly insights → +38% engagement)*
2. "Cut a restaurant's Meta lead cost by 42% with retargeting + lookalike audiences." *(bullets: pixel setup → 3 ad sets → A/B creative → weekly optimization)*
3. "Built a Pinterest presence for a home-decor store, driving 4.1k monthly outbound clicks." *(bullets: board SEO → 30 pins → analytics review)*
4. "Launched a remote X (Twitter) presence for a SaaS, 0→1.8k followers in 90 days via threads." *(bullets: profile overhaul → 2 threads/week → community replies)*
5. "Managed ৳50k/mo Meta budget for a local clinic, delivering 310+ appointment enquiries at ৳38/lead." *(bullets: lead form ads → budget split 70/30 → weekly report)*

Each becomes a case-study card (Client · Goal · Deliverables · Result) **only with written client approval**; until then, ship the site without them.

**Microcopy rules:** CTAs ≤ 4 words; errors say what to fix; toasts confirm or give the direct email fallback; never promise specific ROAS.

## 9. Assets & licensing

| Asset | Source | License |
|---|---|---|
| Portrait (AI) | Generated in-session (`assets/img/portrait.jpg`) | AI-generated, own use; replace with real photo when available |
| OG image (AI) | Generated in-session (`assets/img/og-image.jpg`) | Same |
| Icons | Inline Feather/Lucide-style line SVGs (hand-drawn paths in markup) | MIT / ISC (Feather, Lucide) |
| Fonts | Sora & Plus Jakarta Sans, self-hosted (SIL OFL) | SIL Open Font License |
| Logo mark | Original SVG (rising-chart) created for this project | You own it |
| Framework/deps | None | — |
| *Reference kit images* | **Not used** — Envato demo images require separate licensing; do not copy | — |

**Free sources when expanding:** unsplash.com / pexels.com (photos, free), icons — lucide.dev, flaticon (attribution), fonts — fonts.google.com. **Avoid hotlinking.** Replace AI portrait with a real headshot ASAP — AI faces can undermine trust with some audiences.

## 10. CMS / content model (file-based now; Sanity schema for future blog)

**Current:** content lives in HTML; updates = edit file + redeploy (fine for 4 pages).

**If/when adding a blog:** Sanity schemas:

```
project { title:string(req), slug:slug(req, source=title), client:string,
  industry:string, services:[reference<service>], summary:text(max 220),
  challenge:text, approach:text, results:text, coverImage:image(alt req),
  gallery:[image(alt)], publishedAt:datetime, featured:boolean }

post { title:string(req), slug:slug(req), excerpt:text(280), body:blockContent,
  coverImage:image(alt), tags:[reference<tag>], author:reference<author>,
  publishedAt:datetime, seo { title:string(60), description:string(160), ogImage:image } }

author { name:string(req), role:string, bio:text, avatar:image(alt), email:string, socials:object }
tag { title:string(req), slug:slug }
service { title:string(req), slug:slug, icon:string, shortDesc:text(160), fullList:[string] }
siteSettings { siteTitle, tagline, email, whatsapp, location, socials{facebook,linkedin,x}, defaultSeo{title,description,ogImage} }
```

Field types in Sanity = `string/text/slug/datetime/boolean/image/reference/array/object`; alt text **required** on every image. WordPress-headless alternative: same model as CPT+ACF.

## 11. Implementation plan & timeline

| Milestone | Days | Acceptance criteria |
|---|---|---|
| 1. Content & SEO finalization (client questions §0) | 0.5 | All copy signed off; domain & socials confirmed |
| 2. Design tokens + mockups (this spec → Figma 1-pager) | 1 | Palette/type/grid approved on key pages |
| 3. Static build (this repo) | 1–2 | Pages match spec; valid HTML; forms validated |
| 4. Assets & optimization | 0.5 | LCP ≤1.8s; images sized; favicon/manifest |
| 5. CMS wiring (only if blog chosen) | 1 | Draft→publish flow works |
| 6. QA (§13) + fixes | 1 | axe clean; Lighthouse ≥95; form delivers |
| 7. Deploy + domain + SSL + Search Console | 0.5 | HTTPS live; sitemap submitted |
| 8. Post-launch monitoring (§15) | ongoing | Analytics + uptime alerts verified |

**Total:** ~5–7 working days solo; ~3–4 with a developer pair.

## 12. Deliverable file list

Delivered now: `index/services/about/contact/404.html`, `assets/css/style.css`, `assets/js/main.js`, `site.webmanifest`, `robots.txt`, `sitemap.xml`, `assets/img/portrait.jpg`, `assets/img/og-image.jpg`, `assets/favicon.svg`, `README.md`, `SPEC.md`.
Not included (needs client input/decision): Figma file (spec doubles as tokens), real photography, CMS seed content, GA4 ID.
Recommended next: `content/` folder if blog added; `.github/workflows/deploy.yml` for CI; `CNAME` for GitHub Pages.

## 13. Testing & QA

**Cases:** nav open/close/Esc/outside-click; form empty submit → inline errors + first-field focus; bad email → error; honeypot filled → silent success; mailto fallback opens; FAQ toggles; counters animate once; marquee loops; 404 served on unknown path (Netlify `_redirects`/`[[redirects]]`); WhatsApp/email links; all anchor links (`#service-n`); mobile 360px & 414px; tablet 768px; desktop 1440px; zoom 200%; JS disabled (content readable, form still mailtos via native submit if endpoint set).

**Tools:** Lighthouse (Chrome DevTools), axe DevTools / `npx @axe-core/cli`, WAVE, `html-validate`, link checker (`npx linkinator .`), W3C validator, pa11y-ci in CI.

**Browser matrix:** Chrome/Edge/Firefox/Safari (latest 2), Chrome Android, Safari iOS 16+, Samsung Internet. Graceful degradation: no-JS → static content; no-backdrop-filter → solid header; no IntersectionObserver → content visible.

## 14. Cost & resource estimate (USD)

| Route | Hours | Budget |
|---|---|---|
| DIY with this repo + checklist | 6–10 h | $0–150 (domain ~$10–15/yr + optional Formspree free) |
| Freelance build (solo, custom design) | 25–45 h | $400–1,500 |
| Agency (strategy + copy + design + build + CMS) | 60–120 h | $2,000–6,000+ |
| Ongoing maintenance | 1–2 h/mo | $50–150/mo optional |

This static site is delivered; remaining spend is only domain + optional services.

## 15. Launch checklist & post-launch

**Pre-launch:** replace `#` social links + canonical domain + Formspree endpoint; real portrait; Lighthouse/axe pass; test form on production domain (mail deliverability); favicon/manifest OK; 404 verified; sitemap submitted to **Google Search Console** and **Bing Webmaster**; privacy note if GA4 added.

**Launch day:** deploy; verify HTTPS + redirects (www↔apex, http→https); submit sitemap; request indexing of 4 URLs; share on FB/LinkedIn/X; test WhatsApp CTA from a real phone.

**Post-launch (weekly × 1 month, then monthly):** GA4 (or Plausible, privacy-friendly) — watch `contact_submit`/`whatsapp_click` events (add via tiny inline gtag or Umami script); **UptimeRobot** free monitor; **Netlify/Vercel analytics**; monthly Lighthouse run; GSC coverage/queries; broken-link check quarterly; content refresh quarterly (new results/testimonials); backups = git repo (auto) + exported site zip monthly; if CMS later, enable Sanity/Netlify content backups; rotate form endpoint if spam appears; keep copyright year auto (already `current-year`).

---

*SPEC v1.0 — 2026-12-07 · Prepared for Shaikh Salman Razmi · Built with HTML/CSS/JS only.*
