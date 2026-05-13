from sqlalchemy import Column, Integer, Float, String, DateTime, JSON, ForeignKey, func
from app.core.database import Base

class PollutionEvent(Base):
    __tablename__ = "pollution_events"

    id              = Column(Integer, primary_key=True, index=True)
    zone_id         = Column(Integer, ForeignKey("waste_zones.id"), nullable=False)
    rain_mm         = Column(Float, nullable=False)        # yağış tahmini (mm)
    slope_deg       = Column(Float, nullable=False)        # ortalama eğim (derece)
    flow_path       = Column(JSON, nullable=True)          # GeoJSON LineString koordinatları
    target_source_id= Column(Integer, ForeignKey("water_sources.id"), nullable=True)
    toxicity_score  = Column(Float, default=0.0)           # 0-100 kirlilik riski
    barrier_points  = Column(JSON, nullable=True)          # önerilen bariyer koordinatları
    created_at      = Column(DateTime, server_default=func.now())
