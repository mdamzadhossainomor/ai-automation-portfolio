# Sadia Tusnia Tinny — Portfolio (Next.js + Tailwind CSS)

Personal portfolio for an AI Automation Expert, rebuilt as a **Next.js (App Router) + Tailwind CSS v4** project while keeping the original dark, glassy purple/cyan design.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Production

```bash
npm run build
npm run start
```

## Pages

| Route           | Content                                        |
| --------------- | ---------------------------------------------- |
| `/`             | Hero, stats, services, projects, marquee, slider, CTA |
| `/services`     | Full service breakdown cards                   |
| `/my-work`      | Project grid with zoom-in viewer modal         |
| `/about`        | Personal story                                 |
| `/testimonials` | Featured review + clickable review cards       |
| `/contact`      | Validated contact form + contact option cards  |

## Stack notes

- **Next.js 16** (App Router, static prerender for all pages)
- **Tailwind CSS v4** (`@tailwindcss/postcss`) + a design-token CSS layer in `app/globals.css`
- Fonts self-hosted via `next/font` (Sora + Inter)
- All animation is lightweight CSS + IntersectionObserver (`components/scroll-fx.tsx`) — no GSAP dependency
- Per-page metadata via Next Metadata API
