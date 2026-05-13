from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.models.zone import WasteZone
from app.services.water_source_service import get_all_sources
from app.services.routing_service import sort_sources_by_distance, get_osrm_route, haversine_km
from app.schemas.routing import NearestSourceResult, WaterSourceResponse, RouteResponse

router = APIRouter()

@router.get("/nearest/{zone_id}", response_model=list[NearestSourceResult])
async def nearest_sources(
    zone_id: int,
    limit: int = Query(3, ge=1, le=10),
    db: AsyncSession = Depends(get_db),
):
    zone = await db.get(WasteZone, zone_id)
    if not zone:
        raise HTTPException(status_code=404, detail="Bölge bulunamadı")

    sources = await get_all_sources(db)
    sorted_sources = sort_sources_by_distance(zone.lat, zone.lon, sources)[:limit]

    results = []
    for s in sorted_sources:
        route = await get_osrm_route(zone.lat, zone.lon, s.lat, s.lon)
        results.append(NearestSourceResult(
            source=WaterSourceResponse(
                **{c.name: getattr(s, c.name) for c in s.__table__.columns},
                fill_rate=s.fill_rate,
            ),
            distance_km=route["distance_km"],
            duration_min=route["duration_min"],
        ))
    return results


@router.get("/route", response_model=RouteResponse)
async def get_route(
    from_lat: float, from_lon: float,
    to_lat:   float, to_lon:   float,
):
    result = await get_osrm_route(from_lat, from_lon, to_lat, to_lon)
    return RouteResponse(**result)
