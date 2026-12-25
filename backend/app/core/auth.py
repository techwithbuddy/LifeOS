"""FastAPI authentication dependencies backed by Supabase Auth."""

import logging
from typing import Optional

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel
from supabase import Client
from supabase_auth.errors import AuthApiError, AuthError

from app.config import Settings, get_settings
from app.core.supabase import create_user_supabase_client, get_supabase_client

logger = logging.getLogger("lifeos.auth")

bearer_scheme = HTTPBearer(auto_error=False)


class AuthenticatedUser(BaseModel):
    """Represents a verified Supabase Auth user for the current request."""

    id: str
    email: Optional[str] = None
    role: Optional[str] = None
    access_token: str


async def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(bearer_scheme),
    settings: Settings = Depends(get_settings),
) -> AuthenticatedUser:
    """Extract and verify a Supabase Bearer access token.

    Rejects missing, malformed, invalid, or expired tokens with HTTP 401.
    """
    if (
        credentials is None
        or credentials.scheme.lower() != "bearer"
        or not credentials.credentials.strip()
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid Authorization Bearer token.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = credentials.credentials.strip()
    client = get_supabase_client(settings)

    try:
        response = client.auth.get_user(jwt=token)
    except AuthApiError as exc:
        logger.warning("Supabase token verification failed: %s", exc.message)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired access token.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc
    except AuthError as exc:
        logger.warning("Supabase auth error: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not verify authentication token.",
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc
    except Exception as exc:
        logger.exception("Unexpected error communicating with Supabase Auth: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication service is temporarily unavailable.",
        ) from exc

    user = getattr(response, "user", None)
    if user is None or not getattr(user, "id", None):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired access token.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return AuthenticatedUser(
        id=str(user.id),
        email=getattr(user, "email", None),
        role=getattr(user, "role", None),
        access_token=token,
    )


async def get_authenticated_db(
    current_user: AuthenticatedUser = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
) -> Client:
    """Return a Supabase client authenticated as the current user for RLS queries."""
    return create_user_supabase_client(current_user.access_token, settings)
