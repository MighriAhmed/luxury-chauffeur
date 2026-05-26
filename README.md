# PrestigeDrive — Luxury Chauffeur Landing Page

A modern, SEO-optimized luxury chauffeur service landing page with **Astro + Tailwind CSS** frontend and **FastAPI + MongoDB (Motor)** backend.

## Project Structure

```
luxury-chauffeur/
├── frontend/          # Astro + Tailwind CSS
├── backend/           # FastAPI + Motor
├── docker-compose.yml # MongoDB + API
└── README.md
```

## Features

### Frontend
- Premium dark/gold luxury UI
- Fully responsive (mobile, tablet, desktop)
- SEO heading hierarchy (1× H1, 3× H2, 3× H3)
- FAQ with NeuroWriter keyword optimization + JSON-LD schema
- Hero, About, Services, Fleet, Testimonials, Booking, FAQ, Contact, Footer
- Form integration with REST API

### Backend
- REST API for bookings and contact (`/api/v1/bookings`, `/api/v1/contact`)
- MongoDB via Motor (async)
- Pydantic validation
- SMTP email notifications
- CORS configuration
- Optional API key security
- Health check endpoint

## Quick Start

### Prerequisites
- Node.js 22+
- Python 3.11+
- MongoDB (local or Docker)

### 1. Start MongoDB (Docker)

```bash
docker compose up mongodb -d
```

### 2. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
copy .env.example .env       # Edit SMTP and MongoDB settings
uvicorn app.main:app --reload --port 8000
```

API docs (when `DEBUG=true`): http://localhost:8000/docs

### 3. Frontend

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Open http://localhost:4321

### Environment Variables

**Frontend** (`frontend/.env`):
| Variable | Description |
|----------|-------------|
| `PUBLIC_API_URL` | Backend API URL (default: `http://localhost:8000`) |
| `PUBLIC_SITE_URL` | Canonical site URL for SEO |

**Backend** (`backend/.env`):
| Variable | Description |
|----------|-------------|
| `MONGODB_URL` | MongoDB connection string |
| `MONGODB_DB` | Database name |
| `CORS_ORIGINS` | Comma-separated allowed origins |
| `SMTP_*` | Email notification settings |
| `API_KEY` | Optional — require `X-API-Key` header on POST routes |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health + DB status |
| `POST` | `/api/v1/bookings` | Create booking |
| `POST` | `/api/v1/contact` | Send contact message |

## Production Build

```bash
# Frontend
cd frontend && npm run build

# Backend
cd backend && uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## SEO Structure

- **H1:** Luxury Chauffeur Service for Airport Transfers & Private Transportation
- **H2:** Premium Chauffeur Services for Business and Leisure Travel
- **H3:** Executive airport transfer with professional drivers
- **H2:** Private Driver & VIP Transportation Solutions
- **H3:** Luxury car service for corporate events and city travel
- **H2:** Book Reliable Chauffeur Services Online
- **H3:** Fast and secure online booking for private transportation

## License

MIT
