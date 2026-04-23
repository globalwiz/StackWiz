# StackWiz — Curated Stacks for Elite Builders

A modern web app for discovering the best app stacks and tool combinations for your next project. Built with React, TypeScript, Vite, Firebase, and Google Gemini AI.

**Tied to:** globalwiz.pro

## Features

- **10 Proven Stacks** — Hand-picked tool combinations for different outcomes
- **22 Curated Tools** — The actual tools used by successful founders
- **Smart Search** — Find tools by name, description, or tags in real-time
- **Platform Filtering** — Filter tools by Mac, Android, Web, API, and more
- **User Authentication** — Sign in with Google to save your favorite stacks
- **Dashboard** — Manage your saved stacks in one place
- **Responsive Design** — Works seamlessly on desktop, tablet, and mobile

## Stack

- **Frontend:** React 19 + TypeScript
- **Build:** Vite 6
- **Styling:** Tailwind CSS v4
- **Database:** Firebase Firestore
- **Auth:** Firebase Auth (Google Sign-In)
- **AI:** Google Gemini 2.0 Flash Lite
- **Animation:** Framer Motion
- **Routing:** React Router v7
- **Icons:** Lucide React

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
cd ~/Projects/StackWiz
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Fill in your Firebase and Gemini API credentials in `.env.local`

4. Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Deployment

### Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in Netlify dashboard
5. Deploy!

Or manually:
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Domain

Point your domain to the deployed app. Currently configured for integration with `globalwiz.pro`

## File Structure

```
src/
├── components/          # React components
│   ├── AuthProvider.tsx
│   ├── Layout.tsx
│   ├── Navigation.tsx
│   ├── StackCard.tsx
│   └── ToolCard.tsx
├── pages/              # Page components
│   ├── Home.tsx
│   ├── Stacks.tsx
│   ├── StackDetail.tsx
│   ├── Tools.tsx
│   └── Dashboard.tsx
├── lib/                # Utilities and services
│   ├── firebase.ts
│   ├── aiService.ts
│   ├── seedData.ts
│   └── utils.ts
├── types.ts            # TypeScript types
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Seed Data

The app includes 10 curated stacks, 22 tools, and 10 outcomes in `src/lib/seedData.ts`.

To seed the database, click the "GENESIS SYNC" button on the home page (admin only).

## Features in Development

- AI-powered stack recommendations
- Real-time collaboration
- Stack templates and exports
- Community-curated stacks

## License

© 2026 StackWiz. All rights reserved.

---

**Built with ❤️ by GlobalWiz**
