from datetime import datetime, timezone
from fastapi import HTTPException, status

from db.database import offers_collection, counter_offers_collection
from services.mongo_utils import serialize_document, serialize_list, to_object_id


def create_offer(payload: dict, user: dict) -> dict:
    data = payload.copy()
    data.update(
        {
            "buyer_username": user.get("username"),
            "status": "pending",
            "created_at": datetime.now(timezone.utc),
        }
    )
    result = offers_collection.insert_one(data)
    offer = offers_collection.find_one({"_id": result.inserted_id})
    return serialize_document(offer)


def list_offers(filters: dict | None = None, limit: int = 50) -> list[dict]:
    offers = list(offers_collection.find(filters or {}).limit(limit))
    return serialize_list(offers)


def get_offer(offer_id: str) -> dict:
    offer = offers_collection.find_one({"_id": to_object_id(offer_id)})
    if not offer:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Offer not found")
    return serialize_document(offer)


def update_offer(offer_id: str, payload: dict) -> dict:
    payload = {k: v for k, v in payload.items() if v is not None}
    payload["updated_at"] = datetime.now(timezone.utc)
    result = offers_collection.update_one({"_id": to_object_id(offer_id)}, {"$set": payload})
    if result.matched_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Offer not found")
    offer = offers_collection.find_one({"_id": to_object_id(offer_id)})
    return serialize_document(offer)


def create_counter_offer(payload: dict, user: dict) -> dict:
    data = payload.copy()
    data.update(
        {
            "seller_username": user.get("username"),
            "created_at": datetime.now(timezone.utc),
        }
    )
    result = counter_offers_collection.insert_one(data)
    counter_offer = counter_offers_collection.find_one({"_id": result.inserted_id})
    return serialize_document(counter_offer)


def list_counter_offers(filters: dict | None = None, limit: int = 50) -> list[dict]:
    counters = list(
        counter_offers_collection.find(filters or {}).sort("created_at", -1).limit(limit)
    )
    return serialize_list(counters)


def get_latest_counter_offer(offer_id: str) -> dict:
    counter_offer = counter_offers_collection.find_one(
        {"offer_id": offer_id}, sort=[("created_at", -1)]
    )
    if not counter_offer:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Counter offer not found")
    return serialize_document(counter_offer)
