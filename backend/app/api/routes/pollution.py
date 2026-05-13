from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.models.zone import WasteZone
from app.schemas.pollution import FlowSimulationRequest, FlowSimulationResponse, TerrainResponse
from app.services.pollution_service import simulate_flow
from app.services.terrain_service import compute_slope
from app.services.water_source_service import get_all_sources

router = APIRouter()

@router.post("/simulate", response_model=FlowSimulationResponse)
async def run_simulation(req: FlowSimulationRequest, db: AsyncSession = Depends(get_db)):
    zone = await db.get(WasteZone, req.zone_id)
    if not zone:
        raise HTTPException(status_code=404, detail="Bölge bulunamadı")

    sources = await get_all_sources(db)
    result  = await simulate_flow(zone, req.rain_mm, sources)

    return FlowSimulationResponse(
        zone_id=zone.id,
        zone_name=zone.name,
        **result,
    )


@router.get("/terrain/{zone_id}", response_model=TerrainResponse)
async def get_terrain(zone_id: int, db: AsyncSession = Depends(get_db)):
    zone = await db.get(WasteZone, zone_id)
    if not zone:
        raise HTTPException(status_code=404, detail="Bölge bulunamadı")

    terrain = await compute_slope(zone.lat, zone.lon)
    return TerrainResponse(
        zone_id=zone.id,
        slope_deg=terrain["slope_deg"],
        aspect_deg=terrain["aspect_deg"],
        elevation_m=terrain["elevation_m"],
        slope_class=terrain["slope_class"],
    )
