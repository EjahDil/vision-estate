from db.database import listings_collection
from services.mongo_utils import serialize_list


def recommend_listings(preferences: dict | None = None, limit: int = 3) -> dict:
    listings = list(listings_collection.find({}).limit(limit))
    return {
        "model": "visionestates-recommender-v1",
        "recommendations": serialize_list(listings),
        "notes": "Stub response. Replace with model output."
    }


def agent_insights(payload: dict | None = None) -> dict:
    return {
        "model": "visionestates-agent-insights-v1",
        "insights": [
            "Prioritize follow-up within 24 hours for higher conversion.",
            "Highlight VR engagement stats in outreach.",
            "Recommend similar listings based on buyer behavior."
        ],
        "notes": "Stub response. Replace with model output."
    }


def personalize_experience(payload: dict | None = None) -> dict:
    return {
        "model": "visionestates-personalization-v1",
        "segments": ["luxury", "oceanfront", "vr-engaged"],
        "notes": "Stub response. Replace with model output."
    }
