from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class FlowSimulationRequest(BaseModel):
    zone_id:  int
    rain_mm:  Optional[float] = None   # None → OpenWeather'dan çek

class BarrierPoint(BaseModel):
    lat:   float
    lon:   float
    priority: str                      # high | medium | low
    reason:   str

class FlowSimulationResponse(BaseModel):
    zone_id:          int
    zone_name:        str
    rain_mm:          float
    slope_deg:        float
    toxicity_score:   float
    flow_path:        dict              # GeoJSON LineString
    target_source:    Optional[str]    # etkilenen su kaynağı adı
    barrier_points:   list[BarrierPoint]
    recommendation:   str

class TerrainResponse(BaseModel):
    zone_id:     int
    slope_deg:   float
    aspect_deg:  float                 # bakı (0=kuzey, 90=doğu…)
    elevation_m: float
    slope_class: str                   # flat | gentle | moderate | steep
