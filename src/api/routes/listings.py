from fastapi import APIRouter, Depends, File, Query, UploadFile

from schemas.schemas import ListingApprovalUpdate, ListingCreate, ListingUpdate, ListingReviewPayload
from security.auth import get_current_user, role_required
from services import listing_service, saved_service, vr_service
from typing import Optional


router = APIRouter(prefix="/listings", tags=["Listings"])


@router.get("")
def list_listings(
    limit: int = Query(50, ge=1, le=200),
    location: str | None = None,
    min_price: int | None = None,
    max_price: int | None = None,
    rooms: int | None = None,
    status: str | None = None,
    property_type: Optional[str] = None,
):
    filters: dict = {}
    if location:
        filters["location"] = {"$regex": location, "$options": "i"}
    if min_price is not None or max_price is not None:
        price_filter: dict = {}
        if min_price is not None:
            price_filter["$gte"] = min_price
        if max_price is not None:
            price_filter["$lte"] = max_price
        filters["price_FCFA"] = price_filter
    if rooms is not None:
        filters["rooms"] = {"$gte": rooms}
    if status:
        filters["status"] = status
    if property_type:
        filters["property_type"] = property_type
    return listing_service.list_listings(filters=filters, limit=limit)


@router.get("/mine")
def list_my_listings(
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"])),
    limit: int = Query(100, ge=1, le=200),
    location: str | None = None,
    status: str | None = None,
):
    filters: dict = {}
    if location:
        filters["location"] = {"$regex": location, "$options": "i"}
    if status:
        filters["status"] = status
    return listing_service.list_my_listings(user=user, filters=filters, limit=limit)


@router.get("/admin/pending")
def list_pending_listings(
    limit: int = Query(100, ge=1, le=200),
    user: dict = Depends(role_required(["admin"])),
):
    return listing_service.list_pending_listings(limit=limit)


@router.patch("/admin/{listing_id}/approval")
def review_listing(
    listing_id: str,
    payload: ListingReviewPayload,
    user: dict = Depends(role_required(["admin"])),
):
    return listing_service.review_listing_service(
        listing_id=listing_id,
        decision=payload.decision,
        reviewer_username=user.get("username"),
        review_notes=payload.review_notes,
    )


@router.post("/images/upload")
def upload_listing_image(
    image: UploadFile = File(...),
    _user: dict = Depends(role_required(["admin", "agent", "owner", "seller"])),
):
    return listing_service.save_listing_image(image)


@router.post("")
def create_listing(
    listing: ListingCreate,
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))
):
    return listing_service.create_listing(
        payload=listing.model_dump(),
        owner_username=user.get("username"),
        owner_role=user.get("role"),
    )


@router.patch("/{listing_id}")
def update_listing(
    listing_id: str,
    payload: ListingUpdate,
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))
):
    return listing_service.update_listing(listing_id, payload.model_dump(), user)


@router.delete("/{listing_id}")
def delete_listing(
    listing_id: str,
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))
):
    return listing_service.delete_listing(listing_id, user)


@router.post("/{listing_id}/save")
def save_listing(
    listing_id: str,
    user: dict = Depends(get_current_user)
):
    return saved_service.save_listing(listing_id, user)


@router.get("/saved/me")
def list_saved(user: dict = Depends(get_current_user)):
    return saved_service.list_saved(user)


@router.get("/{listing_id}")
def get_listing(listing_id: str):
    return listing_service.get_listing(listing_id)


@router.get("/{listing_id}/vr")
def get_vr_scene(listing_id: str):
    return vr_service.get_vr_scene(listing_id)


@router.post("/{listing_id}/vr")
def upsert_vr_scene(
    listing_id: str,
    payload: dict,
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))
):
    return vr_service.upsert_vr_scene(listing_id, payload)
