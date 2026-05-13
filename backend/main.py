from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import risk, weather, alerts, water_sources, routing, vehicles, pollution
from app.core.database import init_db, AsyncSessionLocal
from app.core.seed import seed

app = FastAPI(title="Yangın Önleme API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # frontend URL production'da env'den alınabilir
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

@app.on_event("startup")
async def startup():
    await init_db()
    async with AsyncSessionLocal() as db:
        await seed(db)

@app.get("/health")
def health():
    return {"status": "ok"}
