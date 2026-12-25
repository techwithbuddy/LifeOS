"""Reusable Supabase client helpers that preserve PostgreSQL RLS."""

from functools import lru_cache

from fastapi import HTTPException, status
from supabase import Client, ClientOptions, create_client

from app.config import Settings, get_settings


class SupabaseConfigError(RuntimeError):
    """Raised when Supabase environment variables are missing."""


def _validate_settings(settings: Settings) -> tuple[str, str]:
    if not settings.is_supabase_configured:
        raise SupabaseConfigError(
            "Supabase is not configured. Set SUPABASE_URL and SUPABASE_KEY "
            "(publishable/anon key) in backend/.env."
        )
    return settings.supabase_url.strip(), settings.supabase_key.strip()


@lru_cache
def _build_base_client(supabase_url: str, supabase_key: str) -> Client:
    return create_client(supabase_url, supabase_key)


def get_supabase_client(settings: Settings | None = None) -> Client:
    """Return a reusable base Supabase client for Auth operations.

    Uses only the publishable/anon key so RLS is never bypassed.
    """
    active_settings = settings or get_settings()
    try:
        url, key = _validate_settings(active_settings)
    except SupabaseConfigError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc

    return _build_base_client(url, key)


def create_user_supabase_client(
    access_token: str,
    settings: Settings | None = None,
) -> Client:
    """Create a Supabase client scoped to a user's access token.

    Attaching the user's JWT ensures every PostgREST query executes as that
    authenticated user so PostgreSQL Row Level Security (RLS) stays enforced.
    """
    active_settings = settings or get_settings()
    try:
        url, key = _validate_settings(active_settings)
    except SupabaseConfigError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc

    options = ClientOptions(headers={"Authorization": f"Bearer {access_token}"})
    client = create_client(url, key, options=options)
    client.postgrest.auth(access_token)
    return client
