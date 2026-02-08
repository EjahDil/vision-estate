from fastapi import APIRouter, Depends

from security.auth import role_required
from services import admin_service


router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/stats", dependencies=[Depends(role_required(["admin"]))])
def get_stats():
    return admin_service.get_platform_stats()
