from datetime import datetime, timezone
import secrets

from db.database import payments_collection
from services.mongo_utils import serialize_document, to_object_id


CARD_METHODS = {"card", "credit_card", "debit_card"}


def create_payment(payload: dict, user: dict) -> dict:
    data = payload.copy()
    data.update(
        {
            "user_username": user.get("username"),
            "created_at": datetime.now(timezone.utc),
        }
    )
    method = data.get("method", "card")
    if method in CARD_METHODS:
        data["status"] = "pending"
        data["checkout_url"] = f"https://payments.example/checkout/{secrets.token_hex(8)}"
    else:
        data["status"] = "reserved"
        data["reservation_code"] = f"VE-{secrets.token_hex(3).upper()}"

    result = payments_collection.insert_one(data)
    payment = payments_collection.find_one({"_id": result.inserted_id})
    return serialize_document(payment)


def get_payment(payment_id: str) -> dict:
    payment = payments_collection.find_one({"_id": to_object_id(payment_id)})
    return serialize_document(payment)


def confirm_cash(payment_id: str) -> dict:
    payments_collection.update_one(
        {"_id": to_object_id(payment_id)}, {"$set": {"status": "paid"}}
    )
    payment = payments_collection.find_one({"_id": to_object_id(payment_id)})
    return serialize_document(payment)
