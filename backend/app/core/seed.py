import json, pathlib
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.models.zone import WasteZone
from app.models.water_source import WaterSource, SourceType
from app.models.vehicle import Vehicle, VehicleType, VehicleStatus

DATA_DIR = pathlib.Path(__file__).parent.parent.parent.parent / "data" / "sample"

async def seed(db: AsyncSession):
    await _seed_zones(db)
    await _seed_water_sources(db)
    await _seed_vehicles(db)

async def _seed_zones(db: AsyncSession):
    count = (await db.execute(select(func.count()).select_from(WasteZone))).scalar()
    if count:
        return
    geojson = json.loads((DATA_DIR / "waste_zones.geojson").read_text())
    for f in geojson["features"]:
        p = f["properties"]
        db.add(WasteZone(
            id=p["id"], name=p["name"],
            lat=f["geometry"]["coordinates"][1],
            lon=f["geometry"]["coordinates"][0],
            methane=p.get("methane", 0),
            temperature=p.get("temperature", 0.0),
            humidity=p.get("humidity", 0.0),
            score=0,
        ))
    await db.commit()

async def _seed_water_sources(db: AsyncSession):
    count = (await db.execute(select(func.count()).select_from(WaterSource))).scalar()
    if count:
        return
    geojson = json.loads((DATA_DIR / "water_sources.geojson").read_text())
    for f in geojson["features"]:
        p = f["properties"]
        db.add(WaterSource(
            id=p["id"], name=p["name"],
            lat=f["geometry"]["coordinates"][1],
            lon=f["geometry"]["coordinates"][0],
            type=SourceType(p["type"]),
            capacity_m3=p["capacity_m3"],
            current_m3=p["current_m3"],
        ))
    await db.commit()

async def _seed_vehicles(db: AsyncSession):
    count = (await db.execute(select(func.count()).select_from(Vehicle))).scalar()
    if count:
        return
    vehicles = [
        Vehicle(name="İtfaiye-1",  type=VehicleType.truck,    status=VehicleStatus.available, lat=39.93, lon=32.85, capacity_l=8000),
        Vehicle(name="İtfaiye-2",  type=VehicleType.truck,    status=VehicleStatus.available, lat=39.95, lon=32.72, capacity_l=8000),
        Vehicle(name="Tanker-1",   type=VehicleType.tanker,   status=VehicleStatus.available, lat=39.89, lon=33.01, capacity_l=15000),
        Vehicle(name="Helikopter", type=VehicleType.aircraft, status=VehicleStatus.available, lat=39.98, lon=32.95, capacity_l=3000),
    ]
    db.add_all(vehicles)
    await db.commit()
