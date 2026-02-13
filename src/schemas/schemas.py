from __future__ import annotations

from datetime import datetime
from typing import Annotated, Literal, Optional

from pydantic import BaseModel, Field, field_validator, model_validator

ALLOWED_ROLES = {"admin", "buyer", "owner", "agent", "seller", "renter"}
LISTING_APPROVAL_STATES = {"pending", "approved", "rejected"}

Rating = Annotated[int, Field(ge=1, le=5)]


class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    role: str = "buyer"

    @field_validator("role")
    def validate_role(cls, v: str) -> str:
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


class ListingBase(BaseModel):
    title: str
    description: Optional[str] = None
    price_FCFA: Optional[int] = None
    price_usd: Optional[int] = None
    location: Optional[str] = None
    rooms: Optional[int] = None
    area_m2: Optional[int] = None
    image_url: Optional[str] = None
    gallery: list[str] | None = None
    listing_url: Optional[str] = None
    property_type: Optional[str] = None
    status: Optional[str] = "active"


class ListingCreate(ListingBase):
    title: str


class ListingUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    price_FCFA: Optional[int] = None
    price_usd: Optional[int] = None
    location: Optional[str] = None
    rooms: Optional[int] = None
    area_m2: Optional[int] = None
    image_url: Optional[str] = None
    gallery: list[str] | None = None
    listing_url: Optional[str] = None
    property_type: Optional[str] = None
    status: Optional[str] = None


class ListingResponse(ListingBase):
    id: str
    owner_username: Optional[str] = None
    approval_status: Optional[str] = None
    reviewed_by: Optional[str] = None
    review_notes: Optional[str] = None
    reviewed_at: Optional[datetime] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class ListingApprovalUpdate(BaseModel):
    decision: Literal["approved", "rejected"]
    review_notes: Optional[str] = None


class ListingReviewPayload(BaseModel):
    decision: Literal["approved", "rejected"]
    review_notes: str | None = None


class VRHotspot(BaseModel):
    title: str
    description: Optional[str] = None
    image_url: Optional[str] = None
    position: Optional[list[float]] = None


class VRSceneCreate(BaseModel):
    listing_id: str
    title: Optional[str] = None
    hotspots: list[VRHotspot] = []
    environment: Optional[str] = None
    lighting: Optional[str] = None


class VRSceneResponse(VRSceneCreate):
    id: str
    created_at: Optional[datetime] = None


class OfferCreate(BaseModel):
    listing_id: str
    offer_price: Optional[float] = None
    currency: Optional[str] = "USD"
    closing_date: Optional[str] = None
    contingencies: Optional[str] = None
    deposit_amount: Optional[float] = None
    deposit_method: Optional[str] = None


class OfferUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None


class OfferResponse(OfferCreate):
    id: str
    buyer_username: Optional[str] = None
    status: Optional[str] = None
    created_at: Optional[datetime] = None


class CounterOfferCreate(BaseModel):
    offer_id: str
    purchase_price: Optional[float] = None
    closing_date: Optional[str] = None
    contingency_period: Optional[str] = None
    seller_notes: Optional[str] = None


class CounterOfferResponse(CounterOfferCreate):
    id: str
    created_at: Optional[datetime] = None


class AppointmentCreate(BaseModel):
    listing_id: str
    scheduled_for: str
    notes: Optional[str] = None


class AppointmentResponse(AppointmentCreate):
    id: str
    status: Optional[str] = None
    created_at: Optional[datetime] = None


class ConversationCreate(BaseModel):
    listing_id: Optional[str] = None
    participants: list[str] = Field(default_factory=list)
    buyer_username: Optional[str] = None
    agent_username: Optional[str] = None

    @model_validator(mode="after")
    def validate_participants(self) -> "ConversationCreate":
        merged = {participant for participant in self.participants if participant}
        if self.buyer_username:
            merged.add(self.buyer_username)
        if self.agent_username:
            merged.add(self.agent_username)

        if len(merged) < 2:
            raise ValueError("Conversation requires at least two participants")

        self.participants = sorted(merged)
        return self


class ConversationResponse(ConversationCreate):
    id: str
    last_message: Optional[str] = None
    updated_at: Optional[datetime] = None


class MessageCreate(BaseModel):
    conversation_id: Optional[str] = None
    listing_id: Optional[str] = None
    recipient_username: Optional[str] = None
    message: str


class MessageResponse(MessageCreate):
    id: str
    sender_username: Optional[str] = None
    created_at: Optional[datetime] = None


class PaymentCreate(BaseModel):
    listing_id: str
    amount: float
    currency: str = "USD"
    method: str = "card"
    purpose: Optional[str] = None


class PaymentResponse(PaymentCreate):
    id: str
    status: str
    checkout_url: Optional[str] = None
    reservation_code: Optional[str] = None
    created_at: Optional[datetime] = None


class ClosingTask(BaseModel):
    id: str
    title: str
    due_date: Optional[str] = None
    status: str = "pending"


class ClosingChecklistCreate(BaseModel):
    listing_id: str
    tasks: list[ClosingTask]


class ClosingChecklistResponse(ClosingChecklistCreate):
    id: str
    created_at: Optional[datetime] = None


class AnalyticsEventCreate(BaseModel):
    listing_id: str
    event_type: str
    source: Optional[str] = None
    duration_seconds: Optional[int] = None
