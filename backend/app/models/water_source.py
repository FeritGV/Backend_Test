from sqlalchemy import Column, Integer, String, Float, Enum
from app.core.database import Base
import enum

class SourceType(str, enum.Enum):
    dam       = "dam"
    pond      = "pond"
    reservoir = "reservoir"
    tank      = "tank"
    lake      = "lake"
    river     = "river"

class WaterSource(Base):
    __tablename__ = "water_sources"

    id           = Column(Integer, primary_key=True, index=True)
    name         = Column(String, nullable=False)
    lat          = Column(Float, nullable=False)
    lon          = Column(Float, nullable=False)
    type         = Column(Enum(SourceType), default=SourceType.reservoir)
    capacity_m3  = Column(Float, nullable=False)   # toplam kapasite (m³)
    current_m3   = Column(Float, nullable=False)   # anlık doluluk (m³)

    @property
    def fill_rate(self) -> float:
        return round(self.current_m3 / self.capacity_m3 * 100, 1) if self.capacity_m3 else 0.0
