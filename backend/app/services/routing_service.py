import math
import httpx
from typing import Optional

OSRM_BASE = "http://router.project-osrm.org/route/v1/driving"

def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    R = 6371.0
    φ1, φ2 = math.radians(lat1), math.radians(lat2)
    dφ = math.radians(lat2 - lat1)
    dλ = math.radians(lon2 - lon1)
    a = math.sin(dφ / 2) ** 2 + math.cos(φ1) * math.cos(φ2) * math.sin(dλ / 2) ** 2
    return R * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))


async def get_osrm_route(
    origin_lat: float, origin_lon: float,
    dest_lat: float,   dest_lon: float,
) -> dict:
    url = f"{OSRM_BASE}/{origin_lon},{origin_lat};{dest_lon},{dest_lat}"
    params = {"overview": "full", "geometries": "geojson", "steps": "false"}

    try:
        async with httpx.AsyncClient(timeout=5) as client:
            resp = await client.get(url, params=params)
            resp.raise_for_status()
            data = resp.json()
            leg = data["routes"][0]["legs"][0]
            return {
                "distance_km":  round(leg["distance"] / 1000, 2),
                "duration_min": round(leg["duration"] / 60, 1),
                "geometry":     data["routes"][0]["geometry"],
            }
    except Exception:
        # OSRM erişilemezse Haversine ile tahmin yap
        dist = haversine_km(origin_lat, origin_lon, dest_lat, dest_lon)
        return {
            "distance_km":  round(dist, 2),
            "duration_min": round(dist / 60 * 60, 1),  # 60 km/s ortalama hız
            "geometry": {
                "type": "LineString",
                "coordinates": [[origin_lon, origin_lat], [dest_lon, dest_lat]],
            },
        }


def sort_sources_by_distance(origin_lat, origin_lon, sources):
    return sorted(
        sources,
        key=lambda s: haversine_km(origin_lat, origin_lon, s.lat, s.lon),
    )
