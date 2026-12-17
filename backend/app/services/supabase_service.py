import logging
from datetime import datetime, timezone
from typing import NoReturn
from uuid import uuid4

from fastapi import HTTPException, status
from postgrest.exceptions import APIError as PostgrestAPIError
from starlette.concurrency import run_in_threadpool
from storage3.exceptions import StorageApiError
from supabase import Client, ClientOptions, create_client

from app.core.config import Settings
from app.core.security import AuthenticatedUser
from app.schemas.scan import (
    DiagnosisResult,
    ScanListResponse,
    ScanRecordResponse,
    SupportedLanguage,
)

logger = logging.getLogger(__name__)


def _raise_supabase_http_error(
    exc: Exception,
    operation: str,
    fallback_detail: str,
) -> NoReturn:
    """Translate PostgREST/Storage errors into clear, non-secret HTTP errors."""
    if isinstance(exc, PostgrestAPIError):
        logger.error(
            "Supabase database error while %s (code=%s): %s",
            operation,
            exc.code,
            exc.message,
        )
        if exc.code == "42501":
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=(
                    f"Supabase permission error ({exc.message or 'permission denied'}). "
                    "Run supabase/migrations/002_authenticated_table_grants.sql in Supabase SQL Editor "
                    "to grant authenticated role privileges while keeping RLS enabled."
                ),
            ) from exc
        if exc.code == "PGRST205":
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=(
                    "Required Supabase tables were not found. Run supabase/migrations/001_initial_schema.sql "
                    "in Supabase SQL Editor."
                ),
            ) from exc
    elif isinstance(exc, StorageApiError):
        logger.error("Supabase storage error while %s: %s", operation, exc)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=(
                "Failed to upload or access scan image in Supabase private storage bucket "
                "('crop-scans'). Verify bucket policies from 001_initial_schema.sql."
            ),
        ) from exc
    else:
        logger.exception("Unexpected Supabase error while %s", operation)

    raise HTTPException(
        status_code=status.HTTP_502_BAD_GATEWAY,
        detail=fallback_detail,
    ) from exc


def create_user_supabase_client(user: AuthenticatedUser, settings: Settings) -> Client:
    """Create a user-scoped Supabase client that enforces PostgreSQL and Storage RLS."""
    if not settings.is_supabase_configured:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Supabase is not configured on the backend.",
        )

    return create_client(
        settings.supabase_url.strip(),
        settings.supabase_anon_key.strip(),
        options=ClientOptions(
            headers={"Authorization": f"Bearer {user.access_token}"},
            auto_refresh_token=False,
            persist_session=False,
        ),
    )


def _extract_signed_url(payload: object) -> str | None:
    if isinstance(payload, dict):
        url = payload.get("signedURL") or payload.get("signedUrl")
        if isinstance(url, str) and url.strip():
            return url
    return None


def _row_to_scan_response(
    row: dict[str, object],
    image_url: str | None,
) -> ScanRecordResponse:
    raw_diagnosis = row.get("diagnosis_json") or {}
    diagnosis = DiagnosisResult.model_validate(raw_diagnosis)

    raw_lang = row.get("language")
    language: SupportedLanguage = "ur" if raw_lang == "ur" else "en"

    raw_severity = row.get("severity")
    severity = (
        raw_severity
        if raw_severity in ("healthy", "mild", "moderate", "severe", "unknown")
        else diagnosis.severity
    )

    raw_confidence = row.get("confidence")
    confidence = float(raw_confidence) if raw_confidence is not None else diagnosis.confidence

    raw_created_at = row.get("created_at")
    created_at = (
        datetime.fromisoformat(str(raw_created_at).replace("Z", "+00:00"))
        if raw_created_at
        else datetime.now(timezone.utc)
    )

    return ScanRecordResponse(
        id=str(row["id"]),
        user_id=str(row["user_id"]),
        crop_name=str(row["crop_name"]) if row.get("crop_name") is not None else None,
        crop_hint=str(row["crop_hint"]) if row.get("crop_hint") is not None else None,
        image_path=str(row["image_path"]),
        image_url=image_url,
        language=language,
        farmer_notes=str(row["farmer_notes"]) if row.get("farmer_notes") is not None else None,
        disease_name=str(row["disease_name"]) if row.get("disease_name") is not None else None,
        severity=severity,  # type: ignore[arg-type]
        confidence=confidence,
        is_plant_image=bool(row.get("is_plant_image", True)),
        diagnosis=diagnosis,
        created_at=created_at,
    )


def _ensure_profile_sync(client: Client, user: AuthenticatedUser) -> None:
    existing = (
        client.table("profiles")
        .select("id")
        .eq("id", user.id)
        .limit(1)
        .execute()
    )
    if not existing.data:
        client.table("profiles").insert(
            {
                "id": user.id,
                "full_name": user.full_name,
                "preferred_language": user.preferred_language,
            }
        ).execute()


def _create_signed_url_safe(
    client: Client,
    bucket_name: str,
    image_path: str,
    expires_in: int,
) -> str | None:
    try:
        signed_res = client.storage.from_(bucket_name).create_signed_url(
            path=image_path,
            expires_in=expires_in,
        )
        return _extract_signed_url(signed_res)
    except Exception:
        return None


def _persist_scan_sync(
    user: AuthenticatedUser,
    image_bytes: bytes,
    mime_type: str,
    extension: str,
    language: SupportedLanguage,
    crop_hint: str | None,
    farmer_notes: str | None,
    diagnosis: DiagnosisResult,
    settings: Settings,
) -> ScanRecordResponse:
    client = create_user_supabase_client(user, settings)
    _ensure_profile_sync(client, user)

    scan_id = str(uuid4())
    image_path = f"{user.id}/{scan_id}.{extension}"
    bucket = settings.supabase_storage_bucket

    client.storage.from_(bucket).upload(
        path=image_path,
        file=image_bytes,
        file_options={"content-type": mime_type, "upsert": "false"},
    )

    record_payload = {
        "id": scan_id,
        "user_id": user.id,
        "crop_name": diagnosis.crop,
        "crop_hint": crop_hint.strip() if crop_hint and crop_hint.strip() else None,
        "image_path": image_path,
        "language": language,
        "farmer_notes": farmer_notes.strip() if farmer_notes and farmer_notes.strip() else None,
        "disease_name": diagnosis.possible_disease,
        "severity": diagnosis.severity,
        "confidence": round(diagnosis.confidence, 4),
        "is_plant_image": diagnosis.is_plant_image,
        "diagnosis_json": diagnosis.model_dump(mode="json"),
    }

    try:
        insert_res = client.table("scans").insert(record_payload).execute()
        rows = insert_res.data or []
        if not rows:
            raise RuntimeError("No scan row returned after insert.")
        saved_row = rows[0]
    except Exception as exc:
        # Clean up uploaded image if database insert fails
        try:
            client.storage.from_(bucket).remove(paths=[image_path])
        except Exception:
            pass
        raise exc

    signed_url = _create_signed_url_safe(
        client, bucket, image_path, settings.signed_url_expires_seconds
    )
    return _row_to_scan_response(saved_row, signed_url)


async def persist_scan_with_image(
    user: AuthenticatedUser,
    image_bytes: bytes,
    mime_type: str,
    extension: str,
    language: SupportedLanguage,
    crop_hint: str | None,
    farmer_notes: str | None,
    diagnosis: DiagnosisResult,
    settings: Settings,
) -> ScanRecordResponse:
    """Upload crop image to private bucket and insert scan row under user RLS."""
    try:
        return await run_in_threadpool(
            _persist_scan_sync,
            user,
            image_bytes,
            mime_type,
            extension,
            language,
            crop_hint,
            farmer_notes,
            diagnosis,
            settings,
        )
    except HTTPException:
        raise
    except Exception as exc:
        _raise_supabase_http_error(
            exc,
            operation="saving scan record",
            fallback_detail=(
                "Failed to save scan record to Supabase. Ensure the Phase 1 SQL "
                "migration (001_initial_schema.sql) and authenticated grants "
                "(002_authenticated_table_grants.sql) have been applied."
            ),
        )


def _list_scans_sync(
    user: AuthenticatedUser,
    limit: int,
    settings: Settings,
) -> ScanListResponse:
    client = create_user_supabase_client(user, settings)
    res = (
        client.table("scans")
        .select("*")
        .order("created_at", desc=True)
        .limit(limit)
        .execute()
    )
    rows = res.data or []
    bucket = settings.supabase_storage_bucket

    items: list[ScanRecordResponse] = []
    for row in rows:
        signed_url = _create_signed_url_safe(
            client, bucket, str(row["image_path"]), settings.signed_url_expires_seconds
        )
        items.append(_row_to_scan_response(row, signed_url))

    return ScanListResponse(scans=items, total=len(items))


async def list_user_scans(
    user: AuthenticatedUser,
    limit: int,
    settings: Settings,
) -> ScanListResponse:
    """List scan records owned by the authenticated user."""
    try:
        return await run_in_threadpool(_list_scans_sync, user, limit, settings)
    except HTTPException:
        raise
    except Exception as exc:
        _raise_supabase_http_error(
            exc,
            operation="fetching scan history",
            fallback_detail="Failed to fetch scan history from Supabase.",
        )


def _get_scan_sync(
    user: AuthenticatedUser,
    scan_id: str,
    settings: Settings,
) -> ScanRecordResponse:
    client = create_user_supabase_client(user, settings)
    res = (
        client.table("scans")
        .select("*")
        .eq("id", scan_id)
        .limit(1)
        .execute()
    )
    rows = res.data or []
    if not rows:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Scan not found.",
        )

    row = rows[0]
    signed_url = _create_signed_url_safe(
        client,
        settings.supabase_storage_bucket,
        str(row["image_path"]),
        settings.signed_url_expires_seconds,
    )
    return _row_to_scan_response(row, signed_url)


async def get_user_scan(
    user: AuthenticatedUser,
    scan_id: str,
    settings: Settings,
) -> ScanRecordResponse:
    """Fetch a single scan owned by the authenticated user."""
    try:
        return await run_in_threadpool(_get_scan_sync, user, scan_id, settings)
    except HTTPException:
        raise
    except Exception as exc:
        _raise_supabase_http_error(
            exc,
            operation="fetching scan details",
            fallback_detail="Failed to fetch scan details from Supabase.",
        )


def _delete_scan_sync(
    user: AuthenticatedUser,
    scan_id: str,
    settings: Settings,
) -> None:
    client = create_user_supabase_client(user, settings)
    existing = (
        client.table("scans")
        .select("id, image_path")
        .eq("id", scan_id)
        .limit(1)
        .execute()
    )
    rows = existing.data or []
    if not rows:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Scan not found.",
        )

    image_path = str(rows[0]["image_path"])
    client.table("scans").delete().eq("id", scan_id).execute()

    try:
        client.storage.from_(settings.supabase_storage_bucket).remove(paths=[image_path])
    except Exception:
        pass


async def delete_user_scan(
    user: AuthenticatedUser,
    scan_id: str,
    settings: Settings,
) -> None:
    """Delete a scan record and its private image owned by the authenticated user."""
    try:
        await run_in_threadpool(_delete_scan_sync, user, scan_id, settings)
    except HTTPException:
        raise
    except Exception as exc:
        _raise_supabase_http_error(
            exc,
            operation="deleting scan record",
            fallback_detail="Failed to delete scan record from Supabase.",
        )
