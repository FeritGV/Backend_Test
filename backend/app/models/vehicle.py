from sqlalchemy import Column, Integer, String, Float, Enum, Boolean, ForeignKey
from app.core.database import Base
import enum

class VehicleType(str, enum.Enum):
    truck     = "truck"       # kara aracı
    aircraft  = "aircraft"   # hava aracı
    tanker    = "tanker"      # su tankeri

class VehicleStatus(str, enum.Enum):
    available = "available"
    en_route  = "en_route"
    on_site   = "on_site"

class Vehicle(Base):
    __tablename__ = "vehicles"

    id           = Column(Integer, primary_key=True, index=True)
    name         = Column(String, nullable=False)
    type         = Column(Enum(VehicleType), default=VehicleType.truck)
    status       = Column(Enum(VehicleStatus), default=VehicleStatus.available)
    lat          = Column(Float, nullable=False)
    lon          = Column(Float, nullable=False)
    capacity_l   = Column(Float, default=5000.0)   # su kapasitesi (litre)
    assigned_to  = Column(Integer, ForeignKey("waste_zones.id"), nullable=True)
