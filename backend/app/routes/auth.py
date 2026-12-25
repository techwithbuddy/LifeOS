"""Protected authentication verification routes."""

import logging
from typing import Any, Dict, Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from supabase import Client

from app.core.auth import AuthenticatedUser, get_authenticated_db, get_current_user

logger = logging.getLogger("lifeos.routes.auth")

router = APIRouter(prefix="/api/v1", tags=["Auth"])


class MeResponse(BaseModel):
    """Response schema for the authenticated user check endpoint."""

    id: str
    email: Optional[str] = None
    role: Optional[str] = None
    profile: Optional[Dict[str, Any]] = None


@router.get(
    "/me",
    response_model=MeResponse,
    summary="Get authenticated user",
    description=(
        "Verifies the Supabase Bearer access token and returns the authenticated "
        "user's identity along with their profile record (queried under RLS)."
    ),
)
async def get_me(
    current_user: AuthenticatedUser = Depends(get_current_user),
    db: Client = Depends(get_authenticated_db),
) -> MeResponse:
    """Return the currently authenticated Supabase user and profile if present."""
    profile_data: Optional[Dict[str, Any]] = None

    try:
        result = (
            db.table("profiles")
            .select("id, full_name, avatar_url, created_at, updated_at")
            .eq("id", current_user.id)
            .maybe_single()
            .execute()
        )
        if result is not None and isinstance(result.data, dict):
            profile_data = result.data
    except Exception as exc:
        logger.exception("Failed to query profile for user %s: %s", current_user.id, exc)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve user profile.",
        ) from exc

    return MeResponse(
        id=current_user.id,
        email=current_user.email,
        role=current_user.role,
        profile=profile_data,
    )
