from fastapi import APIRouter, Depends

from schemas.schemas import AnalyticsEventCreate
from security.auth import get_current_user
from services import analytics_service


router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/listings/{listing_id}")
def listing_analytics(listing_id: str):
    return analytics_service.get_listing_analytics(listing_id)


@router.post("/listings/events")
def record_event(payload: AnalyticsEventCreate, user: dict = Depends(get_current_user)):
    return analytics_service.record_event(payload.model_dump(), user)


@router.get("/agents/performance")
def agent_performance():
    return analytics_service.get_agent_performance()
