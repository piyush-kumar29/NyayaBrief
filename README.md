# NyayaBrief

**AI Court Judgment Summarizer & Chamber Docket for Indian District Courts** — built in pure JavaScript (`.js`/`.jsx`) with Next.js App Router, Tailwind CSS v4, and MongoDB + Mongoose.

NyayaBrief distills lengthy District Court orders into paragraph-anchored Ratio Decidendi, statute graphs (`BNS`, `BNSS`, `BSA`, `CPC`, `NI Act`, `Commercial Courts Act`), role-verified citations, and trilingual briefs (**English**, **हिन्दी**, and **Hinglish**) with speech playback and 48-hour cause-list urgency tracking.

---

## Key Capabilities

- **Judgment Ingestion & Parsing (`lib/judgmentParser.js`, `POST /api/judgments/upload`)**
  - Supports certified `.txt`/`.md` uploads, direct pasted judgment text, and compressed PDF text stream extraction (`zlib` + `Tj`/`TJ` operators).
  - Extracts statutory citations, numbered paragraphs, holdings, issues framed, and operative orders.
- **Trilingual Briefs & Audio Playback (`lib/i18n.js`, `POST /api/translate`, `context/LanguageContext.jsx`, `hooks/useSpeechBrief.js`)**
  - Seamless switching across **EN**, **हिन्दी**, and **Hinglish** across the landing page, chamber workspace, and case detail briefs.
  - Translation results cache per judgment (`cacheJudgmentTranslationInStore`), paired with browser `SpeechSynthesis` audio briefings (`en-IN` / `hi-IN`).
- **Role-Based Access Control (`proxy.js`, `lib/auth.js`, `app/api/auth/*`)**
  - `HS256` JWT session cookies (`nyayabrief_session`, `HttpOnly`, 7-day expiry via `jose`) protecting `/dashboard` and `/dashboard/:path*`.
  - Three chamber roles (`Lawyer`, `Court Official`, `Admin` — stored as `LAWYER`, `COURT_OFFICIAL`, `ADMIN` in MongoDB):
    - **Citation Verification** (`PATCH /api/judgments/[id]` & `toggleCitationVerificationAction`) is restricted to `Court Official` and `Admin`.
    - **Chamber User Directory** (`GET /api/auth/me`) is restricted to `Admin`.
- **Hearing Docket & 48h Urgency Alerts (`POST /api/hearings`, `scheduleHearingAction`)**
  - Zod-validated hearing scheduling (`lib/validations.js`) with IST formatting (`formatIndianDateTime`) and automatic 48-hour urgency flagging (`isWithin48Hours`).
- **MongoDB + Mongoose Persistence with Local JSON Fallback (`lib/mongodb.js`, `models/`)**
  - Uses a hot-reload-safe cached Mongoose connection (`globalThis.mongoose`) when `MONGODB_URI` is set, auto-seeding demo accounts and starter dockets if collections are empty.
  - Falls back cleanly to local `.data/` JSON files (`users.json`, `judgments.json`, `hearings.json`) when `MONGODB_URI` is omitted.

---

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, Server Actions)
- **UI & Motion:** React `19.3.0`, Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, Lenis, Lucide React
- **Database & Validation:** MongoDB + Mongoose `^9.13.1`, Zod `^4.6.7`
- **Auth:** `jose` (JWT) + `bcryptjs`

---

## Project Structure

```text
├── app/
│   ├── actions/judgmentActions.js      # Server actions (citation toggle, hearing scheduler)
│   ├── api/
│   │   ├── auth/                       # login, register, logout, me
│   │   ├── hearings/                   # GET & POST chamber hearings
│   │   ├── judgments/                  # list, [id] GET/PATCH, upload
│   │   └── translate/                  # EN / HI / Hinglish brief translation & caching
│   ├── dashboard/                      # Protected workspace & /dashboard/judgments/[id]
│   ├── login/ & register/              # Chamber authentication views
│   └── page.js                         # Editorial landing page
├── components/
│   ├── dashboard/                      # DashboardOverview, UploadJudgmentModal, CommandSearchModal
│   ├── judgment/                       # CaseDetailView, ScheduleHearingDrawer, judicial transitions
│   ├── landing/                        # Editorial landing sections & motion
│   └── ui/                             # LanguageSwitcher
├── context/LanguageContext.jsx         # Persistent EN / हिन्दी / Hinglish UI state
├── hooks/useSpeechBrief.js             # Web Speech API reader
├── lib/
│   ├── mongodb.js                      # Cached Mongoose connection + warning fallback
│   ├── userStore.js                    # User auth, registration & Admin directory
│   ├── judgmentStore.js                # Judgment, citation, translation & hearing persistence
│   ├── judgmentParser.js               # TXT & compressed PDF parser + brief builder
│   ├── auth.js                         # Session cookie helpers & JWT verification
│   ├── validations.js                  # Zod request & form schemas
│   ├── i18n.js                         # Symmetric EN / HI / Hinglish UI copy
│   └── mockData.js                     # Seed judgments, hearings & IST helpers
├── models/
│   ├── User.js                         # Mongoose User schema & role mappers
│   └── Judgment.js                     # Mongoose Judgment schema (citations & hearings)
└── proxy.js                            # Route guard redirecting unauthenticated /dashboard traffic
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment (Optional)

Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/nyayabrief
JWT_SECRET=replace-with-a-strong-random-secret
```

- If `MONGODB_URI` is **not set**, NyayaBrief logs a startup warning and runs on the local `.data/` JSON store automatically.
- If `JWT_SECRET` is omitted, a local development secret is used.

### 3. Run the Application

```bash
# Development server
npm run dev

# Lint & production build
npm run lint
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Demo Accounts

All demo accounts share password `demo1234`:

| Role | Email | Permissions |
| --- | --- | --- |
| **Lawyer** (`LAWYER`) | `lawyer@court.in` | Browse briefs, upload orders, translate, schedule hearings |
| **Court Official** (`COURT_OFFICIAL`) | `official@court.in` | All Lawyer capabilities + verify/unverify citations |
| **Admin** (`ADMIN`) | `admin@court.in` | Full workspace access + chamber user directory |

---

## API Overview

| Method & Endpoint | Auth / Role | Purpose |
| --- | --- | --- |
| `POST /api/auth/login` | Public | Validates credentials, issues `nyayabrief_session` cookie |
| `POST /api/auth/register` | Public | Registers chamber account (`201`) or rejects duplicates (`409`) |
| `POST /api/auth/logout` | Public | Clears `nyayabrief_session` cookie |
| `GET /api/auth/me` | Authenticated | Returns current user; includes `users` list for `Admin` |
| `GET /api/judgments` | Public | Lists all judgments and hearings |
| `POST /api/judgments/upload` | Authenticated | Parses `multipart/form-data` or JSON judgment text (`201`) |
| `GET /api/judgments/[id]` | Public | Fetches single judgment and linked hearings |
| `PATCH /api/judgments/[id]` | `Court Official` / `Admin` | Toggles citation verification status (`403` for `Lawyer`) |
| `GET /api/hearings` | Public | Lists scheduled hearings sorted chronologically |
| `POST /api/hearings` | Authenticated | Schedules a hearing with 48h urgency evaluation |
| `POST /api/translate` | Public | Generates & caches `en` / `hi` / `hinglish` brief translations |
