from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.water_source import WaterSource

async def get_all_sources(db: AsyncSession) -> list[WaterSource]:
    result = await db.execute(select(WaterSource))
    return result.scalars().all()

async def get_source(db: AsyncSession, source_id: int) -> WaterSource | None:
    return await db.get(WaterSource, source_id)
