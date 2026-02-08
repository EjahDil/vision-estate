
from fastapi import APIRouter, Depends, status, UploadFile, File, Form, HTTPException
from db.database import purchases_collection, rentals_collection
from controllers.middleware.auth import get_current_user
from datetime import datetime, timezone
from typing import Optional
import os
import uuid


router = APIRouter(prefix="/properties", tags=["Business View"])

@router.post("/properties/buy", status_code=status.HTTP_201_CREATED)
def submit_purchase_request(
    property_id: str = Form(...),
    payment_method: str = Form(...),
    offer_price_FCFA: Optional[int] = Form(None),
    message_to_agent: Optional[str] = Form(None),
    identity_card: UploadFile = File(...),
    user: dict = Depends(get_current_user),
):
    # if user.get("role") != "buyer":
    #     raise HTTPException(
    #         status_code=status.HTTP_403_FORBIDDEN,
    #         detail="Only buyers can submit purchase requests"
    #     )

    allowed_types = {"image/jpeg", "image/png", "application/pdf"}
    if identity_card.content_type not in allowed_types:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Identity card must be JPG, PNG, or PDF"
        )

    upload_dir = "uploads/identity_cards"
    os.makedirs(upload_dir, exist_ok=True)

    file_ext = identity_card.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{file_ext}"
    file_path = os.path.join(upload_dir, filename)

    with open(file_path, "wb") as f:
        f.write(identity_card.file.read())

        
    purchase_data = {
        "property_id": property_id,
        "offer_price_FCFA": offer_price_FCFA,
        "payment_method": payment_method,
        "message_to_agent": message_to_agent,
        "identity_card_path": file_path,
        "buyer_username": user["username"],
        "buyer_email": user.get("email"),
        "status": "pending",
        "created_at": datetime.now(timezone.utc)
    }

    result = purchases_collection.insert_one(purchase_data)

    return {
        "message": "Purchase request submitted successfully",
        "purchase_id": str(result.inserted_id)
    }



@router.post("/properties/rent", status_code=status.HTTP_201_CREATED)
def submit_rental_request(
    property_id: str = Form(...),
    rental_duration_months: int = Form(..., gt=0, description="Duration of rental in months"),
    payment_method: str = Form(...),
    offer_price_FCFA: Optional[int] = Form(None),
    message_to_agent: Optional[str] = Form(None, max_length=500),
    identity_card: UploadFile = File(...),
    user: dict = Depends(get_current_user),
):
    
    # if user.get("role") not in {"buyer", "renter"}:
    #     raise HTTPException(
    #         status_code=status.HTTP_403_FORBIDDEN,
    #         detail="You do not have permission to submit rental requests"
    #     )

    allowed_types = {"image/jpeg", "image/png", "application/pdf"}
    if identity_card.content_type not in allowed_types:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Identity card must be JPG, PNG, or PDF"
        )

    # Save uploaded identity card
    upload_dir = "uploads/identity_cards"
    os.makedirs(upload_dir, exist_ok=True)

    file_ext = identity_card.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{file_ext}"
    file_path = os.path.join(upload_dir, filename)

    with open(file_path, "wb") as f:
        f.write(identity_card.file.read())

    rental_data = {
        "property_id": property_id,
        "rental_duration_months": rental_duration_months,
        "offer_price_FCFA": offer_price_FCFA,
        "payment_method": payment_method,
        "message_to_agent": message_to_agent,
        "identity_card_path": file_path,
        "renter_username": user["username"],
        "renter_email": user.get("email"),
        "status": "pending",
        "created_at": datetime.now(timezone.utc)
    }

    result = rentals_collection.insert_one(rental_data)

    return {
        "message": "Rental request submitted successfully",
        "rental_id": str(result.inserted_id)
    }
