import os
from pathlib import Path
from pymongo.errors import DuplicateKeyError
from datetime import datetime, timezone
from controllers.middleware.auth import get_password_hash
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent.parent

load_dotenv(dotenv_path=ROOT_DIR / ".env")


def create_default_admin():
    """
    Create a default admin user in MongoDB if none exists.
    Reads credentials from environment variables:
    - ADMIN_USERNAME
    - ADMIN_EMAIL
    - ADMIN_PASSWORD
    """

    admin_username = os.getenv("ADMIN_USERNAME")
    admin_email = os.getenv("ADMIN_EMAIL")
    admin_password = os.getenv("ADMIN_PASSWORD")

    if not all([admin_username, admin_email, admin_password]):
        raise EnvironmentError(
            "Missing required environment variables: "
            "ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD"
        )

    from db.database import users_collection

    existing_user = users_collection.find_one({
        "$or": [{"username": admin_username}, {"email": admin_email}]
    })

    if existing_user:
        print("Admin user already exists. Skipping creation.")
        return

    admin_user = {
        "username": admin_username,
        "email": admin_email,
        "hashed_password": get_password_hash(admin_password),
        "role": "admin",
        "created_at": datetime.now(timezone.utc),
        "2fa_enabled": False,
        "2fa_secret": None,
    }

    try:
        result = users_collection.insert_one(admin_user)
        if result.inserted_id:
            print(
                f"Default admin created successfully: "
                f"username={admin_username}, role=admin"
            )
        else:
            print("Failed to create default admin user.")
    except DuplicateKeyError:
        print("Admin user already exists (DuplicateKeyError). Skipping creation.")
    except Exception as e:
        print(f"Error creating default admin: {e}")

