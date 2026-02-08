from fastapi import APIRouter, Depends

from schemas.schemas import PaymentCreate
from security.auth import get_current_user, role_required
from services import payment_service


router = APIRouter(prefix="/payments", tags=["Payments"])


@router.post("/checkout")
def create_payment(payload: PaymentCreate, user: dict = Depends(get_current_user)):
    return payment_service.create_payment(payload.model_dump(), user)


@router.get("/{payment_id}")
def get_payment(payment_id: str, user: dict = Depends(get_current_user)):
    return payment_service.get_payment(payment_id)


@router.post("/{payment_id}/confirm-cash")
def confirm_cash(payment_id: str, user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))):
    return payment_service.confirm_cash(payment_id)


@router.post("/webhook")
def payment_webhook(payload: dict):
    return {"status": "received"}
