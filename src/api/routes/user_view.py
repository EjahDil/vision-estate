from fastapi import APIRouter, Depends

from security.auth import get_current_user
from schemas.schemas import FeedbackForm
from services import feedback_service, listing_service


router = APIRouter(prefix="/user-view", tags=["User View"])

@router.get("/public-listings")
def get_public_listings():
    return listing_service.get_public_listings()



@router.get("/listings", dependencies=[Depends(get_current_user)])
def get_listings_authenticated():
    return listing_service.get_listings_authenticated()



@router.post("/feedback", status_code=201)
def submit_feedback(
    feedback: FeedbackForm,
    user: dict = Depends(get_current_user)
):
    feedback_id = feedback_service.submit_feedback(feedback, user)
    return {"message": "Feedback submitted successfully", "feedback_id": feedback_id}








