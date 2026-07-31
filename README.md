# 💗 A little something for you

A handcrafted, one-page romantic scrapbook — built with React + Vite + Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for hosting:

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build
```

You can host `/dist` free on Netlify, Vercel, or GitHub Pages.

## Where to change things (all in plain text — no hunting through code)

| What | File |
| --- | --- |
| **1. Her name & nickname** | `src/data/config.js` → `girlfriendName`, `nickname` |
| **2. The love letter** | `src/data/config.js` → `loveLetter` (each line is a paragraph) |
| **3. Your relationship date** | `src/data/config.js` → `relationshipStartDate` (auto-counts "days of us") |
| **4. Photos** | drop JPGs in `public/images/` (see that folder's README for filenames) |
| **5. Memories** (dates, captions, stories) | `src/data/memories.js` |
| **6. Timeline events** | `src/data/timeline.js` |
| **7. Background song** | put `song.mp3` in `public/music/` |
| Reasons you love her | `src/data/reasons.js` |
| Little things / stats / quote / secret note | `src/data/config.js` |

Everything renders from those data files, so you never have to touch the
components to personalise it.

## Notes

- **Nothing autoplays.** Music only starts after she taps *Open it*.
- **Missing photos won't break anything** — they show a soft pink placeholder.
- Fully responsive (looks great on her phone), keyboard-accessible, and
  respects "reduce motion" settings.
