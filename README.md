# Ahmed Hassan: portfolio

A single-page portfolio with a scroll-driven 3D scene.

React 19, TypeScript, Vite, Tailwind CSS 4, React Three Fiber, Supabase, Vercel.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server (the contact endpoint is not available) |
| `npx vercel dev` | Dev server including `/api/contact` |
| `npm run typecheck`, `npm run lint`, `npm test` | Checks, also run in CI |
| `npm run build`, `npm run preview` | Production build, served with the production security headers |

## Editing content

All copy lives in `src/data/`. A `null` LinkedIn URL or resume hides its button. To add the
resume, put `Ahmed_Hassan_Resume.pdf` in `public/` and set `resume` in `src/data/profile.ts`.

## Structure

- `src/sections/`, `src/components/`, `src/hooks/`: the page
- `src/scene3d/`: the 3D scene. `anchors` measures the page, `timeline` maps scroll to progress,
  `poses` places the slabs, and `SceneRoot` decides whether 3D runs at all
- `src/styles/theme.css`: colour, font, shadow and animation tokens
- `shared/`: validation used by both the form and the server
- `api/`, `server/`: the contact endpoint
- `supabase/migrations/`: database schema

The 3D scene does not load for visitors who prefer reduced motion, use data saver, or lack
hardware WebGL. They see a CSS version of the hero artwork instead.

## Contact form setup

1. Run the SQL in `supabase/migrations/` on your Supabase project.
2. Copy the variables from `.env.example` into Vercel, with separate Supabase and hash values
   for Production and Preview.
3. For email, turn on 2-Step Verification for the Gmail account and create an
   [app password](https://myaccount.google.com/apppasswords) for `GMAIL_APP_PASSWORD`.

The form works with only Supabase or only Gmail configured. With neither, it shows an error.
