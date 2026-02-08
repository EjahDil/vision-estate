from fastapi import APIRouter, Depends

from schemas.schemas import ClosingChecklistCreate
from security.auth import role_required
from services import closing_service


router = APIRouter(prefix="/closings", tags=["Closings"])


@router.post("")
def create_checklist(
    payload: ClosingChecklistCreate,
    user: dict = Depends(role_required(["admin", "agent", "owner", "seller"]))
):
    return closing_service.create_checklist(payload.model_dump())


@router.get("/{checklist_id}")
def get_checklist(checklist_id: str):
    return closing_service.get_checklist(checklist_id)


@router.patch("/{checklist_id}/tasks/{task_id}")
def update_task(checklist_id: str, task_id: str, payload: dict):
    status_value = payload.get("status", "pending")
    return closing_service.update_task(checklist_id, task_id, status_value)
