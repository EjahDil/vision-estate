from fastapi import APIRouter, Depends

from schemas.schemas import MessageCreate, ConversationCreate
from security.auth import get_current_user
from services import message_service, conversation_service


router = APIRouter(prefix="/messages", tags=["Messages"])


@router.post("")
def create_message(payload: MessageCreate, user: dict = Depends(get_current_user)):
    return message_service.create_message(payload.model_dump(), user)


@router.get("")
def list_messages(
    conversation_id: str | None = None,
    listing_id: str | None = None,
    user: dict = Depends(get_current_user),
):
    return message_service.list_messages(
        user=user,
        conversation_id=conversation_id,
        listing_id=listing_id,
    )


@router.post("/conversations")
def create_conversation(payload: ConversationCreate, user: dict = Depends(get_current_user)):
    return conversation_service.upsert_conversation(
        listing_id=payload.listing_id,
        participants=payload.participants,
        buyer_username=payload.buyer_username,
        agent_username=payload.agent_username,
        requesting_username=user.get("username"),
    )


@router.get("/conversations")
def list_conversations(user: dict = Depends(get_current_user)):
    return conversation_service.list_conversations(user)
