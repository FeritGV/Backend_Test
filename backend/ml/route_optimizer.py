from dataclasses import dataclass
from app.services.routing_service import haversine_km

@dataclass
class Assignment:
    vehicle_id: int
    source_id:  int
    distance_km: float
    score: float        # düşük = öncelikli

def optimize_assignments(vehicles: list, sources: list, zone_lat: float, zone_lon: float) -> list[Assignment]:
    """
    Mevcut araçları su kaynaklarına atar.
    Basit greedy: en yakın müsait kaynak → en yakın müsait araç.
    """
    available_vehicles = [v for v in vehicles if v.status == "available"]
    usable_sources     = [s for s in sources if s.fill_rate > 10]

    assignments = []
    used_sources = set()

    for vehicle in available_vehicles:
        best = None
        best_score = float("inf")

        for source in usable_sources:
            if source.id in used_sources:
                continue

            # araçtan kaynağa + kaynaktan yangın bölgesine toplam mesafe
            to_source  = haversine_km(vehicle.lat, vehicle.lon, source.lat, source.lon)
            to_zone    = haversine_km(source.lat, source.lon, zone_lat, zone_lon)
            fill_bonus = (100 - source.fill_rate) / 100  # dolu kaynak tercih edilir

            score = to_source + to_zone + fill_bonus * 5

            if score < best_score:
                best_score = score
                best = source

        if best:
            used_sources.add(best.id)
            assignments.append(Assignment(
                vehicle_id=vehicle.id,
                source_id=best.id,
                distance_km=round(haversine_km(vehicle.lat, vehicle.lon, best.lat, best.lon), 2),
                score=round(best_score, 2),
            ))

    return assignments
