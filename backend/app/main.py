from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import mock

app = FastAPI(
    title="GeoMind API",
    version="0.1.0",
    description="Mock API for global technology and geopolitical intelligence."
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(mock.router, prefix="/api")


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}
