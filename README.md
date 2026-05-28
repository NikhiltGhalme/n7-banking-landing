# N7 — The new foundation of modern banking

Pixel-perfect responsive frontend implementation of the **N7** banking design
([Figma](https://www.figma.com/design/ktuyhOppLLgLFCZwzQCOBk/N7?node-id=24-3468)).

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

## Highlights

- Fully responsive across desktop / tablet / mobile (1440 → 360 px).
- 12 reusable section components composed in `app/page.tsx`.
- Custom animated UI primitives: viewport reveal, floating cards, infinite marquee, SVG/CSS phone mockups and dashboard cards (zero remote-asset weight beyond a single hero image).
- Branded design tokens (colors, gradients, animations, shadows) in `tailwind.config.ts`.
- Accessible navigation with mobile drawer; reduced-motion friendly transitions.
- Static export — production page weight ~13 kB JS / ~100 kB First Load JS.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
```

Node 18+ is recommended.

## Structure

```
app/
  layout.tsx         # fonts + metadata
  page.tsx           # composes all sections
  globals.css        # design tokens + utilities
components/
  Navbar.tsx
  Hero.tsx
  TrustedBy.tsx
  Solutions.tsx
  CoreBanking.tsx
  PaperlessCta.tsx
  Marquee.tsx
  DigitalBanking.tsx
  PhoneMockup.tsx    # DashboardPhone / ProfilePhone / DigitalBankingPhone
  Insights.tsx
  CaseStudies.tsx
  Footer.tsx
  ui/                # Logo, Button, Reveal
design-refs/         # exported Figma references (gitignored)
```

## Deployment

`vercel --prod` after linking, or import the GitHub repo on vercel.com.
The dark theme, fonts, and assets are statically optimised; no runtime env vars required.
