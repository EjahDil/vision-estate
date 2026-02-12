from fastapi import APIRouter, Depends
from security.auth import role_required
from services import admin_service
from services.admin_service import list_admin_users
from core.security_admin import require_admin


router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/stats", dependencies=[Depends(role_required(["admin"]))])
def get_stats():
    return admin_service.get_platform_stats()

@router.get("/users", dependencies=[Depends(require_admin)])
def get_admin_users():
    return list_admin_users()
