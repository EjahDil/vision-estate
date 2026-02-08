from fastapi import APIRouter, Depends

from schemas.schemas import MessageCreate
from security.auth import get_current_user
from services import message_service


router = APIRouter(prefix="/messages", tags=["Messages"])


@router.post("")
def create_message(payload: MessageCreate, user: dict = Depends(get_current_user)):
    return message_service.create_message(payload.model_dump(), user)


@router.get("")
def list_messages(conversation_id: str | None = None, user: dict = Depends(get_current_user)):
    filters = {"conversation_id": conversation_id} if conversation_id else {"sender_username": user.get("username")}
    return message_service.list_messages(filters)
