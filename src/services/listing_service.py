from datetime import datetime, timezone
from dateutil import parser
from fastapi import HTTPException, status

from db.database import listings_collection
from services.mongo_utils import serialize_document, serialize_list, to_object_id


PUBLIC_PROJECTION = {
    "title": 1,
    "price_FCFA": 1,
    "location": 1,
    "image_url": 1,
    "listing_url": 1,
    "date_posted": 1,
}

AUTHENTICATED_PROJECTION = {
    "title": 1,
    "price_FCFA": 1,
    "location": 1,
    "area_m2": 1,
    "rooms": 1,
    "date_posted": 1,
    "image_url": 1,
    "listing_url": 1,
}


def _normalize_listing_dates(listings: list[dict]) -> list[dict]:
    for listing in listings:
        date_posted = listing.get("date_posted")
        if isinstance(date_posted, str):
            listing["date_posted"] = parser.isoparse(date_posted)
    return listings


def get_public_listings() -> list[dict]:
    listings = list(listings_collection.find({}, PUBLIC_PROJECTION))
    listings = _normalize_listing_dates(listings)
    return serialize_list(listings)


def get_listings_authenticated() -> list[dict]:
    listings = list(listings_collection.find({}, AUTHENTICATED_PROJECTION))
    listings = _normalize_listing_dates(listings)
    return serialize_list(listings)


def list_listings(filters: dict | None = None, limit: int = 50) -> list[dict]:
    listings = list(listings_collection.find(filters or {}).limit(limit))
    listings = _normalize_listing_dates(listings)
    return serialize_list(listings)


def get_listing(listing_id: str) -> dict:
    listing = listings_collection.find_one({"_id": to_object_id(listing_id)})
    if not listing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
    listing = _normalize_listing_dates([listing])[0]
    return serialize_document(listing)


def create_listing(payload: dict, owner_username: str | None = None) -> dict:
    payload = payload.copy()
    payload.setdefault("created_at", datetime.now(timezone.utc))
    payload.setdefault("updated_at", datetime.now(timezone.utc))
    if owner_username:
        payload["owner_username"] = owner_username
    result = listings_collection.insert_one(payload)
    listing = listings_collection.find_one({"_id": result.inserted_id})
    return serialize_document(listing)


def update_listing(listing_id: str, payload: dict) -> dict:
    payload = {k: v for k, v in payload.items() if v is not None}
    payload["updated_at"] = datetime.now(timezone.utc)
    result = listings_collection.update_one({"_id": to_object_id(listing_id)}, {"$set": payload})
    if result.matched_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
    listing = listings_collection.find_one({"_id": to_object_id(listing_id)})
    return serialize_document(listing)


def delete_listing(listing_id: str) -> dict:
    result = listings_collection.delete_one({"_id": to_object_id(listing_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
    return {"status": "deleted"}
