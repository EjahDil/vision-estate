from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi
import os

from core import config


config.load_env()

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
MONGODB_DB = os.getenv("MONGODB_DB", "visionestate_db")

client = MongoClient(MONGODB_URI, server_api=ServerApi("1"))

try:
    client.admin.command("ping")
    print("Pinged your deployment. You successfully connected to MongoDB!")
except Exception as e:
    print(f"MongoDB connection error: {e}")


db = client[MONGODB_DB]
users_collection = db["users"]
listings_collection = db["listings"]
feedback_collection = db["feedbacks"]
offers_collection = db["offers"]
counter_offers_collection = db["counter_offers"]
appointments_collection = db["appointments"]
messages_collection = db["messages"]
conversations_collection = db["conversations"]
saved_listings_collection = db["saved_listings"]
payments_collection = db["payments"]
vr_scenes_collection = db["vr_scenes"]
closing_checklists_collection = db["closing_checklists"]
documents_collection = db["documents"]
purchases_collection = db["purchases"]
rentals_collection = db["rentals"]
listing_events_collection = db["listing_events"]
