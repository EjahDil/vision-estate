from datetime import datetime, timezone

from db.database import messages_collection
from services.mongo_utils import serialize_document, serialize_list


def create_message(payload: dict, user: dict) -> dict:
    data = payload.copy()
    data.update(
        {
            "sender_username": user.get("username"),
            "created_at": datetime.now(timezone.utc),
        }
    )
    result = messages_collection.insert_one(data)
    message = messages_collection.find_one({"_id": result.inserted_id})
    return serialize_document(message)


def list_messages(filters: dict | None = None, limit: int = 100) -> list[dict]:
    messages = list(messages_collection.find(filters or {}).limit(limit))
    return serialize_list(messages)
