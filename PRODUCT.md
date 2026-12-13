# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Students and new graduates preparing for campus placements and entry-level software interviews across Frontend, Backend, Full Stack, Data Science, DevOps, ML, and Product Manager roles. They are actively job hunting and need resume polish, concept revision, realistic interview practice, and readiness tracking.

## Product Purpose

PrepAI is an all-in-one AI interview preparation platform. Success means a candidate can build an ATS-ready resume, revise the concepts their target role actually tests, practice AI mock interviews with scored feedback, and see concrete readiness progress before the real interview.

## Positioning

A single continuous prep loop — resume → concept revision → AI mock interview → feedback and readiness tracking → personalized skill-gap study plan — instead of stitching together separate resume, flashcard, and interview tools.

## Operating Context

- Local Express server (`npm start` / `npm run dev`, port 3000) serves the static frontend and proxies AI chat via `POST /api/chat`.
- AI provider is chosen in `.env` (Gemini default; OpenAI and Groq supported).
- Accounts, profiles, and progress are stored client-side in localStorage; there is no database or server-side auth.
- Study paths and question banks ship as static data (`study-data.js`, `interview-data.js`).
- The project started as a hackathon build; there are no real users, testimonials, or success metrics yet (confirmed).

## Capabilities and Constraints

Capabilities: resume builder with live preview, ATS-style scoring, action-verb suggestions, AI analysis, and PDF download; role-based concept paths with flashcards; mock interviews with role/level/domain selection, voice input and output, per-answer scoring, feedback, ideal answers, and session reports; dashboard with streak, resume completion, concepts reviewed, interview count, readiness score, performance chart, strengths/weaknesses; skill-gap analysis with a prioritized study plan; AI career coach chat; light and dark themes.

Constraints:

- No server-side auth, database, or multi-user persistence; localStorage only.
- The homepage figures (10,000+ users, 500 concept cards, 50 roles, 95% success rate) are aspirational and were confirmed not real; future work must not reintroduce unverifiable metrics.
- Single-page static site with no framework or build step; AI features depend on provider API keys.
- Undecided: deployment target, pricing, real social proof.

## Brand Commitments

- Name: PrepAI. Preserve the name and the "ace every interview" promise.
- Voice: encouraging, coach-like, direct, candidate-first.

## Evidence on Hand

- Real, working functionality and static content: `study-data.js`, `interview-data.js`, live AI endpoints in `server.js`.
- No real user counts, testimonials, case studies, press, or success rates exist; future work must not fabricate them.

## Product Principles

1. The loop is the product: connect resume, concept review, mock practice, feedback, and readiness everywhere.
2. Honest proof over invented numbers: demonstrate the working product rather than fake scale.
3. Built for the entry-level grind: content, roles, and tone match campus placements and first-job interviews.
4. Feedback must lead to action: every score points to the next study topic or practice step.
5. One place, no tab-hopping: minimize friction between prep tasks.

