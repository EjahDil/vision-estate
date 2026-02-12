from datetime import datetime, timezone

from fastapi import HTTPException, status

from db.database import conversations_collection
from services.mongo_utils import serialize_document, serialize_list, to_object_id


def _normalize_participants(
    participants: list[str] | None = None,
    buyer_username: str | None = None,
    agent_username: str | None = None,
) -> list[str]:
    merged = {participant for participant in (participants or []) if participant}
    if buyer_username:
        merged.add(buyer_username)
    if agent_username:
        merged.add(agent_username)
    return sorted(merged)


def _conversation_user_filter(username: str) -> dict:
    return {
        "$or": [
            {"participants": username},
            {"buyer_username": username},
            {"agent_username": username},
        ]
    }


def _hydrate_participants(conversation: dict) -> dict:
    participants = conversation.get("participants") or _normalize_participants(
        participants=[],
        buyer_username=conversation.get("buyer_username"),
        agent_username=conversation.get("agent_username"),
    )
    if participants != conversation.get("participants"):
        conversations_collection.update_one(
            {"_id": conversation["_id"]},
            {
                "$set": {
                    "participants": participants,
                    "participant_key": "|".join(participants),
                }
            },
        )
    conversation["participants"] = participants
    return conversation


def upsert_conversation(
    listing_id: str | None = None,
    participants: list[str] | None = None,
    buyer_username: str | None = None,
    agent_username: str | None = None,
    requesting_username: str | None = None,
) -> dict:
    normalized_participants = _normalize_participants(
        participants=participants,
        buyer_username=buyer_username,
        agent_username=agent_username,
    )

    if len(normalized_participants) < 2:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Conversation requires at least two participants",
        )

    if requesting_username and requesting_username not in normalized_participants:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Operation not permitted",
        )

    conversation_filter = {
        "participant_key": "|".join(normalized_participants),
        "listing_id": listing_id,
    }

    conversations_collection.update_one(
        conversation_filter,
        {
            "$setOnInsert": {
                "created_at": datetime.now(timezone.utc),
                "participants": normalized_participants,
                "participant_key": "|".join(normalized_participants),
                "listing_id": listing_id,
            },
            "$set": {
                "updated_at": datetime.now(timezone.utc),
                "participants": normalized_participants,
            },
        },
        upsert=True,
    )

    if buyer_username:
        conversations_collection.update_one(
            conversation_filter,
            {"$set": {"buyer_username": buyer_username}},
        )
    if agent_username:
        conversations_collection.update_one(
            conversation_filter,
            {"$set": {"agent_username": agent_username}},
        )

    conversation = conversations_collection.find_one(conversation_filter)
    conversation = _hydrate_participants(conversation)
    return serialize_document(conversation)


def list_conversations(user: dict) -> list[dict]:
    username = user.get("username")
    conversations = list(
        conversations_collection.find(_conversation_user_filter(username))
        .sort("updated_at", -1)
        .limit(100)
    )
    conversations = [_hydrate_participants(conversation) for conversation in conversations]
    return serialize_list(conversations)


def get_conversation_for_user(conversation_id: str, user: dict) -> dict:
    conversation = conversations_collection.find_one({"_id": to_object_id(conversation_id)})
    if not conversation:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Conversation not found")

    conversation = _hydrate_participants(conversation)
    username = user.get("username")
    participants = conversation.get("participants") or []
    legacy_participants = {
        conversation.get("buyer_username"),
        conversation.get("agent_username"),
    }
    if username not in participants and username not in legacy_participants:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Operation not permitted")

    return serialize_document(conversation)


def get_accessible_conversation_ids(user: dict, listing_id: str | None = None, limit: int = 100) -> list[str]:
    query = _conversation_user_filter(user.get("username"))
    if listing_id is not None:
        query = {"$and": [query, {"listing_id": listing_id}]}

    conversations = list(
        conversations_collection.find(query, {"_id": 1})
        .sort("updated_at", -1)
        .limit(limit)
    )
    return [str(conversation["_id"]) for conversation in conversations]
