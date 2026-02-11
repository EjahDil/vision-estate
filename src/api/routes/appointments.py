from fastapi import APIRouter, Depends

from schemas.schemas import AppointmentCreate
from security.auth import get_current_user, role_required
from services import schedule_service


router = APIRouter(prefix="/appointments", tags=["Appointments"])


@router.post("")
def create_appointment(payload: AppointmentCreate, user: dict = Depends(get_current_user)):
    return schedule_service.create_appointment(payload.model_dump(), user)


@router.get("")
def list_appointments(user: dict = Depends(get_current_user)):
    if user.get("role") in ["admin", "agent", "owner", "seller"]:
        return schedule_service.list_appointments()
    return schedule_service.list_appointments({"buyer_username": user.get("username")})


@router.patch("/{appointment_id}")
def update_appointment(
    appointment_id: str,
    payload: dict,
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))
):
    return schedule_service.update_appointment(appointment_id, payload)
