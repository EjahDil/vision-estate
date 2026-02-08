from datetime import datetime, timezone

from db.database import conversations_collection
from services.mongo_utils import serialize_document, serialize_list


def upsert_conversation(listing_id: str, buyer_username: str, agent_username: str) -> dict:
    conversations_collection.update_one(
        {
            "listing_id": listing_id,
            "buyer_username": buyer_username,
            "agent_username": agent_username,
        },
        {
            "$setOnInsert": {
                "created_at": datetime.now(timezone.utc),
            },
            "$set": {"updated_at": datetime.now(timezone.utc)},
        },
        upsert=True,
    )
    conversation = conversations_collection.find_one(
        {
            "listing_id": listing_id,
            "buyer_username": buyer_username,
            "agent_username": agent_username,
        }
    )
    return serialize_document(conversation)


def list_conversations(user: dict) -> list[dict]:
    username = user.get("username")
    conversations = list(
        conversations_collection.find(
            {"$or": [{"buyer_username": username}, {"agent_username": username}]}
        ).limit(100)
    )
    return serialize_list(conversations)
