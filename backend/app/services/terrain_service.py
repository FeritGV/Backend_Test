import math
import httpx

NASA_POWER_URL = "https://power.larc.nasa.gov/api/temporal/daily/point"

async def get_elevation(lat: float, lon: float) -> float:
    """Open Elevation API ile yükseklik verisi çeker."""
    url = f"https://api.open-elevation.com/api/v1/lookup?locations={lat},{lon}"
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            resp = await client.get(url)
            resp.raise_for_status()
            return float(resp.json()["results"][0]["elevation"])
    except Exception:
        # API erişilemezse koordinata dayalı kaba tahmin
        return _synthetic_elevation(lat, lon)


def _synthetic_elevation(lat: float, lon: float) -> float:
    """Gerçek DEM yokken deterministik sentetik yükseklik üretir."""
    return 850 + math.sin(lat * 10) * 120 + math.cos(lon * 8) * 80


async def compute_slope(lat: float, lon: float, delta: float = 0.005) -> dict:
    """
    Merkez + 4 komşu noktanın yüksekliğinden eğim ve bakı hesaplar.
    delta ≈ 500 m  (~0.005 derece enlem/boylam)
    """
    center = await get_elevation(lat, lon)
    north  = await get_elevation(lat + delta, lon)
    south  = await get_elevation(lat - delta, lon)
    east   = await get_elevation(lat, lon + delta)
    west   = await get_elevation(lat, lon - delta)

    # metre cinsinden yatay mesafe
    horiz_m = delta * 111_000

    dz_dy = (north - south) / (2 * horiz_m)   # kuzey-güney gradyan
    dz_dx = (east  - west)  / (2 * horiz_m)   # doğu-batı gradyan

    slope_rad  = math.atan(math.sqrt(dz_dx ** 2 + dz_dy ** 2))
    slope_deg  = math.degrees(slope_rad)
    aspect_deg = (math.degrees(math.atan2(dz_dx, dz_dy)) + 360) % 360

    slope_class = (
        "flat"     if slope_deg < 2  else
        "gentle"   if slope_deg < 8  else
        "moderate" if slope_deg < 20 else
        "steep"
    )

    return {
        "elevation_m": round(center, 1),
        "slope_deg":   round(slope_deg, 2),
        "aspect_deg":  round(aspect_deg, 1),
        "slope_class": slope_class,
        "dz_dx":       dz_dx,
        "dz_dy":       dz_dy,
    }


async def get_precipitation_forecast(lat: float, lon: float) -> float:
    """OpenWeather 5 günlük tahminden ilk 24 saatteki toplam yağışı döndürür (mm)."""
    from app.core.config import settings
    url = "https://api.openweathermap.org/data/2.5/forecast"
    params = {"lat": lat, "lon": lon, "appid": settings.openweather_api_key, "units": "metric"}

    try:
        async with httpx.AsyncClient(timeout=8) as client:
            resp = await client.get(url, params=params)
            resp.raise_for_status()
            items = resp.json()["list"][:8]   # ilk 24 saat (3 saatlik dilimleri)
            return sum(item.get("rain", {}).get("3h", 0) for item in items)
    except Exception:
        return 12.0   # varsayılan: orta şiddetli yağış
