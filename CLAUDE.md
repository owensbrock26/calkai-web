@AGENTS.md

# CalkAI Web — calkai.app

## Project Overview
Marketing website for **CalkAI**, a comprehensive calorie and macro tracking app. The site lives at **calkai.app** and is deployed on Vercel via GitHub auto-deploy.

Primary goal: convert visitors into app users. Every section should drive toward app download (App Store / Google Play) or waitlist signup.

## Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Deployment:** Vercel (free tier)
- **Domain:** calkai.app (DNS managed via Squarespace, pointed to Vercel nameservers)

## Design Reference
The `CalkAI copy/` folder contains the full Flutter mobile app source code. Use it for:
- **Design language**: clean, modern health/fitness aesthetic — dark backgrounds with vibrant accent colors
- **Logo/branding**: `CalkAI copy/assets/images/appLogo.PNG` is the app icon
- **Feature descriptions**: see `CalkAI copy/CLAUDE.md` for full feature list
- **Color palette**: reference the Flutter app's theme for consistency

**Do NOT modify anything in `CalkAI copy/`.** It is read-only reference material.

## Design Philosophy
- Mobile-first — most visitors will be on their phone
- Clean, modern health/fitness aesthetic consistent with the CalkAI app
- Fast and minimal — this is a marketing site, not a web app
- No unnecessary dependencies
- Dark mode by default (matching the app's aesthetic)

## File Structure
```
app/              — all pages and layouts (App Router)
  page.tsx        — homepage / main landing page
  layout.tsx      — root layout, fonts, metadata
components/       — reusable UI components (PascalCase filenames)
public/           — static assets (images, icons, logos)
```

## Conventions
- Use Tailwind utility classes only — no custom CSS files unless absolutely necessary
- Components go in `components/` folder, named in PascalCase (e.g., `HeroSection.tsx`)
- Keep pages lean — extract anything reusable into components
- Use Next.js `Image` component for all images
- Use Next.js `Link` component for all internal links
- Mobile-first responsive design (style mobile first, then add `sm:`, `md:`, `lg:` breakpoints)

## Key App Features to Highlight on the Site
- AI-powered food recognition (camera → nutrition data)
- Barcode scanning with OpenFoodFacts
- 48+ nutrient tracking (not just calories/macros)
- Daily journal & health insights
- Apple HealthKit integration
- Smart Insights & AI Suggestions (Pro)
- Free tier with generous limits, Pro for power users

## Monetization Context
- Free tier: 10 barcode scans, 5 AI scans, 20 searches per day
- Pro plans: Monthly ($4.99), Yearly ($29.99), Lifetime ($79.99)
- Pro includes: ad-free, unlimited scans, Smart Insights, AI Suggestions

## Deployment
- Pushing to `main` branch auto-deploys to Vercel
- Never commit `.env.local` or any secrets
- The `CalkAI copy/` folder is gitignored — it stays local only

## Rules
- **NEVER modify files inside `CalkAI copy/`** — it is reference material only
- **NEVER commit secrets or .env files**
- **NEVER use paid APIs or services** — keep hosting costs at $0/month
- Always check `node_modules/next/dist/docs/` before using Next.js APIs — this version may differ from training data
