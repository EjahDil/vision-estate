from fastapi import APIRouter, Depends, HTTPException, status
from bson import ObjectId
from controllers.middleware.auth import get_current_user
from db.database import users_collection



router = APIRouter(prefix="/admin", tags=["Admin View"])



@router.get("/admin/users")
def get_all_users(user: dict = Depends(get_current_user)):
    if user.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )

    projection = {
        "hashed_password": 0,
        "2fa_secret": 0
    }

    users_cursor = users_collection.find({}, projection)
    users = list(users_cursor)

    for u in users:
        u["_id"] = str(u["_id"])

    return {
        "count": len(users),
        "users": users
    }



@router.delete("/admin/users/{user_id}", status_code=status.HTTP_200_OK)
def delete_user(
    user_id: str,
    current_user: dict = Depends(get_current_user)
):
    if current_user.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )

    if not ObjectId.is_valid(user_id):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID"
        )

    result = users_collection.delete_one(
        {"_id": ObjectId(user_id)}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    return {
        "message": "User deleted successfully",
        "user_id": user_id
    }