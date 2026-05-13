from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/yangin_db"
    openweather_api_key: str = ""
    nasa_power_base_url: str = "https://power.larc.nasa.gov/api/temporal/daily/point"
    risk_alert_threshold: int = 70
    notification_webhook_url: str = ""

    class Config:
        env_file = ".env"

settings = Settings()
