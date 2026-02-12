from datetime import datetime, timezone

from fastapi import HTTPException, status

from db.database import conversations_collection, messages_collection
from services.conversation_service import (
    get_accessible_conversation_ids,
    get_conversation_for_user,
    upsert_conversation,
)
from services.mongo_utils import serialize_document, serialize_list, to_object_id


def create_message(payload: dict, user: dict) -> dict:
    data = payload.copy()
    conversation_id = data.get("conversation_id")
    sender_username = user.get("username")

    if conversation_id:
        conversation = get_conversation_for_user(conversation_id, user)
    else:
        recipient_username = data.get("recipient_username")
        if not recipient_username:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="recipient_username is required when conversation_id is omitted",
            )
        conversation = upsert_conversation(
            listing_id=data.get("listing_id"),
            participants=[sender_username, recipient_username],
            requesting_username=sender_username,
        )
        conversation_id = conversation["id"]
        data["conversation_id"] = conversation_id
        if data.get("listing_id") is None and conversation.get("listing_id") is not None:
            data["listing_id"] = conversation.get("listing_id")

    if not conversation_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Unable to resolve conversation")

    data.update(
        {
            "sender_username": sender_username,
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


def list_messages(
    user: dict,
    conversation_id: str | None = None,
    listing_id: str | None = None,
    limit: int = 100,
) -> list[dict]:
    if conversation_id:
        conversation = get_conversation_for_user(conversation_id, user)
        query = {"conversation_id": conversation["id"]}
    else:
        conversation_ids = get_accessible_conversation_ids(user=user, listing_id=listing_id, limit=limit)
        if not conversation_ids:
            return []
        query = {"conversation_id": {"$in": conversation_ids}}

    messages = list(messages_collection.find(query).sort("created_at", 1).limit(limit))
    return serialize_list(messages)
