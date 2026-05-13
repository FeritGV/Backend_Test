from sqlalchemy import Column, Integer, String, Float, DateTime, func
from app.core.database import Base

class WasteZone(Base):
    __tablename__ = "waste_zones"

    id          = Column(Integer, primary_key=True, index=True)
    name        = Column(String, nullable=False)
    lat         = Column(Float, nullable=False)
    lon         = Column(Float, nullable=False)
    score       = Column(Float, default=0.0)
    temperature = Column(Float, default=0.0)
    humidity    = Column(Float, default=0.0)
    methane     = Column(Float, default=0.0)
    updated_at  = Column(DateTime, server_default=func.now(), onupdate=func.now())
