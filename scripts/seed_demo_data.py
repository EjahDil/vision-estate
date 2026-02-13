from datetime import datetime, timezone
from pathlib import Path
import sys

from dateutil import parser

ROOT_DIR = Path(__file__).resolve().parents[1]
sys.path.append(str(ROOT_DIR / "src"))

from db.database import feedback_collection, listings_collection, users_collection  # noqa: E402
import random


PROPERTY_TYPES = ["Apartment", "Villa", "Condo", "Luxury"]
APPROVAL_STATUSES = ["approved", "pending", "rejected"]

LISTINGS_DATA = [
    {
        "title": "Ref_6201_GL. Villa à vendre  à Pikine Technopole",
        "price_FCFA": 95000,
        "location": "Thies, Mbour",
        "area_m2": 150,
        "rooms": 7,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:17:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/33292547e280bbfe039d0bf94a424baf/-/horizon-files-prod/ed/picture/qpdggqgq/7f4bd5c8010248221cf49775d9b691fdd0f6e11c.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-6201-gl-villa-a-vendre-a-pikine-technopole-6384082",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Ref_3309_GL – Appartement meublé à louer à Mermoz",
        "price_FCFA": 65000,
        "location": " Mbour",
        "area_m2": None,
        "rooms": 2,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:16:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/8d215098a10274880fd202ff977149fc/-/horizon-files-prod/ed/picture/qng97vqv/b5daf4b53946fabd38da03c41ec8eba0ca37a847.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-3309-gl-appartement-meuble-a-louer-a-mermoz-6396427",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Ref_3393_GL Appartement meublé à louer à Mermoz sotrac",
        "price_FCFA": 75000,
        "location": " Mbour",
        "area_m2": None,
        "rooms": 3,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:14:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/06274074bc1b694caecfb5e4e64a8fbe/-/horizon-files-prod/ed/picture/q78jr7nj/418a3020e72116a35475405a825ad7756291fae0.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-3393-gl-appartement-meuble-a-louer-a-mermoz-sotrac-6454123",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Ref_3392_GL  Studio meublé à louer à Mermoz Sotrac",
        "price_FCFA": 50000,
        "location": " Mbour",
        "area_m2": None,
        "rooms": 1,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:13:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/30fe157576db273adbce3e4b772807a1/-/horizon-files-prod/ed/picture/qj467jn8/6668e8df5eb43dc2b6755afc34be84a917b6f849.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-3392-gl-studio-meuble-a-louer-a-mermoz-sotrac-6454115",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Duplexes grands standing a louer aux Mamelles",
        "price_FCFA": 85000,
        "location": " Mbour",
        "area_m2": None,
        "rooms": None,
        "contact_numbers": ["777278223", "785933737", "783720808"],
        "date_posted": "2025-12-22T16:08:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/285539dd10bc2b493b7af94fad58b6be/-/horizon-files-prod/ed/picture/q44n06xz/191fb29bd29c3d55aa8bb2723ba95453aedfc746.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/duplexes-grands-standing-a-louer-aux-mamelles-6158875",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Appartement Epuré",
        "price_FCFA": 60000,
        "location": " Mbour",
        "area_m2": None,
        "rooms": None,
        "contact_numbers": ["788688422"],
        "date_posted": "2025-12-22T15:34:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/8083e0183cb6c58a7639d136269e7ccd/-/horizon-files-prod/ed/picture/qq4zpv8p/867cb6f5604433fd4f25cf65eb43f209cb52c996.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/appartement-epure-6554129",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Appartement meublé F5",
        "price_FCFA": 75000,
        "location": " Mbour",
        "area_m2": 210,
        "rooms": 4,
        "contact_numbers": ["776374169", "781747999"],
        "date_posted": "2025-12-22T15:34:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/14d125b1f82dcd913859911d3d84b667/-/horizon-files-prod/ed/picture/qenrg77d/9148f2d44dade2ce526a45e4fa7dd295ccd0f125.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/appartement-meuble-f5-6554086",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Magnifique appartement au MAMEL",
        "price_FCFA": 70000,
        "location": " Mbour",
        "area_m2": None,
        "rooms": 3,
        "contact_numbers": ["781144342"],
        "date_posted": "2025-12-22T15:21:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/83b96233b5a74f27f111dd1207fb8133/-/horizon-files-prod/ed/picture/qde95eg4/bc1e26f4236e8f486564f7b90ddefa6d67129c57.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/magnifique-appartement-au-mamel-6538718",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Appartement meuble Studio ouest foire",
        "price_FCFA": 45000,
        "location": " Mbour",
        "area_m2": 50,
        "rooms": 1,
        "contact_numbers": ["776164045"],
        "date_posted": "2025-12-22T21:30:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/c8b068d7964864731a24c8df834a1295/-/horizon-files-prod/ed/picture/q2jkee4j/d0d7db80a49bc4eb8cbfcaf788c41854d4ec5fa8.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/appartement-meuble-studio-ouest-foire-6536861",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Appartement à louer (250m2) aux Almadies (école américaine)",
        "price_FCFA": 90000,
        "location": " Mbour",
        "area_m2": 250,
        "rooms": 3,
        "contact_numbers": ["776686666", "776903030", "774633788"],
        "date_posted": "2025-12-22T18:59:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/ac591d2e9175d1968812e570cd923658/-/horizon-files-prod/ed/picture/q56pnzje/a254a2a8f6d24eeaa7277b20a98fff45be5a7f0a.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/appartement-a-louer-250m2-aux-almadies-ecole-americaine-6488919",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
]


FEEDBACK_SAMPLE = {
    "listing_id": "Ref_2088_GL",
    "rating": 4,
    "comments": "Nice apartment, but parking is limited.",
    "username": "buyer_001",
    "submitted_at": datetime.now(timezone.utc),
}


def seed_users() -> None:
    if users_collection.count_documents({}) > 0:
        return

    users_collection.insert_one(
        {
            "username": "agent_007",
            "email": "agent007@example.com",
            "hashed_password": "...",
            "role": "agent",
            "created_at": datetime.now(timezone.utc),
            "2fa_enabled": False,
            "2fa_secret": None,
        }
    )


def seed_listings() -> None:
    if listings_collection.count_documents({}) > 0:
        return

    listings = []
    for listing in LISTINGS_DATA:
        if listing.get("date_posted"):
            listing["date_posted"] = parser.isoparse(listing["date_posted"])
        listings.append(listing)

    listings_collection.insert_many(listings)


def seed_feedback() -> None:
    if feedback_collection.count_documents({}) > 0:
        return

    feedback_collection.insert_one(FEEDBACK_SAMPLE)


def main() -> None:
    seed_users()
    seed_listings()
    seed_feedback()
    print("Demo data seeded.")


if __name__ == "__main__":
    main()
