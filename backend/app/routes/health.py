"""Health-check endpoint for verifying API availability."""

from datetime import datetime, timezone

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.config import Settings, get_settings

router = APIRouter(tags=["Health"])


class HealthResponse(BaseModel):
    """Schema returned by the health-check endpoint."""

    status: str
    service: str
    version: str
    environment: str
    timestamp: str


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Service health check",
    description="Returns current service status, version, environment, and UTC timestamp.",
)
async def health_check(settings: Settings = Depends(get_settings)) -> HealthResponse:
    """Report basic API liveness information."""
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.app_env,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )
