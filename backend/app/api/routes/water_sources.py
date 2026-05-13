from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.services.water_source_service import get_all_sources, get_source
from app.schemas.routing import WaterSourceResponse

router = APIRouter()

@router.get("", response_model=list[WaterSourceResponse])
async def list_water_sources(db: AsyncSession = Depends(get_db)):
    sources = await get_all_sources(db)
    return [
        WaterSourceResponse(
            **{c.name: getattr(s, c.name) for c in s.__table__.columns},
            fill_rate=s.fill_rate,
        )
        for s in sources
    ]

@router.get("/{source_id}", response_model=WaterSourceResponse)
async def get_water_source(source_id: int, db: AsyncSession = Depends(get_db)):
    s = await get_source(db, source_id)
    if not s:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Su kaynağı bulunamadı")
    return WaterSourceResponse(
        **{c.name: getattr(s, c.name) for c in s.__table__.columns},
        fill_rate=s.fill_rate,
    )
