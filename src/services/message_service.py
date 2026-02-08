from datetime import datetime, timezone

from db.database import messages_collection, conversations_collection
from services.mongo_utils import serialize_document, serialize_list, to_object_id
from services.conversation_service import upsert_conversation

AGENT_ROLES = {"agent", "owner", "seller", "admin"}


def create_message(payload: dict, user: dict) -> dict:
    data = payload.copy()
    conversation_id = data.get("conversation_id")

    if not conversation_id and data.get("listing_id") and data.get("recipient_username"):
        sender_role = user.get("role")
        if sender_role in AGENT_ROLES:
            buyer_username = data.get("recipient_username")
            agent_username = user.get("username")
        else:
            buyer_username = user.get("username")
            agent_username = data.get("recipient_username")

        conversation = upsert_conversation(
            listing_id=data["listing_id"],
            buyer_username=buyer_username,
            agent_username=agent_username,
        )
        conversation_id = conversation["id"]
        data["conversation_id"] = conversation_id

    data.update(
        {
            "sender_username": user.get("username"),
            "created_at": datetime.now(timezone.utc),
        }
    )
    result = messages_collection.insert_one(data)
    message = messages_collection.find_one({"_id": result.inserted_id})

    if conversation_id:
        conversations_collection.update_one(
            {"_id": to_object_id(conversation_id)},
            {"$set": {"last_message": data.get("message"), "updated_at": datetime.now(timezone.utc)}},
        )

    return serialize_document(message)


def list_messages(filters: dict | None = None, limit: int = 100) -> list[dict]:
    messages = list(messages_collection.find(filters or {}).limit(limit))
    return serialize_list(messages)
