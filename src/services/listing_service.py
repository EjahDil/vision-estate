from dateutil import parser

from db.database import listings_collection


PUBLIC_PROJECTION = {
    "_id": 0,
    "title": 1,
    "price_FCFA": 1,
    "location": 1,
    "image_url": 1,
    "listing_url": 1,
    "date_posted": 1,
}

AUTHENTICATED_PROJECTION = {
    "_id": 0,
    "title": 1,
    "price_FCFA": 1,
    "location": 1,
    "area_m2": 1,
    "rooms": 1,
    "date_posted": 1,
    "image_url": 1,
    "listing_url": 1,
}


def _normalize_listing_dates(listings: list[dict]) -> list[dict]:
    for listing in listings:
        date_posted = listing.get("date_posted")
        if isinstance(date_posted, str):
            listing["date_posted"] = parser.isoparse(date_posted)
    return listings


def get_public_listings() -> list[dict]:
    listings = list(listings_collection.find({}, PUBLIC_PROJECTION))
    return _normalize_listing_dates(listings)


def get_listings_authenticated() -> list[dict]:
    listings = list(listings_collection.find({}, AUTHENTICATED_PROJECTION))
    return _normalize_listing_dates(listings)
