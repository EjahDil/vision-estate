from fastapi import APIRouter, Depends, File, Form, UploadFile

from security.auth import get_current_user
from services import transaction_service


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
