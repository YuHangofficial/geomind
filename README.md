# GeoMind

GeoMind is a web-based global technology and geopolitical intelligence dashboard. This initial scaffold uses a Next.js frontend and a FastAPI backend with mock data.

## Project Structure

```text
.
├── app/                    # Next.js app router pages and global styles
├── components/             # React dashboard components
├── lib/                    # Frontend mock data and shared utilities
├── backend/
│   ├── app/
│   │   ├── main.py         # FastAPI entrypoint
│   │   └── routers/        # API routers
│   └── requirements.txt
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Frontend

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The mock dashboard endpoint is `http://localhost:8000/api/dashboard`.
