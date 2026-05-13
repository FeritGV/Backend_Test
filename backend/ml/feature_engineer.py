import pandas as pd
import numpy as np

def prepare_features(df: pd.DataFrame) -> tuple[np.ndarray, np.ndarray]:
    """
    Ham veri çerçevesini model özelliklerine dönüştürür.
    Beklenen sütunlar: temperature, humidity, methane, risk_score (hedef)
    """
    feature_cols = ["temperature", "humidity", "methane"]
    target_col   = "risk_score"

    df = df.dropna(subset=feature_cols + [target_col])

    X = df[feature_cols].values
    y = df[target_col].values

    return X, y


def generate_synthetic_data(n: int = 500) -> pd.DataFrame:
    """Geliştirme aşaması için sentetik eğitim verisi üretir."""
    rng = np.random.default_rng(42)
    temperature = rng.uniform(15, 45, n)
    humidity    = rng.uniform(10, 90, n)
    methane     = rng.uniform(0, 600, n)

    score = (
        np.clip((temperature - 20) / 20, 0, 1) * 40 +
        np.clip(1 - humidity / 100, 0, 1) * 30 +
        np.clip(methane / 500, 0, 1) * 30 +
        rng.normal(0, 3, n)
    )
    score = np.clip(score, 0, 100)

    return pd.DataFrame({
        "temperature": temperature,
        "humidity":    humidity,
        "methane":     methane,
        "risk_score":  score,
    })
