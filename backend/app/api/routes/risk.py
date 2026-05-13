from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.zone import WasteZone
from app.schemas.risk import ZoneResponse
from app.services.weather_service import get_current_weather
from app.services.risk_calculator import calculate_risk_score

router = APIRouter()

@router.get("/zones", response_model=list[ZoneResponse])
async def get_zones(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(WasteZone))
    return result.scalars().all()

@router.get("/score/{zone_id}", response_model=ZoneResponse)
async def get_zone_score(zone_id: int, db: AsyncSession = Depends(get_db)):
    zone = await db.get(WasteZone, zone_id)
    if not zone:
        raise HTTPException(status_code=404, detail="Bölge bulunamadı")

    weather = await get_current_weather(zone.lat, zone.lon)
    score = calculate_risk_score(
        temperature=weather["temperature"],
        humidity=weather["humidity"],
        methane=zone.methane,
    )

    zone.temperature = weather["temperature"]
    zone.humidity    = weather["humidity"]
    zone.score       = score
    await db.commit()
    await db.refresh(zone)
    return zone
