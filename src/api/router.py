from fastapi import APIRouter

from api.routes import (
    admin,
    auth,
    user_view,
    listings,
    offers,
    payments,
    ai,
    appointments,
    messages,
    closings,
    transactions,
    analytics,
    feedback,
)


api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(user_view.router)
api_router.include_router(admin.router)
api_router.include_router(listings.router)
api_router.include_router(offers.router)
api_router.include_router(payments.router)
api_router.include_router(ai.router)
api_router.include_router(appointments.router)
api_router.include_router(messages.router)
api_router.include_router(closings.router)
api_router.include_router(transactions.router)
api_router.include_router(analytics.router)
api_router.include_router(feedback.router)
