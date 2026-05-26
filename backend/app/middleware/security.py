from fastapi import HTTPException, Request, status
from starlette.middleware.base import BaseHTTPMiddleware

from app.config import get_settings


class APIKeyMiddleware(BaseHTTPMiddleware):
    """Require X-API-Key header when API_KEY is configured."""

    PROTECTED_PATHS = ("/api/v1/bookings", "/api/v1/contact")

    async def dispatch(self, request: Request, call_next):
        settings = get_settings()

        if not settings.api_key:
            return await call_next(request)

        if request.method == "POST" and any(
            request.url.path.startswith(path) for path in self.PROTECTED_PATHS
        ):
            api_key = request.headers.get("X-API-Key")
            if api_key != settings.api_key:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid or missing API key",
                )

        return await call_next(request)
