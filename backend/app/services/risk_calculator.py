import numpy as np
from ml.risk_model import RiskModel

_model = RiskModel()

def calculate_risk_score(temperature: float, humidity: float, methane: float) -> float:
    """
    Sıcaklık, nem ve metan değerlerinden 0-100 arası risk skoru üretir.
    Model eğitilmemişse kural tabanlı fallback kullanılır.
    """
    if _model.is_trained:
        return float(_model.predict(temperature, humidity, methane))

    # Kural tabanlı fallback
    temp_score    = min(max((temperature - 20) / 20, 0), 1) * 40
    humidity_score = max(1 - humidity / 100, 0) * 30        # nem düşükse risk yüksek
    methane_score  = min(methane / 500, 1) * 30

    return round(temp_score + humidity_score + methane_score, 1)
