from fastapi import APIRouter, Depends, Query

from schemas.schemas import OfferCreate, OfferUpdate, CounterOfferCreate
from security.auth import get_current_user, role_required
from services import offer_service


router = APIRouter(prefix="/offers", tags=["Offers"])


@router.post("")
def create_offer(payload: OfferCreate, user: dict = Depends(get_current_user)):
    return offer_service.create_offer(payload.model_dump(), user)


@router.get("")
def list_offers(
    mine: bool = Query(True),
    user: dict = Depends(get_current_user)
):
    filters = {"buyer_username": user.get("username")} if mine else {}
    return offer_service.list_offers(filters)


@router.get("/{offer_id}")
def get_offer(offer_id: str, user: dict = Depends(get_current_user)):
    return offer_service.get_offer(offer_id)


@router.patch("/{offer_id}")
def update_offer(
    offer_id: str,
    payload: OfferUpdate,
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))
):
    return offer_service.update_offer(offer_id, payload.model_dump())


@router.post("/{offer_id}/counter")
def create_counter_offer(
    offer_id: str,
    payload: CounterOfferCreate,
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))
):
    data = payload.model_dump()
    data["offer_id"] = offer_id
    return offer_service.create_counter_offer(data, user)


@router.get("/{offer_id}/counter")
def get_counter_offer(offer_id: str, user: dict = Depends(get_current_user)):
    return offer_service.get_latest_counter_offer(offer_id)


@router.get("/{offer_id}/counters")
def list_counter_offers(offer_id: str, user: dict = Depends(get_current_user)):
    return offer_service.list_counter_offers({"offer_id": offer_id})
