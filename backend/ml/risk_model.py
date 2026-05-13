import numpy as np

class RiskModel:
    """
    XGBoost tabanlı risk skoru modeli.
    Eğitim verisi hazır olduğunda ml/feature_engineer.py ile beslenecek.
    """

    def __init__(self):
        self.model = None
        self.is_trained = False

    def train(self, X, y):
        from xgboost import XGBRegressor
        self.model = XGBRegressor(n_estimators=100, max_depth=4, learning_rate=0.1)
        self.model.fit(X, y)
        self.is_trained = True

    def predict(self, temperature: float, humidity: float, methane: float) -> float:
        if not self.is_trained:
            raise RuntimeError("Model henüz eğitilmedi")
        features = np.array([[temperature, humidity, methane]])
        result = self.model.predict(features)[0]
        return float(np.clip(result, 0, 100))
