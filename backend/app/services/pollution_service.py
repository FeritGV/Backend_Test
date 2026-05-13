import math
from app.services.terrain_service import compute_slope, get_precipitation_forecast
from app.services.routing_service import haversine_km

STEP_DEG   = 0.002   # ~200 m adım büyüklüğü
MAX_STEPS  = 40      # maksimum akış adımı

async def simulate_flow(zone, rain_mm: float | None, water_sources: list) -> dict:
    terrain = await compute_slope(zone.lat, zone.lon)
    if rain_mm is None:
        rain_mm = await get_precipitation_forecast(zone.lat, zone.lon)

    path_coords = _trace_flow(zone.lat, zone.lon, terrain["dz_dx"], terrain["dz_dy"])
    end_lat, end_lon = path_coords[-1]

    # En yakın etkilenen su kaynağını bul
    target = min(
        water_sources,
        key=lambda s: haversine_km(end_lat, end_lon, s.lat, s.lon),
        default=None,
    )

    toxicity = _toxicity_score(
        rain_mm=rain_mm,
        slope_deg=terrain["slope_deg"],
        methane=zone.methane,
    )

    barrier_pts = _suggest_barriers(path_coords, toxicity)

    recommendation = _build_recommendation(toxicity, rain_mm, target)

    return {
        "rain_mm":       round(rain_mm, 1),
        "slope_deg":     terrain["slope_deg"],
        "toxicity_score": toxicity,
        "flow_path": {
            "type": "LineString",
            "coordinates": [[lon, lat] for lat, lon in path_coords],
        },
        "target_source": target.name if target else None,
        "barrier_points": barrier_pts,
        "recommendation": recommendation,
    }


def _trace_flow(start_lat: float, start_lon: float, dz_dx: float, dz_dy: float) -> list:
    """Eğim yönünde adım adım akış yolu çizer."""
    path = [(start_lat, start_lon)]
    lat, lon = start_lat, start_lon

    magnitude = math.sqrt(dz_dx ** 2 + dz_dy ** 2) or 1e-9
    # Aşağı eğim yönü: gradyanın tersi
    dir_lat = -dz_dy / magnitude
    dir_lon = -dz_dx / magnitude

    for _ in range(MAX_STEPS):
        lat += dir_lat * STEP_DEG
        lon += dir_lon * STEP_DEG
        path.append((round(lat, 6), round(lon, 6)))

    return path


def _toxicity_score(rain_mm: float, slope_deg: float, methane: float) -> float:
    rain_factor    = min(rain_mm / 50, 1.0) * 35
    slope_factor   = min(slope_deg / 30, 1.0) * 35
    methane_factor = min(methane / 500, 1.0) * 30
    return round(rain_factor + slope_factor + methane_factor, 1)


def _suggest_barriers(path: list, toxicity: float) -> list:
    if toxicity < 30:
        return []

    barriers = []
    # Yolun %25, %50 ve %75 noktalarına bariyer öner
    checkpoints = [len(path) // 4, len(path) // 2, len(path) * 3 // 4]

    for i, idx in enumerate(checkpoints):
        if idx >= len(path):
            continue
        lat, lon = path[idx]
        priority = "high" if toxicity >= 70 else "medium" if toxicity >= 50 else "low"
        barriers.append({
            "lat": lat, "lon": lon,
            "priority": priority if i == 0 else ("medium" if i == 1 else "low"),
            "reason": ["İlk sızıntı noktası", "Orta güzergah", "Su havzası girişi"][i],
        })

    return barriers


def _build_recommendation(toxicity: float, rain_mm: float, target) -> str:
    source_name = target.name if target else "yakın su havzası"
    if toxicity >= 70:
        return (
            f"KRİTİK: {rain_mm:.0f} mm yağış ile zehirli maddeler {source_name}'na "
            f"ulaşabilir. Tüm bariyer noktalarına acil müdahale gerekmektedir."
        )
    if toxicity >= 50:
        return (
            f"UYARI: Orta düzey kirlilik riski. {source_name} etkilenebilir. "
            f"Öncelikli bariyer noktası kurulumu önerilir."
        )
    if toxicity >= 30:
        return (
            f"DİKKAT: Düşük-orta kirlilik riski. {source_name} çevresinde "
            f"izleme artırılmalıdır."
        )
    return "Risk düşük. Standart izleme yeterlidir."
