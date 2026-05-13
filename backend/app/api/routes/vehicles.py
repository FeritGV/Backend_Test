from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.vehicle import Vehicle, VehicleStatus
from app.schemas.routing import VehicleResponse, VehicleAssignRequest

router = APIRouter()

@router.get("", response_model=list[VehicleResponse])
async def list_vehicles(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Vehicle))
    return result.scalars().all()

@router.post("/{vehicle_id}/assign", response_model=VehicleResponse)
async def assign_vehicle(
    vehicle_id: int,
    body: VehicleAssignRequest,
    db: AsyncSession = Depends(get_db),
):
    vehicle = await db.get(Vehicle, vehicle_id)
    if not vehicle:
        raise HTTPException(status_code=404, detail="Araç bulunamadı")
    if vehicle.status != VehicleStatus.available:
        raise HTTPException(status_code=409, detail="Araç müsait değil")

    vehicle.status      = VehicleStatus.en_route
    vehicle.assigned_to = body.zone_id
    await db.commit()
    await db.refresh(vehicle)
    return vehicle

@router.post("/{vehicle_id}/release", response_model=VehicleResponse)
async def release_vehicle(vehicle_id: int, db: AsyncSession = Depends(get_db)):
    vehicle = await db.get(Vehicle, vehicle_id)
    if not vehicle:
        raise HTTPException(status_code=404, detail="Araç bulunamadı")

    vehicle.status      = VehicleStatus.available
    vehicle.assigned_to = None
    await db.commit()
    await db.refresh(vehicle)
    return vehicle
