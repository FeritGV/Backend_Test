from contextlib import asynccontextmanager
import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import risk, weather, alerts, water_sources, routing, vehicles, pollution
from app.core.database import init_db, AsyncSessionLocal
from app.core.seed import seed

logger = logging.getLogger("uvicorn.error")

@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        await init_db()
        async with AsyncSessionLocal() as db:
            await seed(db)
    except Exception:
        logger.exception("Startup hatası (DB bağlantısı veya seed), uygulama yine de ayağa kalkıyor")
    yield

app = FastAPI(title="Yangın Önleme API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(risk.router,          prefix="/api/risk",           tags=["risk"])
app.include_router(weather.router,       prefix="/api/weather",        tags=["weather"])
app.include_router(alerts.router,        prefix="/api/alerts",         tags=["alerts"])
app.include_router(water_sources.router, prefix="/api/water-sources",  tags=["water-sources"])
app.include_router(routing.router,       prefix="/api/routing",        tags=["routing"])
app.include_router(vehicles.router,      prefix="/api/vehicles",       tags=["vehicles"])
app.include_router(pollution.router,     prefix="/api/pollution",       tags=["pollution"])

@app.get("/health")
def health():
    return {"status": "ok"}
