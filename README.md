# Viraasat — AI-Powered Smart Handicraft Marketplace

Scaffold for the project described in the synopsis: an Amazon/Flipkart-style
marketplace for Indian handicrafts, with AI-generated listings, a Rufus-style
shopping assistant, and Razorpay/UPI checkout.

## Structure

```
viraasat/
├── backend/     FastAPI + PostgreSQL + Gemini + Razorpay
└── frontend/    Next.js 15 (App Router) + Tailwind CSS 4
```

## 1. Database (PostgreSQL via Docker)

```bash
docker compose up -d
```

This starts Postgres on `localhost:5432` with the credentials already wired
into `backend/.env.example`. No Docker? Install Postgres locally and create
a `viraasat_db` database + user matching `.env.example` instead.

## 2. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # then fill in GEMINI_API_KEY and RAZORPAY keys
uvicorn app.main:app --reload --port 8000
```

Tables are created automatically on startup (for local dev — swap to Alembic
migrations before production). Then seed starter categories:

```bash
python seed.py
```

API docs: http://localhost:8000/docs

**Getting keys:**
- Gemini API key (free tier): https://aistudio.google.com/apikey
- Razorpay test keys: https://dashboard.razorpay.com/app/keys (use test mode — no real money moves, and UPI test flows work out of the box)

## 3. Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Visit http://localhost:3000

## What's already wired up

- **Auth**: register/login (JWT), roles = buyer / artisan / admin
- **Products**: create (artisan), list, get by id, naive text search
- **AI listing generator**: `POST /api/ai/generate-listing` turns an artisan's
  rough notes into a title, description, cultural story, tags, and a price
  range (Gemini). Works without a key too — returns clearly-labeled
  placeholder text so you can build the UI before wiring the API key.
- **Rufus-style assistant**: `POST /api/ai/chat`, wired into a floating
  widget on every page (`components/AIAssistant.tsx`)
- **Orders + Razorpay**: `POST /api/orders` creates a Razorpay order (UPI
  method preset); `POST /api/orders/:id/verify-payment` verifies the
  signature after checkout completes client-side

## What's intentionally left as next steps

These are called out in code comments where relevant:

1. **Semantic search** — the `q` param on `GET /api/products` does a plain
   `ILIKE` for now. Swap in Qdrant: embed product text with Gemini's
   embedding endpoint, store the vector id on `Product.embedding_id`, query
   Qdrant instead of Postgres for the `q` search.
2. **Computer Vision quality/authenticity check** — `Product.ai_quality_score`
   and `ai_authenticity_flag` exist in the schema but nothing populates them
   yet. Natural spot to add an image-analysis call (Gemini vision, or a CV
   model) when a product is created.
3. **Image upload** — products currently take a list of image URLs; wire up
   direct Cloudinary upload from the artisan dashboard.
4. **Razorpay checkout UI** — the `/cart` page has a placeholder; add the
   Razorpay Checkout JS SDK there using `NEXT_PUBLIC_RAZORPAY_KEY_ID`.
5. **Alembic migrations** — replace `Base.metadata.create_all` with proper
   migrations once the schema stabilizes.
6. **Recommendation engine + demand forecasting dashboards** mentioned in the
   synopsis — build once there's real order data to work from.

## Tech stack (matches the synopsis)

Next.js 15 · React 19 · Tailwind CSS 4 · FastAPI · PostgreSQL 17 · Google
Gemini · Razorpay (UPI-first checkout)
