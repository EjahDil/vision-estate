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
        "title": "À LOUER – MAGASIN ESPACE COMMERCIAL OPEN SPACE",
        "price_FCFA": 375000,
        "location": "Point-e, Dakar",
        "area_m2": None,
        "rooms": None,
        "contact_numbers": ["773950552"],
        "date_posted": "2025-12-23T21:54:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/6dff3a2b93e68be1ffe6b2f242311e70/-/horizon-files-prod/ed/picture/qng9z85z/d82d2245ee7df5f9e973cdfa095b603184874620.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/a-louer-magasin-espace-commercial-open-space-6448827",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Ref_5077_GL Grand Terrain à Vendre à Cap Skirring",
        "price_FCFA": 528000000,
        "location": "Cap Skirring, Ziguinchor",
        "area_m2": 16000,
        "rooms": None,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:26:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/a4e064b6e58b651d98f3f614cb559b00/-/horizon-files-prod/ed/picture/q44nwdp9/37cc08a7bd00175b20ca82b35204bb3bd3df97b6.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-5077-gl-grand-terrain-a-vendre-a-cap-skirring-6240909",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Ref_7217_GL Hangar à louer à Diamniadio",
        "price_FCFA": 1600000,
        "location": "Diamniadio, Dakar",
        "area_m2": 800,
        "rooms": None,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:23:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/16b13634b4acf148055e26de08ae6fa0/-/horizon-files-prod/ed/picture/qng99g0x/079998a9f9e793fb2653d5d6696dde817349b066.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-7217-gl-hangar-a-louer-a-diamniadio-6378793",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Ref_2088_GL Appartement de 225 m² à louer au point E",
        "price_FCFA": 1500000,
        "location": "Point-e, Dakar",
        "area_m2": 225,
        "rooms": None,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:22:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/43f5dca0e60da535dd2cb4ceec39d6ff/-/horizon-files-prod/ed/picture/qq42jqjp/e4bf2c7a0b76dfc91507eec6acbc00e8230e6abc.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-2088-gl-appartement-de-225-m2-a-louer-au-point-e-6293407",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Ref_9042_GL : Appartements F5 à vendre",
        "price_FCFA": 748000000,
        "location": "Plateau, Dakar",
        "area_m2": 340,
        "rooms": 4,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:21:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/8b1bd46c794c69cc7ab930646a920977/-/horizon-files-prod/ed/picture/qxjp4rv8/f7b600c070dc3e4c460eb7acb63a5d9424a2d1c3.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-9042-gl-appartements-f5-a-vendre-6323355",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Ref_3310_GL – Appartement de standing à louer – Almadies",
        "price_FCFA": 2500000,
        "location": "Almadies, Dakar",
        "area_m2": None,
        "rooms": 3,
        "contact_numbers": ["781385959", "776313024"],
        "date_posted": "2025-12-22T16:20:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/938a693c9c1f2828dd2ce82e574bb5b5/-/horizon-files-prod/ed/picture/qxj8g5q4/bbd057b03256556894dc182e428be7a1c0795b6f.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/ref-3310-gl-appartement-de-standing-a-louer-almadies-6398699",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "1200 m2",
        "price_FCFA": 30000000,
        "location": "Somone, Thiès",
        "area_m2": 1200,
        "rooms": None,
        "contact_numbers": [],
        "date_posted": "2025-12-23T09:26:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/d5aba023bbb23cf4855cd125891740ca/-/horizon-files-prod/ed/picture/q0gkm07d/05212be4184be11db6623446d5ffcb07ac704430.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/1200-m2-6554425",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Appartement Meublé",
        "price_FCFA": 35000,
        "location": "Kounoune, Dakar",
        "area_m2": 150,
        "rooms": 2,
        "contact_numbers": ["787119090"],
        "date_posted": "2025-12-23T09:00:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/a63198e29acddbf63f4d8d02519d1ef7/-/horizon-files-prod/ed/picture/q0gkmzq8/fe83163f54569fb4d3710c7a3cc3a80d0f7a4eae.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/appartement-meuble-6554291",
        "approval_status": random.choice(APPROVAL_STATUSES),
        "property_type": random.choice(PROPERTY_TYPES)
    },
    {
        "title": "Villa à louer à Ngor Almadies",
        "price_FCFA": 1600000,
        "location": "Almadies, Dakar",
        "area_m2": 300,
        "rooms": 3,
        "contact_numbers": ["775597743"],
        "date_posted": "2025-12-23T06:59:00Z",
        "image_url": "https://i.roamcdn.net/hz/ed/listing-thumb-224w/dd6454160a9624ac843250c9398b05f6/-/horizon-files-prod/ed/picture/q0gk9jek/889692fe8528b9f5c992306ef43f6bb7091b0468.jpg",
        "listing_url": "https://www.expat-dakar.com/annonce/villa-a-louer-a-ngor-almadies-6418747",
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
