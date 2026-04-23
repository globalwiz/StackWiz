# StackWiz — Claude Code Context

## Project Overview
StackWiz is a curated stack discovery platform for builders. It shows 10 proven technology stacks, 22 curated tools, and helps users find the perfect combination for their goals.

**Tied to:** globalwiz.pro
**Status:** MVP ready for testing
**Target Deployment:** Netlify (stacks.globalwiz.pro or main domain)

## Architecture

- **Frontend:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 with custom gradients
- **Database:** Firebase Firestore
- **Auth:** Firebase Auth (Google Sign-In)
- **AI:** Google Gemini 2.0 Flash Lite (aiService.ts)
- **Motion:** Framer Motion for animations
- **State:** Local state + Firestore for user stacks

## Key Features

1. **Stack Discovery** — Browse 10 curated stacks or filter by outcome
2. **Tool Registry** — Search 22 tools with platform filtering (Mac, Android, Web, etc.)
3. **User Stacks** — Save favorite stacks to personal dashboard after signing in
4. **Stack Details** — Full workflow steps, integrated tools, direct links
5. **GENESIS SYNC** — Admin button to seed Firestore database

## Database Structure

```
outcomes/
├── [id]: { id, name, description }

tools/
├── [id]: { id, name, category, globalwiz_score, platforms[], ... }

stacks/
├── [id]: { id, name, tool_ids[], workflow_steps[], ... }

users/
├── [uid]
│   ├── savedStacks/
│   │   └── [stackId]: { stackId, savedAt }
```

## Environment Variables

```
VITE_GEMINI_API_KEY=
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Development

```bash
npm install
npm run dev        # localhost:5173
npm run build      # production build
npm run lint       # TypeScript check
```

## Important Files

- **src/lib/seedData.ts** — All 10 outcomes, 22 tools, 10 stacks
- **src/lib/firebase.ts** — Auth and Firestore functions
- **src/lib/aiService.ts** — Gemini integration (gemini-2.0-flash-lite)
- **src/pages/Home.tsx** — GENESIS SYNC button, hero, outcome preview
- **src/pages/Stacks.tsx** — Stack browsing with outcome filtering
- **src/pages/StackDetail.tsx** — Full stack view with tools and workflow
- **src/pages/Tools.tsx** — Tool registry with search + platform filter
- **src/pages/Dashboard.tsx** — User's saved stacks (requires auth)

## Deployment

**Target:** Netlify at `stacks.globalwiz.pro` (or main globalwiz.pro domain)

### Build
```bash
npm run build
```

### Netlify Config
- Build: `npm run build`
- Publish: `dist`
- Environment: Set all VITE_ variables
- Redirects: Handled by `netlify.toml` + `public/_redirects`

## Next Steps

1. Fill in Firebase credentials in `.env.local`
2. Fill in Gemini API key
3. Test locally with `npm run dev`
4. Run `npm run build` to verify production build
5. Deploy to Netlify with env vars
6. Click GENESIS SYNC on home page to seed database
