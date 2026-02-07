from pydantic import BaseModel, field_validator, Field
from typing import Annotated

ALLOWED_ROLES = {"admin", "buyer", "owner"}

Rating = Annotated[int, Field(ge=1, le=5)]

class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    role: str = "buyer"

    @field_validator("role")
    def validate_role(cls, v):
        if v not in ALLOWED_ROLES:
            raise ValueError(f"Role must be one of {ALLOWED_ROLES}")
        return v

class UserResponse(BaseModel):
    username: str
    email: str
    role: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class TwoFactorVerify(BaseModel):
    username: str
    totp_code: str


class FeedbackForm(BaseModel):
    listing_id: str
    rating: Rating
    comments: Annotated[str | None, Field(max_length=500)] = None