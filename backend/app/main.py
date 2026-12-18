import logging

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.v1.router import api_router
from app.core.config import get_settings
from app.schemas.health import HealthResponse

logger = logging.getLogger(__name__)


def create_app() -> FastAPI:
    """Create and configure the FastAPI application."""
    settings = get_settings()

    application = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @application.exception_handler(Exception)
    async def unhandled_exception_handler(
        request: Request, exc: Exception
    ) -> JSONResponse:
        """Return JSON for unhandled errors inside CORSMiddleware so browsers see HTTP 500 instead of CORS failures."""
        logger.exception("Unhandled error on %s %s", request.method, request.url.path)
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={"detail": "Internal server error while processing the request."},
        )

    @application.get("/", tags=["Health"])
    async def root() -> dict[str, str]:
        """Provide basic service metadata for root URL checks."""
        return {
            "status": "ok",
            "service": settings.app_name,
            "version": settings.app_version,
            "health": "/health",
        }

    @application.get("/health", response_model=HealthResponse, tags=["Health"])
    async def health_check() -> HealthResponse:
        """Verify that the backend service is running."""
        return HealthResponse(
            status="ok",
            service=settings.app_name,
            environment=settings.app_env,
            version=settings.app_version,
        )

    application.include_router(api_router, prefix=settings.api_v1_prefix)
    return application


app = create_app()
