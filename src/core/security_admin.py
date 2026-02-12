from fastapi import Depends, HTTPException, status
from security.auth import get_current_user

def require_admin(current_user: dict = Depends(get_current_user)) -> dict:
    
    if not current_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )

    if current_user.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin privileges required",
        )

    return current_user