from datetime import datetime, timezone
import os
import uuid

from fastapi import HTTPException, status, UploadFile

from db.database import purchases_collection, rentals_collection


ALLOWED_DOC_TYPES = {"image/jpeg", "image/png", "application/pdf"}


def _save_identity_card(identity_card: UploadFile) -> str:
    if identity_card.content_type not in ALLOWED_DOC_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Identity card must be JPG, PNG, or PDF",
        )

    upload_dir = "uploads/identity_cards"
    os.makedirs(upload_dir, exist_ok=True)

    file_ext = identity_card.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{file_ext}"
    file_path = os.path.join(upload_dir, filename)

    with open(file_path, "wb") as f:
        f.write(identity_card.file.read())

    return file_path


def create_purchase(payload: dict, identity_card: UploadFile, user: dict) -> dict:
    file_path = _save_identity_card(identity_card)
    data = payload.copy()
    data.update(
        {
            "identity_card_path": file_path,
            "buyer_username": user.get("username"),
            "buyer_email": user.get("email"),
            "status": "pending",
            "created_at": datetime.now(timezone.utc),
        }
    )
    result = purchases_collection.insert_one(data)
    return {"message": "Purchase request submitted successfully", "purchase_id": str(result.inserted_id)}


def create_rental(payload: dict, identity_card: UploadFile, user: dict) -> dict:
    file_path = _save_identity_card(identity_card)
    data = payload.copy()
    data.update(
        {
            "identity_card_path": file_path,
            "renter_username": user.get("username"),
            "renter_email": user.get("email"),
            "status": "pending",
            "created_at": datetime.now(timezone.utc),
        }
    )
    result = rentals_collection.insert_one(data)
    return {"message": "Rental request submitted successfully", "rental_id": str(result.inserted_id)}



def get_purchase_requests(user: dict):
    
    user_id = str(user["_id"]) if "_id" in user else user.get("id")

    cursor = purchases_collection.find(
        {"user_id": user_id},
        {
            "_id": 1,
            "username": 1,
            "listing_id": 1,
            "payment_method": 1,
            "offer_price_FCFA": 1,
            "message_to_agent": 1,
            "status": 1,
            "created_at": 1,
        },
    ).sort("created_at", -1)

    return list(cursor)


def get_rental_requests(user: dict):
    user_id = str(user["_id"]) if "_id" in user else user.get("id")

    cursor = rentals_collection.find(
        {"user_id": user_id},
        {
            "_id": 1,
            "username": 1,
            "listing_id": 1,
            "payment_method": 1,
            "rental_duration_months": 1,
            "offer_price_FCFA": 1,
            "message_to_agent": 1,
            "status": 1,
            "created_at": 1,
        },
    ).sort("created_at", -1)

    return list(cursor)
