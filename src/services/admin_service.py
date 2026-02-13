from db.database import feedback_collection, listings_collection, users_collection
from security.auth import get_current_user
from fastapi import Depends, HTTPException, status


USER_ADMIN_PROJECTION = {
    "_id": 1,
    "username": 1,
    "email": 1,
    "role": 1,
    "created_at": 1,
    "2fa_enabled": 1,
}


def list_admin_users() -> list[dict]:
    users = list(users_collection.find({}, USER_ADMIN_PROJECTION))

    for user in users:
        user["id"] = str(user.pop("_id"))
        if user.get("created_at"):
            user["created_at"] = user["created_at"].isoformat()

    return users



def get_platform_stats() -> dict:
    return {
        "users": users_collection.count_documents({}),
        "listings": listings_collection.count_documents({}),
        "feedback": feedback_collection.count_documents({}),
    }



def admin_only(user: dict = Depends(get_current_user)):
    """Ensure the current user has the 'admin' role."""
    if user.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to access this resource.",
        )
    return user

