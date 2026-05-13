from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.models.zone import WasteZone
from app.schemas.risk import AlertRequest
from app.services.notification_service import send_alert
from app.core.config import settings

router = APIRouter()

@router.post("/notify")
async def notify(req: AlertRequest, db: AsyncSession = Depends(get_db)):
    if req.score < settings.risk_alert_threshold:
        raise HTTPException(status_code=400, detail="Risk skoru eşiğin altında")

    zone = await db.get(WasteZone, req.zone_id)
    if not zone:
        raise HTTPException(status_code=404, detail="Bölge bulunamadı")

    sent = await send_alert(zone.name, req.score, req.zone_id)
    return {"sent": sent, "zone": zone.name, "score": req.score}
