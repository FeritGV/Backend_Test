from fastapi import APIRouter
from app.services.weather_service import get_current_weather

router = APIRouter()

@router.get("/{lat}/{lon}")
async def weather(lat: float, lon: float):
    return await get_current_weather(lat, lon)
