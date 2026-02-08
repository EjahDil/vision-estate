from db.database import feedback_collection, listings_collection, users_collection


def get_platform_stats() -> dict:
    return {
        "users": users_collection.count_documents({}),
        "listings": listings_collection.count_documents({}),
        "feedback": feedback_collection.count_documents({}),
    }
