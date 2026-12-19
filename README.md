# SutraStep

SutraStep is a beginner-friendly, Duolingo-style Sanskrit course for Hindi speakers. Stage 3 is the core MVP: a mobile-first PWA with a lesson path, interactive exercises, SM-2 review, and a glossary.

## What Stage 3 includes

- English UI with Hindi bridge callouts for schwa retention, visarga `ः`, halanta `्`, vibhakti endings, and verb agreement
- Three starter units and nine lessons
- Exercise types: multiple choice, pair match, tile build, and listen-and-select
- Local progress in IndexedDB through a `ProgressRepository` seam
- Audio playback through an `AudioProvider` seam, with `0.75x` slow mode and a labeled Web Speech fallback
- Sanskrit strings stored as `{ devanagari, iast?, hindiBridge?, english }`

Studio Sanskrit clips are planned for Stage 4. Until those files are listed in `public/audio/index.json`, playback uses the browser voice and says so in the UI.

## Scripts

```bash
npm install
npm test
npm run build
npm run dev
```

## Architecture notes

- UI and learning engines talk to `ProgressRepository`, not IndexedDB directly
- v1 persistence uses `idb` with `learner_profile`, `lesson_progress`, and `srs_cards` indexed by `nextReviewAt`
- Devanagari handling uses `Intl.Segmenter` with a combining-mark fallback so matras and conjuncts stay intact
- This Stage 3 build is meant for local review. It is not deployed.
