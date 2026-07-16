# Sorax

Minimal Next.js + Tailwind app that calls OpenAI from a server API route.

## Setup (local)

1. Create .env.local with:
```
OPENAI_API_KEY=sk-...
```

2. Install and run:
```
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

- On GitHub: push this repo, then set repository secret OPENAI_API_KEY in Settings → Secrets and Variables → Actions (or use Vercel env vars).
- On Vercel: add environment variable OPENAI_API_KEY and deploy the GitHub repo.

## Mobile testing

- Run locally and expose port 3000 with ngrok:
```
npx ngrok http 3000
```
Open the generated ngrok URL on your phone.

## Notes

- OpenAI API calls are billed. Replace model ids in pages/index.jsx or let users choose from the UI.
- If you want truly free self-hosted models, that requires extra infra; I can add a hybrid setup later.
