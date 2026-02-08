from datetime import datetime, timezone

from fastapi import HTTPException, status

from db.database import feedback_collection
from schemas.schemas import FeedbackForm


def submit_feedback(feedback: FeedbackForm, user: dict) -> str:
    if user.get("role") != "buyer":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only users with the buyer role can submit feedback.",
        )

    feedback_data = feedback.model_dump()
    feedback_data.update(
        {
            "username": user["username"],
            "submitted_at": datetime.now(timezone.utc),
        }
    )
    result = feedback_collection.insert_one(feedback_data)
    return str(result.inserted_id)
