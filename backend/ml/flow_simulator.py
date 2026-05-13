import numpy as np
import math

# Gelecekte gerçek DEM raster verisiyle çalışacak şekilde genişletilebilir.
# Şu an sentetik grid üzerinde D8 (steepest descent) algoritması çalışır.

GRID_SIZE   = 20     # grid hücre sayısı (her yön)
CELL_DEG    = 0.001  # her hücre ~100m


def build_dem_grid(center_lat: float, center_lon: float) -> np.ndarray:
    """Merkez koordinat etrafında sentetik yükseklik grid'i oluşturur."""
    lats = np.linspace(center_lat - GRID_SIZE * CELL_DEG / 2,
                       center_lat + GRID_SIZE * CELL_DEG / 2, GRID_SIZE)
    lons = np.linspace(center_lon - GRID_SIZE * CELL_DEG / 2,
                       center_lon + GRID_SIZE * CELL_DEG / 2, GRID_SIZE)
    grid = np.zeros((GRID_SIZE, GRID_SIZE))

    for i, lat in enumerate(lats):
        for j, lon in enumerate(lons):
            grid[i, j] = (
                850
                + math.sin(lat * 10) * 120
                + math.cos(lon * 8) * 80
                + np.random.default_rng(int(lat * 1000 + lon * 100)).normal(0, 5)
            )
    return grid, lats, lons


def d8_flow_path(center_lat: float, center_lon: float) -> list[tuple[float, float]]:
    """
    D8 (steepest-descent) algoritmasıyla grid üzerinde akış yolu izler.
    Gerçek DEM entegrasyonu için rasterio.warp ile değiştirilebilir.
    """
    grid, lats, lons = build_dem_grid(center_lat, center_lon)
    ci, cj = GRID_SIZE // 2, GRID_SIZE // 2   # başlangıç: merkez hücre

    path = [(lats[ci], lons[cj])]
    visited = set()

    while True:
        visited.add((ci, cj))
        best_val = grid[ci, cj]
        best_ni, best_nj = None, None

        for di in [-1, 0, 1]:
            for dj in [-1, 0, 1]:
                if di == 0 and dj == 0:
                    continue
                ni, nj = ci + di, cj + dj
                if 0 <= ni < GRID_SIZE and 0 <= nj < GRID_SIZE:
                    if (ni, nj) not in visited and grid[ni, nj] < best_val:
                        best_val = grid[ni, nj]
                        best_ni, best_nj = ni, nj

        if best_ni is None:
            break   # yerel minimum ya da grid sınırı

        ci, cj = best_ni, best_nj
        path.append((lats[ci], lons[cj]))

    return path
