# Srijata Moitra: Portfolio

An interactive developer portfolio built as a physical folder: a translucent acrylic cover, paper pages, a binder clip, and persistent bookmark tabs on the edge. Projects are laid out like a travel journal, and the skills are stickers.

Built for Srijata Moitra, a B.Tech Computer Science student at Brainware University, Kolkata (2023–2027).

## What's inside

| Page | Content |
|---|---|
| 01 Cover | Minimal acrylic cover |
| 02 Experience & Skills | Summary, portrait, experience entries, skill stickers with one-line notes |
| 03 Projects | Seven projects as journal entries, each with an expanded view |
| 04 GitHub | Contribution heatmap (live when configured) |
| 05 Contact | LinkedIn, GitHub and Email |
| 06 Back cover | Credits |

## Features

- Dark, Light and System themes, remembered across visits, with no flash on load
- Synthesized sound (Web Audio, no audio files) with a mute toggle
- Keyboard navigation: `1`–`6` jump to a page, arrow keys turn pages
- Click any skill sticker for a one-line note on how it is used
- A small terminal easter egg
- Respects `prefers-reduced-motion`; works with keyboard and touch; no scroll hijacking
- Real screenshots where available, clearly labelled illustrations otherwise
- No invented data: anything not provided is shown as an explicit placeholder

## Tech stack

- Next.js 15 (App Router), React 19, TypeScript (strict)
- Tailwind CSS 3.4, plus hand-written CSS in `styles/`
- Web Audio API for sound
- GitHub GraphQL API for the contribution heatmap (server-side route)

## Project structure

```
app/
  layout.tsx          fonts, theme pre-paint script, global styles
  page.tsx
  api/github/route.ts GitHub contributions endpoint (server only)
components/
  Portfolio.tsx       mounts the interactive folder
lib/
  data.ts             experience, skills, popup notes, projects
  markup.ts           static page markup
  portfolio.ts        interaction engine
  sound.ts            sound synthesis
styles/               base, folder, cover, journal, github-contact, controls
public/
  portrait.jpg
  projects/           project screenshots
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_GITHUB_USERNAME=your-github-username
NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/your-profile
NEXT_PUBLIC_EMAIL=you@example.com
NEXT_PUBLIC_PORTRAIT_SRC=
GITHUB_TOKEN=your-token
```

- Variables starting with `NEXT_PUBLIC_` are visible to every visitor.
- `GITHUB_TOKEN` is server-only. Use a classic token with only the `read:user` scope. Never commit it.
- Leave `NEXT_PUBLIC_PORTRAIT_SRC` empty to use `/portrait.jpg`.
- Without a username and token, the GitHub page shows an honest "Unavailable" state.

## Editing content

All content lives in `lib/data.ts`:

- **Skills:** edit `SKILLS`, and add a matching one-line entry in `NOTES`.
- **Projects:** edit `PROJECTS`. Set `url` for a link, and `img` and `imgAlt` for a screenshot. Without `img`, an illustrative preview or a "no preview" card is used.
- **Experience:** edit `EXP`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Run the production build |

## Deploying

Deploy on Vercel. Add the five environment variables above in the project settings; `.env.local` is not uploaded.

## License

© 2026 Srijata Moitra. All rights reserved.
