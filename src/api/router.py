from fastapi import APIRouter

from api.routes import admin, auth, user_view


api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(user_view.router)
api_router.include_router(admin.router)
