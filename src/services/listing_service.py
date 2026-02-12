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

VISIBLE_LISTING_FILTER = {
    "$or": [
        {"approval_status": "approved"},
        {"approval_status": {"$exists": False}},
    ]
}

PENDING_LISTING_FILTER = {"approval_status": "pending"}


def _normalize_listing_dates(listings: list[dict]) -> list[dict]:
    for listing in listings:
        date_posted = listing.get("date_posted")
        if isinstance(date_posted, str):
            listing["date_posted"] = parser.isoparse(date_posted)
    return listings


def _merge_filters(*filters: dict | None) -> dict:
    clean_filters = [flt for flt in filters if flt]
    if not clean_filters:
        return {}
    if len(clean_filters) == 1:
        return clean_filters[0]
    return {"$and": clean_filters}


def _scope_filter_for_user(user: dict | None) -> dict:
    if not user:
        return {}
    if user.get("role") == "admin":
        return {}
    return {"owner_username": user.get("username")}


def _enforce_visible_listing_or_404(listing: dict) -> None:
    approval_status = listing.get("approval_status")
    if approval_status in (None, "approved"):
        return
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")


def get_public_listings() -> list[dict]:
    listings = list(listings_collection.find(VISIBLE_LISTING_FILTER, PUBLIC_PROJECTION))
    listings = _normalize_listing_dates(listings)
    return serialize_list(listings)


def get_listings_authenticated() -> list[dict]:
    listings = list(listings_collection.find(VISIBLE_LISTING_FILTER, AUTHENTICATED_PROJECTION))
    listings = _normalize_listing_dates(listings)
    return serialize_list(listings)


def list_listings(filters: dict | None = None, limit: int = 50) -> list[dict]:
    query = _merge_filters(filters, VISIBLE_LISTING_FILTER)
    listings = list(listings_collection.find(query).limit(limit))
    listings = _normalize_listing_dates(listings)
    return serialize_list(listings)


def list_my_listings(user: dict, filters: dict | None = None, limit: int = 100) -> list[dict]:
    query = _merge_filters(filters, _scope_filter_for_user(user))
    listings = list(listings_collection.find(query).limit(limit))
    listings = _normalize_listing_dates(listings)
    return serialize_list(listings)


def list_pending_listings(limit: int = 100) -> list[dict]:
    listings = list(listings_collection.find(PENDING_LISTING_FILTER).limit(limit))
    listings = _normalize_listing_dates(listings)
    return serialize_list(listings)


def get_listing(listing_id: str) -> dict:
    listing = listings_collection.find_one({"_id": to_object_id(listing_id)})
    if not listing:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
    _enforce_visible_listing_or_404(listing)
    listing = _normalize_listing_dates([listing])[0]
    return serialize_document(listing)


def create_listing(payload: dict, owner_username: str | None = None, owner_role: str | None = None) -> dict:
    now = datetime.now(timezone.utc)
    payload = {k: v for k, v in payload.copy().items() if v is not None}
    payload.setdefault("created_at", now)
    payload.setdefault("updated_at", now)
    payload.setdefault("status", "active")
    payload.pop("reviewed_by", None)
    payload.pop("reviewed_at", None)
    payload.pop("review_notes", None)
    if owner_username:
        payload["owner_username"] = owner_username

    if owner_role == "admin":
        payload["approval_status"] = "approved"
        payload["reviewed_by"] = owner_username
        payload["reviewed_at"] = now
    else:
        payload["approval_status"] = "pending"

    result = listings_collection.insert_one(payload)
    listing = listings_collection.find_one({"_id": result.inserted_id})
    return serialize_document(listing)


def update_listing(listing_id: str, payload: dict, user: dict) -> dict:
    payload = {k: v for k, v in payload.items() if v is not None}
    if user.get("role") != "admin":
        payload.pop("approval_status", None)
        payload.pop("reviewed_by", None)
        payload.pop("reviewed_at", None)
        payload.pop("review_notes", None)
    payload["updated_at"] = datetime.now(timezone.utc)

    query = _merge_filters({"_id": to_object_id(listing_id)}, _scope_filter_for_user(user))
    result = listings_collection.update_one(query, {"$set": payload})
    if result.matched_count == 0:
        listing_exists = listings_collection.find_one({"_id": to_object_id(listing_id)})
        if listing_exists:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Operation not permitted")
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
    listing = listings_collection.find_one({"_id": to_object_id(listing_id)})
    return serialize_document(listing)


def review_listing(listing_id: str, decision: str, reviewer_username: str, review_notes: str | None = None) -> dict:
    now = datetime.now(timezone.utc)
    update_payload: dict = {
        "approval_status": decision,
        "reviewed_by": reviewer_username,
        "reviewed_at": now,
        "updated_at": now,
        "review_notes": review_notes,
    }
    if decision == "rejected":
        update_payload["status"] = "rejected"

    result = listings_collection.update_one(
        {"_id": to_object_id(listing_id)},
        {"$set": update_payload},
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
    listing = listings_collection.find_one({"_id": to_object_id(listing_id)})
    return serialize_document(listing)


def delete_listing(listing_id: str, user: dict) -> dict:
    query = _merge_filters({"_id": to_object_id(listing_id)}, _scope_filter_for_user(user))
    result = listings_collection.delete_one(query)
    if result.deleted_count == 0:
        listing_exists = listings_collection.find_one({"_id": to_object_id(listing_id)})
        if listing_exists:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Operation not permitted")
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found")
    return {"status": "deleted"}
