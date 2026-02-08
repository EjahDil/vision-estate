from fastapi import APIRouter

from services import ai_service


router = APIRouter(prefix="/ai", tags=["AI"])


@router.post("/recommendations/listings")
def recommendations_listings(payload: dict | None = None):
    return ai_service.recommend_listings(payload)


@router.post("/recommendations/agents")
def recommendations_agents(payload: dict | None = None):
    return ai_service.agent_insights(payload)


@router.post("/personalize")
def personalize(payload: dict | None = None):
    return ai_service.personalize_experience(payload)
