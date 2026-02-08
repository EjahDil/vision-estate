from datetime import datetime, timedelta, timezone

import pyotp
from fastapi import HTTPException, status

from db.database import users_collection
from schemas.schemas import UserCreate
from security.auth import (
    ACCESS_TOKEN_EXPIRE_MINUTES,
    create_access_token,
    get_password_hash,
    verify_password,
)
from services.two_factor_service import (
    generate_2fa_secret,
    generate_qr_code_base64,
    get_qr_code_url,
)


def _user_payload(user: dict) -> dict:
    return {
        "username": user["username"],
        "email": user.get("email", ""),
        "role": user.get("role", "buyer"),
    }


def register_user(user_data: UserCreate) -> dict:
    user_exists = users_collection.find_one(
        {"$or": [{"username": user_data.username}, {"email": user_data.email}]}
    )
    if user_exists:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username or email already taken",
        )

    new_user = {
        "username": user_data.username,
        "email": user_data.email,
        "hashed_password": get_password_hash(user_data.password),
        "role": user_data.role,
        "created_at": datetime.now(timezone.utc),
        "2fa_enabled": False,
        "2fa_secret": None,
    }

    result = users_collection.insert_one(new_user)
    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to create user")

    return {"message": f"User registered successfully with role '{user_data.role}'"}


def login_user(username: str, password: str) -> dict:
    user = users_collection.find_one({"username": username})

    if not user or not verify_password(password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )

    if user.get("2fa_enabled"):
        return {
            "2fa_required": True,
            "message": "Two-factor authentication code required",
            "username": user["username"],
        }

    access_token = create_access_token(
        data={"sub": user["username"]},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": _user_payload(user),
    }


def verify_2fa(username: str, totp_code: str) -> dict:
    user = users_collection.find_one({"username": username})

    if not user or not user.get("2fa_enabled"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="2FA not enabled or invalid username",
        )

    totp = pyotp.TOTP(user["2fa_secret"])
    if not totp.verify(totp_code):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid 2FA code",
        )

    access_token = create_access_token(
        data={"sub": user["username"]},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": _user_payload(user),
    }


def enable_2fa(user: dict) -> dict:
    secret = generate_2fa_secret()
    users_collection.update_one(
        {"username": user["username"]},
        {"$set": {"2fa_secret": secret, "2fa_enabled": True}},
    )

    qr_url = get_qr_code_url(user["username"], secret)
    qr_code_image_base64 = generate_qr_code_base64(qr_url)

    return {"qr_code_url": qr_url, "qr_code_image_base64": qr_code_image_base64}
