from fastapi import APIRouter, Depends, File, Form, UploadFile, Query

from security.auth import get_current_user
from services import transaction_service
from typing import Literal
from services.admin_service import admin_only

router = APIRouter(prefix="/transactions", tags=["Transactions"])


@router.post("/buy")
def submit_purchase_request(
    listing_id: str = Form(...),
    payment_method: str = Form(...),
    offer_price_FCFA: int | None = Form(None),
    message_to_agent: str | None = Form(None),
    identity_card: UploadFile = File(...),
    user: dict = Depends(get_current_user),
):
    payload = {
        "listing_id": listing_id,
        "payment_method": payment_method,
        "offer_price_FCFA": offer_price_FCFA,
        "message_to_agent": message_to_agent,
    }
    return transaction_service.create_purchase(payload, identity_card, user)


@router.post("/rent")
def submit_rental_request(
    listing_id: str = Form(...),
    rental_duration_months: int = Form(...),
    payment_method: str = Form(...),
    offer_price_FCFA: int | None = Form(None),
    message_to_agent: str | None = Form(None),
    identity_card: UploadFile = File(...),
    user: dict = Depends(get_current_user),
):
    payload = {
        "listing_id": listing_id,
        "rental_duration_months": rental_duration_months,
        "payment_method": payment_method,
        "offer_price_FCFA": offer_price_FCFA,
        "message_to_agent": message_to_agent,
    }
    return transaction_service.create_rental(payload, identity_card, user)


@router.get("/requests")
def get_all_transaction_requests(
    user: dict = Depends(admin_only),
    type: Literal["purchase", "rental"] | None = Query(None),
    status: str | None = Query(None),
):
    """Get all transaction requests (admin only)."""
    purchases = []
    rentals = []

    if type in (None, "purchase"):
        purchases = transaction_service.get_purchase_requests(user)

    if type in (None, "rental"):
        rentals = transaction_service.get_rental_requests(user)

    results: list[dict] = []

    for p in purchases:
        if status and p.get("status") != status:
            continue

        results.append({
            "id": str(p["_id"]),
            "type": "purchase",
            "listing_id": p["listing_id"],
            "payment_method": p["payment_method"],
            "offer_price_FCFA": p.get("offer_price_FCFA"),
            "message_to_agent": p.get("message_to_agent"),
            "status": p.get("status", "pending"),
            "created_at": p.get("created_at"),
        })

    for r in rentals:
        if status and r.get("status") != status:
            continue

        results.append({
            "id": str(r["_id"]),
            "type": "rental",
            "listing_id": r["listing_id"],
            "payment_method": r["payment_method"],
            "rental_duration_months": r["rental_duration_months"],
            "offer_price_FCFA": r.get("offer_price_FCFA"),
            "message_to_agent": r.get("message_to_agent"),
            "status": r.get("status", "pending"),
            "created_at": r.get("created_at"),
        })

    results.sort(
        key=lambda x: x["created_at"] or "",
        reverse=True,
    )

    return results