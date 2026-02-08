from datetime import datetime, timezone
from fastapi import HTTPException, status

from db.database import closing_checklists_collection
from services.mongo_utils import serialize_document, to_object_id


def create_checklist(payload: dict) -> dict:
    data = payload.copy()
    data["created_at"] = datetime.now(timezone.utc)
    result = closing_checklists_collection.insert_one(data)
    checklist = closing_checklists_collection.find_one({"_id": result.inserted_id})
    return serialize_document(checklist)


def get_checklist(checklist_id: str) -> dict:
    checklist = closing_checklists_collection.find_one({"_id": to_object_id(checklist_id)})
    if not checklist:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Checklist not found")
    return serialize_document(checklist)


def update_task(checklist_id: str, task_id: str, status_value: str) -> dict:
    checklist = closing_checklists_collection.find_one({"_id": to_object_id(checklist_id)})
    if not checklist:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Checklist not found")

    tasks = checklist.get("tasks", [])
    updated = False
    for task in tasks:
        if task.get("id") == task_id:
            task["status"] = status_value
            task["updated_at"] = datetime.now(timezone.utc)
            updated = True
            break

    if not updated:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")

    closing_checklists_collection.update_one(
        {"_id": to_object_id(checklist_id)}, {"$set": {"tasks": tasks}}
    )
    updated_checklist = closing_checklists_collection.find_one({"_id": to_object_id(checklist_id)})
    return serialize_document(updated_checklist)
