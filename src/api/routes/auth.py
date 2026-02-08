from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordRequestForm

from schemas.schemas import UserCreate, Token, TwoFactorVerify
from security.auth import get_current_user
from services import auth_service



router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register", response_model=dict)
def register(user_data: UserCreate):
    return auth_service.register_user(user_data)


@router.post("/login", response_model=dict)
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    return auth_service.login_user(form_data.username, form_data.password)



@router.post("/login/2fa", response_model=Token)
def verify_2fa(data: TwoFactorVerify):
    return auth_service.verify_2fa(data.username, data.totp_code)



@router.post("/enable-2fa")
def enable_2fa(user: dict = Depends(get_current_user)):
    return auth_service.enable_2fa(user)
