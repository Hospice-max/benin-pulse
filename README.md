# BéninActu

An open, real-time news platform for **Benin** and **West Africa** (ECOWAS & AES), built with no account required, no intrusive ads, and a full-width frosted-glass interface supporting both light and dark modes.

---

## Key Features

- **Live News Aggregation**: Real-time multi-source dispatches from verified Beninese, regional, and international publishers (RSS feeds + real publisher `og:image` extraction), with automatic refresh and an explicit loading indicator during region, category, or search filtering.
- **Multilingual (4 Languages)**: **French (`FR`)**, **English (`EN`)**, **German (`DE`)**, and **Spanish (`ES`)**, with language preference persisted locally.
- **In-App Article Reader**: Distraction-free reading modal directly inside BéninActu (editorial typography, copy link, local bookmarking, and original source link). Articles without a publisher photo display a dedicated **"image unavailable"** graphic instead of repeating stock photos.
- **Critical Cases Desk**: Automatically surfaces high-priority developments covering security incidents, institutional decisions, climate emergencies, and major economic news.
- **Videos & Shorts**: News bulletins, field reports, and vertical Shorts pulled from official Beninese and international YouTube channels, filterable across **All**, **Videos**, and **Shorts** with a privacy-friendly embedded player (`youtube-nocookie.com`).
- **Events Calendar**: Cultural, economic, and diplomatic highlights across Benin and West Africa, anchored by **Vodun Days 2027** (Ouidah).
- **Governments & Leaders**: Up-to-date directory of current heads of state and executive leaders across Benin, Togo, Nigeria, Ghana, Côte d'Ivoire, Senegal, Burkina Faso, Niger, and Mali.
- **African Values Ambient Video Backdrop**: Full-viewport looping background video celebrating craftsmanship and heritage, coastal hospitality, community solidarity, and modern Cotonou, paired with a play/pause toggle and `prefers-reduced-motion` support.
- **Newsletter (Firebase + Brevo)**: Account-free signup stored in Firebase Firestore (write-only collection) with server-side **Brevo** contact syncing and an automated localized welcome email featuring today's top 4 headlines.
- **Local Bookmarks**: Save articles directly in the browser (`localStorage`) with no sign-in required.
- **Regional Convergence Radar**: Displayed in the interface as **temporarily locked** while AI analysis remains disabled.

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Radix UI
- **Backend**: Express 5 (`tsx server.ts`) serving internal API routes for RSS aggregation, article extraction, live videos, events, and Brevo email integration
- **Database**: Firebase Firestore (`newsletter_subscribers` locked to write-only in `firestore.rules`)
- **Email Service**: **Brevo** REST API v3 (no SMTP dependency required)
- **Tooling**: ESLint (including `@firebase/eslint-plugin-security-rules`), Vitest, TypeScript

---

## Project Structure

```text
.
├── public/
│   └── videos/
│       └── african-values.mp4     # Local seamless looping background video
├── server/
│   ├── brevo.ts                   # Brevo contact sync & localized HTML welcome emails
│   └── newsAggregator.ts          # RSS aggregation, reader extraction, videos & events
├── server.ts                      # Express server + /api/* endpoints + Vite middleware
├── src/
│   ├── components/
│   │   ├── AmbientVideoBackground.tsx
│   │   ├── ArticleCard.tsx
│   │   ├── ArticleReaderModal.tsx
│   │   ├── CriticalSection.tsx
│   │   ├── EventsSection.tsx
│   │   ├── GovernmentsSection.tsx
│   │   ├── Header.tsx
│   │   ├── NewsletterSection.tsx
│   │   ├── RadarSection.tsx       # Locked (AI currently unavailable)
│   │   └── VideosSection.tsx
│   ├── lib/
│   │   ├── firebase.ts            # Firebase init & structured error handling
│   │   ├── i18n.tsx               # FR / EN / DE / ES translations
│   │   ├── images.ts              # Local editorial image assets
│   │   └── newsService.ts         # API client, bookmarks & newsletter signup
│   └── pages/
│       ├── Index.tsx              # Full-width main dashboard
│       ├── FaqPage.tsx            # Frequently asked questions
│       └── PrivacyPage.tsx        # Privacy policy
├── firebase-blueprint.json        # Firestore collection schema
├── firestore.rules                # Hardened Firestore security rules
└── .env.example                   # Server environment variable template
```

---

## Environment Variables

Copy `.env.example` to `.env` (or configure secrets in your hosting environment):

```env
# Brevo (newsletter contact sync + automated welcome email)
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
BREVO_SENDER_NAME=BéninActu
BREVO_LIST_ID=

# Optional — reserved for the AI module (currently locked)
GEMINI_API_KEY=
```

> **Important**: Never prefix private secrets with `VITE_` or expose them to the browser.
> When `BREVO_API_KEY` and `BREVO_SENDER_EMAIL` are unset, signups are still saved cleanly in Firebase without triggering email dispatch.

For recurring **daily** and **weekly** editions, schedule campaigns directly from your **Brevo** dashboard targeting the synced list (`BREVO_LIST_ID`).

---

## Getting Started

Prerequisites: **Node.js 20+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Start the full-stack server (Express + Vite) on port 3000
npm run dev
```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the full application (Express API + Vite frontend) on `http://localhost:3000` |
| `npm run build` | Builds the production frontend into `dist/` |
| `npm start` | Starts the server |
| `npm run lint` | Runs ESLint across the codebase and Firestore rules |
| `npm test` | Runs the Vitest test suite |

---

## Server API

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/news/live` | Live news filtered by language, region, category, and search query |
| `POST` | `/api/news/article` | Safe full-text extraction for allowlisted publishers |
| `POST` | `/api/news/videos` | Latest videos and Shorts from official YouTube channels |
| `POST` | `/api/news/events` | Upcoming cultural, economic, and diplomatic events |
| `POST` | `/api/newsletter/subscribe` | Input validation, rate limiting, Brevo contact sync, and welcome email |

---

## Security & Privacy

- **Account-free & ad-free**: Language preferences and saved bookmarks stay in the user's browser.
- **Subscriber privacy**: `newsletter_subscribers` is **write-only** in `firestore.rules` (email addresses cannot be read or listed publicly). Review and adapt the rules before sharing widely.
- **Server-side boundaries**: API keys stay strictly on the server, full-article fetching enforces a publisher allowlist, video embeds and external links require HTTPS, and HTML email content is strictly escaped with per-IP/per-email rate limiting on signup.

---

## Content Attribution

All aggregated headlines, photographs, and videos remain the property of their original publishers and link directly to their source.
