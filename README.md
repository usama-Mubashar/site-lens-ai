# SiteLens AI — Website Auditing & Performance Intelligence Platform

SiteLens AI is a modern SaaS platform designed for engineering teams and website owners to perform continuous synthetic audits, Core Web Vitals profiling, SEO analysis, and automated AI-driven code remediation.

---

## 1. Project Architecture

The codebase follows a decoupled client-server architecture with strict TypeScript types, centralized validation schemas, and predictable state management.

```text
sitelens/
├── frontend/                     # React + TypeScript + Vite + Tailwind CSS
│   ├── public/
│   │   └── favicon.svg           # Custom vector lens brand mark
│   ├── src/
│   │   ├── components/
│   │   │   ├── brand/            # Logo & BrandShowcase components
│   │   │   ├── feedback/         # OAuthNoticeModal & interactive alerts
│   │   │   └── ui/               # Button, Input, Checkbox, Badge, Alert
│   │   ├── context/              # AuthProvider & Context definitions
│   │   ├── hooks/                # useAuth custom hook
│   │   ├── layouts/              # AuthLayout (split-screen) & DashboardLayout
│   │   ├── pages/                # LoginPage, RegisterPage, ForgotPasswordPage, DashboardPage
│   │   ├── routes/               # AppRoutes & ProtectedRoute guard
│   │   ├── schemas/              # Zod validation schemas (login, register, forgot-password)
│   │   ├── services/             # API client & authService
│   │   ├── types/                # TypeScript interfaces
│   │   ├── App.tsx               # App entrypoint with BrowserRouter & AuthProvider
│   │   ├── index.css             # Tailwind base directives & design tokens
│   │   └── main.tsx              # React 19 root mount
│   ├── .env.example
│   ├── tailwind.config.js        # Design tokens configuration
│   └── vite.config.ts
├── backend/                      # Node.js + Express + TypeScript API
│   ├── prisma/
│   │   └── schema.prisma         # Planned PostgreSQL schema (User, Session, Audit)
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.ts            # Validated environment configuration via Zod
│   │   │   └── database.ts       # Resilient PostgreSQL status manager
│   │   ├── controllers/          # healthController, authController
│   │   ├── middleware/           # errorHandler, requestLogger, validateRequest, authMiddleware
│   │   ├── routes/               # index.ts, authRoutes.ts, healthRoutes.ts
│   │   ├── services/             # authService (status, login, register, demo session)
│   │   ├── utils/                # apiResponse (standardized JSON envelopes)
│   │   ├── validators/           # Zod request validators
│   │   ├── app.ts                # Express app factory with CORS & error handling
│   │   └── server.ts             # Server entrypoint with graceful shutdown
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
├── package.json                  # Root monorepo orchestrator with concurrently
├── .gitignore
└── README.md
```

---

## 2. Professional Light-First SaaS Design System

SiteLens AI utilizes a refined, light-first professional design system engineered for maximum contrast, calm developer aesthetics, and high visual legibility:

| Token | Hex / Slate Scale | Usage |
| :--- | :--- | :--- |
| **Canvas Background** | `#F8FAFC` (Slate-50) | Main page background |
| **Surface** | `#FFFFFF` | Panels, cards, and modal dialogs |
| **Subtle Background** | `#F1F5F9` (Slate-100) | Secondary panels, tags, code snippets |
| **Primary Text** | `#0F172A` (Slate-900) | Headings, primary labels, main buttons |
| **Secondary Text** | `#475569` (Slate-600) | Form labels, navigation links |
| **Muted Text** | `#64748B` (Slate-500) | Helper text, secondary descriptions |
| **Border / Stroke** | `#E2E8F0` (Slate-200) | Structural dividing lines and container borders |
| **Input Border** | `#CBD5E1` (Slate-300) | Interactive field borders |
| **Brand Accent** | `#4F46E5` (Indigo-600) | Focus states, active links, primary accents |
| **Success** | `#16A34A` / `#F0FDF4` | Optimal scores, passing checks |
| **Warning** | `#D97706` / `#FFFBEB` | Performance opportunities and notices |
| **Error** | `#DC2626` / `#FEF2F2` | Validation errors and critical alerts |

Typography: **Inter** with **JetBrains Mono** for technical code and diagnostic metrics.

---

## 3. Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher (v22+ recommended)
- **npm**: v9.0.0 or higher

### Quick Start (Run Both Applications Concurrently)

1. Clone or open the workspace root:
   ```bash
   cd sitelens
   ```

2. Install all dependencies across workspace:
   ```bash
   npm install
   npm install --prefix frontend
   npm install --prefix backend
   ```

3. Launch both frontend and backend development servers with one command:
   ```bash
   npm run dev
   ```

- **Frontend Client**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 4. Available Scripts

Run from the root directory:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts frontend (Vite) and backend (tsx watch) concurrently |
| `npm run dev:frontend` | Starts only the Vite frontend development server |
| `npm run dev:backend` | Starts only the Express TypeScript backend server |
| `npm run build` | Compiles backend TypeScript and builds the production frontend bundle |
| `npm run build:frontend`| Runs `tsc -b && vite build` in `frontend/` |
| `npm run build:backend` | Runs `tsc` in `backend/` |
| `npm run lint` | Runs linter across frontend (`oxlint`) and backend type checks |

---

## 5. Environment Variables

### Frontend (`frontend/.env`)
```bash
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME="SiteLens AI"
```

### Backend (`backend/.env`)
```bash
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

# Planned PostgreSQL Database Connection
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/sitelens_db?schema=public

# Production JWT Configuration
JWT_SECRET=sitelens_dev_jwt_secret_change_in_production_min_32_chars
JWT_EXPIRES_IN=7d

# Google OAuth 2.0 Credentials (Optional in Phase 1)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

---

## 6. Authentication Architecture & Security Roadmap

### Login experience

The login route uses the light-first SiteLens token set in `frontend/src/index.css` (`--ink`, `--muted`, `--border`, `--accent`, state colors, and shared radius values). `AuthLayout` checks `/api/health` for the development environment badge, while the minimal `BrandPanel`, `TextField`, `PasswordField`, and `GoogleButton` keep the page composition small and reusable. The form validates with Zod through React Hook Form on blur and change, reserves error space to avoid layout shift, and only accepts same-origin relative `?next=` paths before redirecting.

To wire a real auth provider, implement `POST /api/auth/login` in `frontend/src/services/authService.ts`'s backend counterpart. Return a generic failure response for invalid credentials and set the authenticated session in an `httpOnly`, `Secure`, `SameSite=Lax` cookie on the server. Add CSRF validation and server-side IP/email throttling before issuing the cookie; do not return access tokens to the browser or store them in Web Storage. Configure `VITE_API_URL` and `VITE_SHOW_ENV_BADGES` in `frontend/.env` for local API and badge behavior.

### Current Phase 1 Status
1. **Real database-backed authentication**: Prisma manages the PostgreSQL `User`, `Session`, and `Audit` schema. Apply the initial migration with `cd backend && npx prisma migrate dev`.
2. **Secure browser sessions**: Login issues an `httpOnly`, `SameSite=Lax` cookie; the frontend uses `credentials: include` and never stores tokens in localStorage or sessionStorage. `GET /api/auth/me` validates the cookie session.
3. **Protected auth surface**: Helmet security headers, strict CORS, origin checks, generic credential errors, IP/email login throttling, password hashing with Node's `scrypt`, and logout cookie clearing are enabled.
4. **Client-Side Form Validation**: Uses Zod schemas and `react-hook-form` to enforce email formats, minimum 8-character passwords with uppercase letters and numbers, password confirmation matching, and Terms of Service acceptance.

### Production Integration Roadmap
1. **PostgreSQL Setup**:
   - Provision a PostgreSQL database (local Docker, Supabase, or RDS).
   - Update `DATABASE_URL` in `backend/.env`.
   - Run Prisma migrations: `cd backend && npx prisma migrate dev --name init`.
2. **Password Hashing**:
   - Install `argon2` or `bcrypt` in the backend service to store hashed passwords in the `passwordHash` column of the `User` model.
3. **Session & JWT Tokens**:
   - Issue signed JWT access tokens with short TTL (e.g., 15 minutes) and HTTP-only, secure, SameSite refresh cookies for session rotation.
4. **Google OAuth 2.0**:
   - Create OAuth Client ID credentials in Google Cloud Console.
   - Configure Authorized Redirect URI: `http://localhost:5000/api/auth/google/callback`.
   - Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to `backend/.env`.
