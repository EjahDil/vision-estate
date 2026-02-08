from datetime import datetime, timezone
from fastapi import HTTPException, status

from db.database import appointments_collection
from services.mongo_utils import serialize_document, serialize_list, to_object_id


def create_appointment(payload: dict, user: dict) -> dict:
    data = payload.copy()
    data.update(
        {
            "buyer_username": user.get("username"),
            "status": "scheduled",
            "created_at": datetime.now(timezone.utc),
        }
    )
    result = appointments_collection.insert_one(data)
    appointment = appointments_collection.find_one({"_id": result.inserted_id})
    return serialize_document(appointment)


def list_appointments(filters: dict | None = None, limit: int = 50) -> list[dict]:
    appointments = list(appointments_collection.find(filters or {}).limit(limit))
    return serialize_list(appointments)


def update_appointment(appointment_id: str, payload: dict) -> dict:
    payload = {k: v for k, v in payload.items() if v is not None}
    payload["updated_at"] = datetime.now(timezone.utc)
    result = appointments_collection.update_one(
        {"_id": to_object_id(appointment_id)}, {"$set": payload}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Appointment not found")
    appointment = appointments_collection.find_one({"_id": to_object_id(appointment_id)})
    return serialize_document(appointment)
