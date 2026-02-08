from datetime import datetime, timezone

from db.database import vr_scenes_collection
from services.mongo_utils import serialize_document


def upsert_vr_scene(listing_id: str, payload: dict) -> dict:
    payload = payload.copy()
    payload.update({"listing_id": listing_id, "updated_at": datetime.now(timezone.utc)})
    vr_scenes_collection.update_one(
        {"listing_id": listing_id},
        {"$set": payload, "$setOnInsert": {"created_at": datetime.now(timezone.utc)}},
        upsert=True,
    )
    scene = vr_scenes_collection.find_one({"listing_id": listing_id})
    return serialize_document(scene)


def get_vr_scene(listing_id: str) -> dict | None:
    scene = vr_scenes_collection.find_one({"listing_id": listing_id})
    return serialize_document(scene) if scene else None
