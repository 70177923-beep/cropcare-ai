from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    """Application settings loaded from environment variables and backend/.env."""

    app_name: str = "CropCare AI API"
    app_version: str = "0.1.0"
    app_env: str = "development"
    api_v1_prefix: str = "/api/v1"
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    # Supabase public project config (backend enforces RLS using the verified user JWT)
    supabase_url: str = ""
    supabase_anon_key: str = ""
    supabase_storage_bucket: str = "crop-scans"
    signed_url_expires_seconds: int = 3600

    # Google Gemini API (server-side only)
    gemini_api_key: str = ""
    gemini_model: str = "gemini-2.5-flash"

    # Upload limits (matches 10 MB private crop-scans bucket)
    max_upload_bytes: int = 10 * 1024 * 1024

    model_config = SettingsConfigDict(
        env_file=str(BACKEND_DIR / ".env"),
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    @property
    def cors_origins_list(self) -> list[str]:
        """Return normalized CORS origin list from comma-separated settings."""
        return [
            origin.strip().rstrip("/")
            for origin in self.cors_origins.split(",")
            if origin.strip().rstrip("/")
        ]

    @property
    def is_supabase_configured(self) -> bool:
        """Return True when Supabase URL and anon/publishable key are configured."""
        return bool(
            self.supabase_url.strip()
            and "your-project-id" not in self.supabase_url
            and self.supabase_anon_key.strip()
            and self.supabase_anon_key.strip() != "your-supabase-anon-key"
        )

    @property
    def is_gemini_configured(self) -> bool:
        """Return True when a non-placeholder Gemini API key is configured."""
        key = self.gemini_api_key.strip()
        return bool(key and key != "your-google-gemini-api-key")


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings instance."""
    return Settings()
