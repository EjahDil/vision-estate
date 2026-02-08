from datetime import datetime, timezone

from db.database import saved_listings_collection
from services.mongo_utils import serialize_list


def save_listing(listing_id: str, user: dict) -> dict:
    saved_listings_collection.update_one(
        {"listing_id": listing_id, "user_username": user.get("username")},
        {
            "$setOnInsert": {
                "created_at": datetime.now(timezone.utc),
                "listing_id": listing_id,
                "user_username": user.get("username"),
            }
        },
        upsert=True,
    )
    return {"status": "saved"}


def list_saved(user: dict) -> list[dict]:
    saved = list(saved_listings_collection.find({"user_username": user.get("username")}).limit(100))
    return serialize_list(saved)
