from fastapi import APIRouter, Depends, HTTPException, status
from datetime import datetime, timezone
from db.database import listings_collection, feedback_collection
from dateutil import parser
from controllers.middleware.auth import get_current_user
from schemas.schemas import FeedbackForm


router = APIRouter(prefix="/user-view", tags=["User View"])

@router.get("/public-listings")
def get_public_listings():
    projection = {
        "title": 1,
        "price_FCFA": 1,
        "location": 1,
        "image_url": 1,
        "listing_url": 1,
        "date_posted": 1,
    }

    listings_cursor = listings_collection.find({}, projection)
    listings = list(listings_cursor)

    for listing in listings:
        if listing.get("date_posted"):
            if isinstance(listing["date_posted"], str):
                listing["date_posted"] = parser.isoparse(listing["date_posted"])

    return listings



@router.get("/listings", dependencies=[Depends(get_current_user)])
def get_listings_authenticated():
    projection = {
        "title": 1,
        "price_FCFA": 1,
        "location": 1,
        "area_m2": 1,
        "rooms": 1,
        "date_posted": 1,
        "image_url": 1,
        "listing_url": 1,
    }

    listings_cursor = listings_collection.find({}, projection)
    listings = list(listings_cursor)

    for listing in listings:
        if listing.get("date_posted"):
            if isinstance(listing["date_posted"], str):
                listing["date_posted"] = parser.isoparse(listing["date_posted"])

    return listings



@router.post("/feedback", status_code=201)
def submit_feedback(
    feedback: FeedbackForm,
    user: dict = Depends(get_current_user)
):
    if user.get("role") != "buyer":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only users with the buyer role can submit feedback."
        )
    
    feedback_data = feedback.model_dump()
    feedback_data.update({
        "username": user["username"],
        "submitted_at": datetime.now(timezone.utc)
    })
    result = feedback_collection.insert_one(feedback_data)

    return {"message": "Feedback submitted successfully", "feedback_id": str(result.inserted_id)}









