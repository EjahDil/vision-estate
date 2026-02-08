from bson import ObjectId
from fastapi import HTTPException, status


def to_object_id(value: str) -> ObjectId:
    try:
        return ObjectId(value)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid object id",
        ) from exc


def serialize_document(doc: dict | None) -> dict | None:
    if not doc:
        return None
    data = {**doc}
    data["id"] = str(data.pop("_id"))
    return data


def serialize_list(docs: list[dict]) -> list[dict]:
    return [serialize_document(doc) for doc in docs]
