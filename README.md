# bachatlens
Track: **03 — Save More Money** (Sarvam Year-End Hackathon, Dec 25–30)

## Problem
Busy schedules make regular check-ins with elders harder, and important context from calls (medicines, doctor notes, family updates) gets lost.

## Planned Sarvam AI Pipeline
- **Saaras / Dictate**: Speech-to-text & code-mixed notes (`bn-IN` / `en-IN`)
- **Sarvam Prism**: Urgency & follow-up probability scoring
- **Mayura / Translate**: Cross-language summary
- **Sarvam 105B Conversations**: Context-aware call prompts
- **Bulbul V4 Flash**: Warm voice brief playback

## Local Setup
1. Clone the repo and install dependencies (`npm install`).
2. Copy `.env.example` to `.env.local` and set `SARVAM_API_KEY`.
3. Run the smoke test / dev server (`npm run dev`).
