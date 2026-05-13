import httpx
from app.core.config import settings

async def send_alert(zone_name: str, score: float, zone_id: int) -> bool:
    if not settings.notification_webhook_url:
        print(f"[ALERT] {zone_name} — Risk skoru: {score:.1f}/100 (webhook tanımlı değil)")
        return False

    payload = {
        "text": f"⚠️ Yüksek yangın riski tespit edildi!\nBölge: {zone_name}\nRisk Skoru: {score:.1f}/100",
        "zone_id": zone_id,
        "score": score,
    }
    async with httpx.AsyncClient() as client:
        resp = await client.post(settings.notification_webhook_url, json=payload, timeout=5)
        return resp.status_code == 200
