# DashboardX — AI Agent Platform

Marketing site for **DashboardX**, an enterprise AI agent platform offering chat agents, voice calling agents, AI avatars, AI-generated videos, RAG data retrieval, and custom workflow automation.

## Tech Stack

- **React 18 + TypeScript** (Vite)
- **Tailwind CSS** for styling with a dark-first, light-supported theme
- **Lenis** for smooth scrolling
- **Lucide React** for icons
- **Supabase** client (optional, for future data features)

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs on `http://localhost:5173`.

### Environment Variables

Copy `.env.example` to `.env` and fill in values if you use Supabase:

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting |

## Project Structure

```
src/
  components/     Page sections and animated product showcases
  contexts/       Theme provider (light/dark)
  hooks/          Scroll-reveal and UI hooks
  lib/            Optional integrations (Supabase client)
  utils/          Shared utilities
  index.css       Tailwind layers, theme tokens, keyframes
  App.tsx         Page composition and section order
public/           SEO, AI-discovery files, favicon, OG image
```

## Highlights

- **Self-contained animated showcases** — chat, avatar, video-generation, and voice-call scenes are built with React, SVG, and CSS. No external video hosts or embeds.
- **Dark-first theming** with a working light mode, persisted in `localStorage` and applied before first paint to avoid flashes.
- **Accessible by default** — skip link, semantic landmarks, ARIA on interactive controls, keyboard-friendly FAQ, and reduced-motion support.
- **Performance-minded** — lazy-loaded below-the-fold sections, vendor chunk splitting, and animations that pause when off-screen.

## Deployment

The site is a static SPA. `netlify.toml` and `vercel.json` include build settings, SPA rewrites, security headers, and asset caching. Build output is `dist/`.
