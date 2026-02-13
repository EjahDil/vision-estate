from datetime import datetime
from pathlib import Path
import sys


ROOT_DIR = Path(__file__).resolve().parents[1]
sys.path.append(str(ROOT_DIR / "src"))

from db.database import users_collection, purchases_collection

def seed_purchase(username: str):

    user = users_collection.find_one({"username": username})
    if not user:
        print(f"User '{username}' not found. Cannot create purchase.")
        return None

    purchase_id = purchases_collection.insert_one({
        "user_id": str(user["_id"]), 
        "username": user["username"], 
        "listing_id": "abc",
        "payment_method": "card",
        "offer_price_FCFA": 100000,
        "message_to_agent": "Interested in this property",
        "status": "pending",
        "created_at": datetime.utcnow()
    }).inserted_id

    print(f"Purchase record created with ID: {purchase_id}")
    return purchases_collection.find_one({"_id": purchase_id})

if __name__ == "__main__":
    seed_purchase("danielle")
