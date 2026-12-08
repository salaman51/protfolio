# Shaikh Salman Razmi — Digital Marketing Specialist Portfolio

Personal brand and digital marketing portfolio for **Shaikh Salman Razmi**, Digital Marketing Specialist based in Rupsha, Khulna, Bangladesh. Built with React, TypeScript, Vite, and Tailwind CSS, pre-configured for one-click publishing to **GitHub Pages**.

## Included Pages & Features

- **Home** — Hero introduction, 4-column career highlights, platform marquee, 6-card services overview, why-work-with-me breakdown, 3-step workflow, and CTA.
- **Services** — Detailed deep-dives into Social Media Marketing (SMM), Meta Ads & Paid Advertising, Content Creation & Management, Pinterest Marketing, and Twitter (X) Marketing, plus an interactive FAQ accordion.
- **About** — Bio, mission statement, core skills, experience timeline (2023–present), and academic background (MBA, BBS, HSC, SSC).
- **Contact** — Direct email, WhatsApp (`+880 1953-327957`), location details, and a validated inquiry form (Formspree-ready with automatic `mailto:` fallback).
- **SEO & PWA Ready** — Includes `robots.txt`, `sitemap.xml`, `site.webmanifest`, Open Graph & Twitter Card tags, JSON-LD `Person` schema, and branded `404.html`.

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy workflow
├── public/
│   ├── assets/img/                # Brand logo, portrait, OG image, favicons & PWA icons
│   ├── 404.html                   # Branded 404 page for GitHub Pages
│   ├── robots.txt                 # Search crawler directives
│   ├── site.webmanifest           # PWA manifest
│   └── sitemap.xml                # XML sitemap
├── src/
│   ├── components/                # Header, Footer, CTA, UI primitives
│   ├── data/                      # Portfolio content, services, FAQ, experience & education
│   ├── pages/                     # Home, Services, About, Contact, NotFound views
│   ├── App.tsx                    # Hash-synced router & layout shell
│   ├── index.css                  # Tailwind CSS v4 theme & animations
│   └── main.tsx                   # App entry point
├── index.html                     # SEO metadata, fonts, Open Graph & JSON-LD
├── SPEC.md                        # Full design & implementation specification
└── vite.config.ts                 # Vite configuration with relative base for GitHub Pages
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Publish on GitHub Pages

1. Create a new repository on GitHub and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow will build `dist/` and publish your live site automatically on every push to `main`.

## Before Going Live — Customization Checklist

| Item | Where to update |
|---|---|
| Live canonical & OG domain (`https://www.salmanrazmi.com/`) | `index.html`, `public/robots.txt`, `public/sitemap.xml` |
| Formspree endpoint (`https://formspree.io/f/your-form-id`) | `src/data/portfolio.ts` (`FORMSPREE_ENDPOINT`) — leave blank to use `mailto:` fallback |
| Social profile URLs (Facebook, LinkedIn, X) | `src/data/portfolio.ts` (`SOCIAL_LINKS`) |
| Custom domain (optional) | Add `public/CNAME` containing your domain name (e.g. `www.salmanrazmi.com`) |
