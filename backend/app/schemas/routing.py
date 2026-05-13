from pydantic import BaseModel
from typing import Optional
from app.models.water_source import SourceType
from app.models.vehicle import VehicleType, VehicleStatus

class WaterSourceResponse(BaseModel):
    id: int
    name: str
    lat: float
    lon: float
    type: SourceType
    capacity_m3: float
    current_m3: float
    fill_rate: float

    class Config:
        from_attributes = True

class NearestSourceResult(BaseModel):
    source: WaterSourceResponse
    distance_km: float
    duration_min: float          # OSRM'den gelen tahmini süre

class RouteResponse(BaseModel):
    distance_km: float
    duration_min: float
    geometry: dict               # GeoJSON LineString

class VehicleResponse(BaseModel):
    id: int
    name: str
    type: VehicleType
    status: VehicleStatus
    lat: float
    lon: float
    capacity_l: float
    assigned_to: Optional[int] = None

    class Config:
        from_attributes = True

class VehicleAssignRequest(BaseModel):
    zone_id: int
