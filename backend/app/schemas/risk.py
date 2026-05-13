from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class ZoneBase(BaseModel):
    name: str
    lat: float
    lon: float

class ZoneCreate(ZoneBase):
    pass

class ZoneResponse(ZoneBase):
    id: int
    score: float
    temperature: float
    humidity: float
    methane: float
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class AlertRequest(BaseModel):
    zone_id: int
    score: float
