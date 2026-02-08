from fastapi import APIRouter, Depends

from security.auth import get_current_user
from services import feedback_service


router = APIRouter(prefix="/feedback", tags=["Feedback"])


@router.get("/me")
def my_feedback(user: dict = Depends(get_current_user)):
    return feedback_service.list_feedback(user)


@router.get("/listing/{listing_id}")
def listing_feedback(listing_id: str):
    return feedback_service.list_feedback_for_listing(listing_id)
