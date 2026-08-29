# SaralDrive

SaralDrive is a mobile-first Next.js/TypeScript/Tailwind hackathon prototype for a clearer learner’s licence journey in India.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Run the focused eligibility regression checks with `npm run test:eligibility`.

## Product flow

Landing → eligibility → requirements → application type → synthetic documents → review → clearly labeled mock payment → practice question → status / next action.

The app is intentionally self-contained. `lib/mockService.ts` is the service boundary for simulated submission behavior. `app/api/explain/route.ts` uses OpenAI only when `OPENAI_API_KEY` is configured and returns a safe local fallback otherwise. No live government system, Aadhaar/PAN, OTP, payment, or identity data is accessed.

## Deployment

This is a static-compatible Next.js App Router app suitable for Vercel. Add `OPENAI_API_KEY` only if you want the contextual explanation endpoint to call OpenAI; the UI remains usable without it.
