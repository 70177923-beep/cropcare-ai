# CropCare AI

**CropCare AI** is a bilingual (**English** and **Urdu RTL**) agricultural decision-support web application designed for Pakistani farmers. It combines structured crop cultivation guides for Pakistan's major staple and cash crops (**Wheat, Rice, Cotton, and Tomato**) with **Google Gemini multimodal AI crop disease screening**, private scan storage, and user-isolated scan history powered by **Supabase** and **FastAPI**.

---

## Table of Contents

1. [Problem Statement](#problem-statement)
2. [Project Objectives](#project-objectives)
3. [Main Features](#main-features)
4. [Technologies Used](#technologies-used)
5. [System Architecture](#system-architecture)
6. [How AI Crop Disease Detection Works](#how-ai-crop-disease-detection-works)
7. [Project Structure](#project-structure)
8. [Supabase Database Setup](#supabase-database-setup)
9. [Environment Variable Configuration](#environment-variable-configuration)
10. [Backend & Frontend Setup Instructions](#backend--frontend-setup-instructions)
11. [Running the Complete Project Locally](#running-the-complete-project-locally)
12. [Testing & Verification](#testing--verification)
13. [Important Limitations & Future Improvements](#important-limitations--future-improvements)

---

## Problem Statement

Smallholder and mid-scale farmers in Pakistan frequently lose significant crop yield due to delayed identification of fungal, bacterial, viral, and pest-related plant diseases (such as Wheat Yellow Rust, Rice Blast, Cotton Leaf Curl Virus, and Tomato Early/Late Blight). Access to timely agronomic advice is often limited by:

- **Language barriers:** Most technical agricultural tools are English-only, limiting usability for Urdu-literate farmers.
- **Delayed expert inspection:** Field extension officers cannot immediately inspect every field plot when early leaf symptoms appear.
- **Unsafe guesswork:** Unverified pesticide advice leads to wasted expense, crop damage, and environmental harm.

---

## Project Objectives

1. Provide a clean, responsive, bilingual (**English + Urdu with full RTL support and `Noto Nastaliq Urdu` typography**) farming web platform.
2. Deliver reliable, non-prescriptive crop management guides for **Wheat, Rice, Cotton, and Tomato** covering growth stages, soil/water care, pest/disease awareness, and safe next steps.
3. Build a secure server-side **AI Crop Disease Detection** pipeline using Google Gemini multimodal models to analyze uploaded crop photos and return structured, preliminary diagnostic insights in English or Urdu.
4. Enforce strict **per-user data privacy** using Supabase Authentication, PostgreSQL Row Level Security (RLS), and private object storage (`crop-scans`) without exposing backend API keys to the browser.
5. Emphasize **responsible AI**: clearly communicate preliminary status, cap confidence below 100%, reject or flag non-plant/unclear photos, never fabricate chemical dosages, and advise consulting a local Agriculture Extension Office (*محکمہ زراعت توسیع*) for confirmed treatment decisions.

---

## Main Features

- **Bilingual Interface (`EN` / `UR`):**
  - Instant switching between English (`dir="ltr"`) and Urdu (`dir="rtl"`) persisted in `localStorage`.
  - Complete translated UI, navigation, crop guides, error feedback, and AI diagnosis results.
- **Farmer Authentication & Route Protection:**
  - Email/password signup and login backed by Supabase Auth (`/login`, `/signup`, `/dashboard`).
  - Automatic profile creation and protected routes (`ProtectedRoute`, `PublicOnlyRoute`).
- **Farmer Dashboard (`/dashboard`):**
  - Personalized welcome banner using the authenticated user's profile name.
  - Quick navigation to AI Disease Detection, Scan History, and all four Crop Guides.
- **Detailed Crop Guides (`/guides`, `/guides/wheat`, `/guides/rice`, `/guides/cotton`, `/guides/tomato`):**
  - Reusable data-driven architecture covering growing requirements, growth stages, irrigation and soil care, common diseases/pests, visible symptoms, prevention, and when to consult an agricultural expert.
- **AI Crop Disease Detection (`/detect`):**
  - Supports **JPEG**, **PNG**, and **WebP** uploads via drag-and-drop, file picker, or mobile camera capture.
  - Client-side validation, image preview, and canvas compression before upload (`frontend/src/lib/imageCompression.ts`).
  - Optional crop hint (`Wheat`, `Rice`, `Cotton`, `Tomato`) and farmer field notes.
- **Scan Results & Private Scan History (`/scans`, `/scans/:scanId`):**
  - Structured result card showing uploaded image (via time-limited Supabase signed URL), identified crop, possible disease, severity badge (`healthy`, `mild`, `moderate`, `severe`, `unknown`), confidence score, symptoms, prevention tips, recommended next steps, and preliminary disclaimer.
  - Authenticated users can view or delete only their own scans, enforced by RLS.

---

## Technologies Used

### Frontend (`frontend/`)
- **React 18.3** & **TypeScript 5.7**
- **Vite 6** (build tool & dev server)
- **Tailwind CSS 3.4** (responsive UI & RTL utilities)
- **React Router DOM 6** (client-side routing)
- **@supabase/supabase-js 2.48** (browser authentication & session management)
- **Lucide React** (icons)

### Backend (`backend/`)
- **Python 3.11+** & **FastAPI**
- **Uvicorn** (`backend/run.py` dual-stack IPv6/IPv4 launcher for Windows/macOS/Linux)
- **Google GenAI Python SDK (`google-genai`)** (server-side Gemini multimodal calls with Pydantic structured JSON schema)
- **Supabase Python Client (`supabase`)** (per-request user-scoped PostgREST & Storage access enforcing RLS)
- **Pydantic & Pydantic Settings** (schema validation & `.env` loading)
- **HTTPX** & **Pytest** (JWT verification against Supabase Auth & automated backend unit tests)

### Database, Auth & Storage (`supabase/`)
- **Supabase Auth** (JWT authentication)
- **Supabase PostgreSQL** (`profiles`, `scans`, `chat_sessions`, `chat_messages` tables with RLS policies and explicit `authenticated` role table `GRANT`s)
- **Supabase Private Storage** (`crop-scans` bucket with 10 MB limit, MIME allowlist, and per-user folder RLS `{user_id}/{scan_id}.{ext}`)

---

## System Architecture

```text
+-------------------------------------------------------------------+
|                        Browser / React SPA                        |
|   Vite + TypeScript + Tailwind CSS (English LTR / Urdu RTL)       |
|   - Auth via @supabase/supabase-js (stores user session JWT)      |
|   - Crop Guides (/guides/*) & Dashboard (/dashboard)              |
|   - Image compression + FormData upload -> Authorization: Bearer  |
+------------------------------+-------------------+----------------+
                               |                   |
                 Supabase Auth |                   | HTTPS / REST
                (Login/Signup) |                   | + User JWT
                               v                   v
                    +----------+-------+   +-------+----------------+
                    |  Supabase Auth   |   |    FastAPI Backend     |
                    |  /auth/v1/user   |   |  (Python + Uvicorn)    |
                    +------------------+   |                        |
                                           | 1. Verify Bearer JWT   |
                                           | 2. Validate magic bytes|
                                           | 3. Call Gemini API     |
                                           | 4. Apply guardrails    |
                                           +---+----------------+---+
                                               |                |
                              GEMINI_API_KEY   |                | User JWT
                              (server-only)    v                v (RLS enforced)
                                    +----------+------+  +------+-------------+
                                    |  Google Gemini  |  | Supabase DB/Storage|
                                    |  Multimodal API |  | - crop-scans bucket|
                                    |  (JSON Schema)  |  | - profiles & scans |
                                    +-----------------+  +--------------------+
```

### Security Architecture Highlights
- `GEMINI_API_KEY` lives **only** in `backend/.env` and is never shipped to the browser.
- The backend **never** uses `SUPABASE_SERVICE_ROLE_KEY` to bypass Row Level Security. Instead, every request constructs a user-scoped Supabase client forwarding the verified `Authorization: Bearer <user_jwt>` header so PostgreSQL and Storage RLS enforce `(select auth.uid()) = user_id` natively.

---

## How AI Crop Disease Detection Works

1. **Client Pre-Processing:** The user selects or captures a JPEG, PNG, or WebP photo in `/detect`. Large images are resized/compressed in the browser (`frontend/src/lib/imageCompression.ts`) to stay well under the 10 MB limit.
2. **Authentication & Binary Validation:** `POST /api/v1/scans/analyze` verifies the caller's Supabase Bearer token via `/auth/v1/user`, enforces the `MAX_UPLOAD_BYTES` limit (`10 MB`), and checks binary magic bytes (`backend/app/services/image_validation.py`) to reject spoofed file extensions.
3. **Structured Gemini Analysis:** `backend/app/services/gemini_service.py` sends the image and bilingual system/user prompts (`backend/app/prompts/disease_detection.py`) to Google Gemini using `response_mime_type="application/json"` and `response_schema=DiagnosisResult`.
4. **Responsible AI Guardrails:**
   - Confidence is capped at `<= 0.95` (never claims 100% certainty).
   - Non-plant images set `is_plant_image=false`, `identification_reliable=false`, `severity="unknown"`, and `confidence <= 0.25`.
   - Unclear/unreliable images cap confidence at `<= 0.55` and explain `uncertainty_reason`.
   - Every response includes a mandatory `preliminary_notice` advising confirmation with a local agricultural expert.
5. **Private Persistence:** The image is uploaded to `{user_id}/{scan_id}.{ext}` inside the private `crop-scans` bucket, and metadata + JSON diagnosis are saved in `public.scans`. History and result views generate temporary signed URLs (`SIGNED_URL_EXPIRES_SECONDS`, default 3600s).

---

## Project Structure

```text
cropcare.ai/
├── .env.example                           # Root reference template for all env vars (placeholders only)
├── .gitignore                             # Excludes .env secrets, node_modules, .venv, dist, caches
├── README.md                              # Project documentation
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql         # Tables, triggers, RLS policies, private crop-scans bucket
│       └── 002_authenticated_table_grants.sql  # Additive SQL GRANTs for authenticated role
├── backend/
│   ├── .env.example                       # Backend environment template
│   ├── requirements.txt                   # FastAPI, google-genai, supabase, pytest, etc.
│   ├── run.py                             # Dual-stack IPv6/IPv4 Uvicorn launcher (port 8000)
│   ├── app/
│   │   ├── main.py                        # FastAPI app, CORS middleware, /health endpoint
│   │   ├── api/v1/
│   │   │   ├── router.py                  # API v1 router (/api/v1)
│   │   │   └── scans.py                   # POST /analyze, GET /, GET /{id}, DELETE /{id}
│   │   ├── core/
│   │   │   ├── config.py                  # Pydantic Settings loader (backend/.env)
│   │   │   └── security.py                # Supabase Bearer JWT verification
│   │   ├── prompts/
│   │   │   └── disease_detection.py       # Responsible bilingual EN/UR Gemini prompts
│   │   ├── schemas/
│   │   │   ├── health.py                  # HealthResponse schema
│   │   │   └── scan.py                    # DiagnosisResult & ScanRecordResponse schemas
│   │   └── services/
│   │       ├── gemini_service.py          # Gemini SDK integration + guardrails + API error mapping
│   │       ├── image_validation.py        # MIME, size, and magic-byte validation
│   │       └── supabase_service.py        # User-scoped RLS persistence & signed URLs
│   └── tests/
│       ├── test_health.py                 # Health endpoint test
│       └── test_scans.py                  # Auth, validation, guardrail, and persistence tests
└── frontend/
    ├── .env.example                       # Frontend environment template (public keys only)
    ├── index.html                         # Root HTML with Inter & Noto Nastaliq Urdu fonts
    ├── package.json                       # React, Vite, Tailwind, Supabase JS dependencies
    ├── tailwind.config.js
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx                        # Routes & Auth/Language providers
        ├── config/env.ts                  # Typed Vite environment helpers
        ├── contexts/                      # AuthContext & LanguageContext
        ├── data/cropGuides/               # Bilingual data for Wheat, Rice, Cotton, Tomato
        ├── i18n/                          # Full English (en.ts) and Urdu (ur.ts) translations
        ├── lib/                           # Supabase client, scan API client, canvas image compression
        ├── types/                         # TypeScript domain types
        ├── components/                    # Auth guards, layout, crop guide cards, UI primitives
        └── pages/                         # Landing, Login, Signup, Dashboard, Guides, Detect, Scans
```

---

## Supabase Database Setup

1. Create a new project in the [Supabase Dashboard](https://supabase.com/dashboard).
2. Enable **Email** sign-in under **Authentication → Providers → Email**.
3. Under **Authentication → URL Configuration**, add `http://localhost:5173/**` (and `http://localhost:5173/dashboard`) to **Redirect URLs**.
4. Open **SQL Editor** and execute:
   - [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) — creates `profiles`, `scans`, `chat_sessions`, `chat_messages`, indexes, `handle_new_user` trigger, RLS policies, and the private `crop-scans` bucket (`10 MB` limit, `image/jpeg`, `image/png`, `image/webp`).
   - If upgrading an existing database where `001_initial_schema.sql` was run previously without `GRANT` statements, run [`supabase/migrations/002_authenticated_table_grants.sql`](supabase/migrations/002_authenticated_table_grants.sql) to grant `authenticated` role privileges while keeping RLS enabled.
5. Copy your **Project URL** and **Anon / Publishable Key** from **Project Settings → API**.

---

## Environment Variable Configuration

Placeholder templates are provided in [`.env.example`](.env.example), [`backend/.env.example`](backend/.env.example), and [`frontend/.env.example`](frontend/.env.example). **Never commit real `.env` files.**

### Backend (`backend/.env`)

| Variable | Description | Default / Example |
| --- | --- | --- |
| `CORS_ORIGINS` | Allowed frontend origins (comma-separated) | `http://localhost:5173,http://127.0.0.1:5173` |
| `SUPABASE_URL` | Your Supabase Project URL | `https://your-project-id.supabase.co` |
| `SUPABASE_ANON_KEY` | Supabase anon / publishable key | `your-supabase-anon-or-publishable-key` |
| `SUPABASE_STORAGE_BUCKET` | Private storage bucket name | `crop-scans` |
| `SIGNED_URL_EXPIRES_SECONDS` | Signed image preview expiry (seconds) | `3600` |
| `GEMINI_API_KEY` | Google AI Studio API key (**server-side only**) | `your-google-gemini-api-key` |
| `GEMINI_MODEL` | Gemini multimodal model ID | `gemini-3.5-flash-lite` |
| `MAX_UPLOAD_BYTES` | Maximum upload file size in bytes | `10485760` |

### Frontend (`frontend/.env`)

| Variable | Description | Default / Example |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase Project URL | `https://your-project-id.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anon / publishable key | `your-supabase-anon-or-publishable-key` |
| `VITE_API_BASE_URL` | FastAPI backend base URL | `http://localhost:8000` |

---

## Backend & Frontend Setup Instructions

### Prerequisites
- **Node.js 20+ LTS** and **npm**
- **Python 3.11+**
- A configured **Supabase** project and a **Google Gemini API key**

### 1. Backend Setup

**Windows (PowerShell):**
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
# Edit backend/.env with your Supabase and Gemini credentials
```

**macOS / Linux:**
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit backend/.env with your Supabase and Gemini credentials
```

### 2. Frontend Setup

```powershell
cd frontend
npm install          # Use npm.cmd install on Windows if PowerShell blocks npm.ps1
Copy-Item .env.example .env
# Edit frontend/.env with your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
```

---

## Running the Complete Project Locally

Open **two terminal windows**:

1. **Terminal 1 — Start FastAPI Backend (port `8000`):**
   ```powershell
   cd backend
   .\.venv\Scripts\python.exe run.py
   ```
   *(Using `run.py` binds both IPv6 `::1` and IPv4 `127.0.0.1` on Windows so `http://localhost:8000` works reliably across browsers.)*
   Verify health check: [http://localhost:8000/health](http://localhost:8000/health) → `{"status":"ok","service":"CropCare AI API","environment":"development","version":"0.1.0"}`

2. **Terminal 2 — Start React + Vite Frontend (port `5173`):**
   ```powershell
   cd frontend
   npm.cmd run dev -- --port 5173 --strictPort --host
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Testing & Verification

### Backend Unit & Route Tests (`Pytest`)
```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -v
```
Tests cover health check, Bearer JWT enforcement (`401`/`503`), upload MIME/size/magic-byte validation (`400`/`413`), responsible AI confidence/non-plant guardrails, Gemini error mapping (`403`/`429`), and scan persistence payload validation (using mocked external Supabase/Gemini clients).

### Frontend Typecheck & Production Build
```powershell
cd frontend
npm.cmd run typecheck
npm.cmd run build
```

---

## Important Limitations & Future Improvements

### Current Limitations
- **Preliminary Screening Only:** AI predictions depend on photo lighting, focus, and visible leaf symptoms; they are not laboratory-confirmed diagnoses and should not replace local agronomic extension advice.
- **Supported Crops Scope:** Crop guides and specialized prompt guidance currently focus on four key Pakistani crops (**Wheat, Rice, Cotton, Tomato**).
- **External Quota / Model Availability:** Live image analysis depends on Google Gemini API quota and model availability for the configured API project.
- **AI Farming Assistant (Pending Next Phase):** Database tables (`chat_sessions`, `chat_messages`) are already provisioned in `001_initial_schema.sql`, while the conversational assistant UI/API is planned for the next development phase.

### Planned Future Improvements
- **Phase 5 — Conversational AI Farming Assistant:** Bilingual chat grounded in scan results and crop guides (`chat_sessions` & `chat_messages`).
- **Expanded Crop Coverage:** Additional regional crops (e.g., Sugarcane, Maize, Mango, Potato).
- **Offline Caching / PWA Support:** Offline access to crop guides for rural areas with intermittent connectivity.
- **Agronomist Review & Export:** Printable bilingual PDF scan summaries for sharing with extension officers.
