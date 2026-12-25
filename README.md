# BachatLens

Track: **03 — Save More Money** (Sarvam Year-End Hackathon, Dec 25–30)

## Problem
People struggle to track bills, receipts, and voice-logged expenses consistently, so hidden spending goes unnoticed.

## Planned Sarvam AI Pipeline
- **Document AI**: Receipt & bill parsing/extraction
- **Dictate**: Code-mixed voice expense logging
- **Sarvam 105B**: Spending & subscription audit
- **Sarvam Prism**: Impulse-spend probability scoring
- **Bulbul V4 Flash**: Short voice budget alerts
api/sarvam-smoke.mjs calls Sarvam 105B (/v1/chat/completions) with SARVAM_API_KEY.
