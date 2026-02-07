from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session, select
from datetime import timedelta, datetime, timezone
import pyotp

from fastapi.security import OAuth2PasswordRequestForm

from schemas.schemas import UserCreate, Token, TwoFactorVerify
from controllers.middleware.auth import (
    verify_password,
    get_password_hash,
    create_access_token,
    get_current_user
)
from db.database import users_collection
from fastapi import Query
from controllers.auth.two_factor import generate_2fa_secret, generate_qr_code_base64, get_qr_code_url



router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register", response_model=dict)
def register(user_data: UserCreate):
    user_exists = users_collection.find_one({"username": user_data.username})
    if user_exists:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Username already taken")

    new_user = {
        "username": user_data.username,
        "email": user_data.email,
        "hashed_password": get_password_hash(user_data.password),
        "role": user_data.role,
        "created_at": datetime.now(timezone.utc)
    }

    result = users_collection.insert_one(new_user)

    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to create user")

    return {"message": f"User registered successfully with role '{user_data.role}'"}


@router.post("/login", response_model=dict)
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user = users_collection.find_one({"username": form_data.username})

    if not user or not verify_password(form_data.password, user["hashed_password"]):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid username or password")

    # If 2FA enabled, respond with a flag that 2FA is required, but don't issue token yet
    if user.get("2fa_enabled"):
        return {
            "2fa_required": True,
            "message": "Two-factor authentication code required",
            "username": user["username"]  # include username to be used in next step
        }

    # If 2FA not enabled, issue token directly
    access_token = create_access_token(
        data={"sub": user["username"]},
        expires_delta=timedelta(minutes=30)
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "username": user["username"],
            "email": user.get("email", ""),
            "role": user["role"]
        }
    }



@router.post("/login/2fa", response_model=Token)
def verify_2fa(data: TwoFactorVerify):
    user = users_collection.find_one({"username": data.username})

    if not user or not user.get("2fa_enabled"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="2FA not enabled or invalid username")

    totp = pyotp.TOTP(user["2fa_secret"])
    if not totp.verify(data.totp_code):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid 2FA code")

    access_token = create_access_token(
        data={"sub": user["username"]},
        expires_delta=timedelta(minutes=30)
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "username": user["username"],
            "email": user.get("email", ""),
            "role": user["role"]
        }
    }



@router.post("/enable-2fa")
def enable_2fa(user: dict = Depends(get_current_user)):
    secret = generate_2fa_secret()
    users_collection.update_one({"username": user["username"]}, {"$set": {"2fa_secret": secret, "2fa_enabled": True}})

    qr_url = get_qr_code_url(user["username"], secret)
    qr_code_image_base64 = generate_qr_code_base64(qr_url)

    return {"qr_code_url": qr_url, "qr_code_image_base64": qr_code_image_base64}