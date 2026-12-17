from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, File, Form, Query, Response, UploadFile, status

from app.core.config import Settings, get_settings
from app.core.security import AuthenticatedUser, get_current_user
from app.schemas.scan import ScanListResponse, ScanRecordResponse, SupportedLanguage
from app.services.gemini_service import analyze_crop_image
from app.services.image_validation import validate_uploaded_image
from app.services.supabase_service import (
    delete_user_scan,
    get_user_scan,
    list_user_scans,
    persist_scan_with_image,
)

router = APIRouter()


@router.post(
    "/analyze",
    response_model=ScanRecordResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Analyze uploaded crop image with Gemini and save scan",
)
async def analyze_scan(
    image: Annotated[UploadFile, File(description="JPEG, PNG, or WebP crop photo")],
    language: Annotated[SupportedLanguage, Form()] = "en",
    crop_hint: Annotated[str | None, Form(max_length=80)] = None,
    farmer_notes: Annotated[str | None, Form(max_length=500)] = None,
    current_user: AuthenticatedUser = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
) -> ScanRecordResponse:
    """Validate upload, analyze with Google Gemini, store privately in Supabase, and return result."""
    raw_bytes = await image.read(settings.max_upload_bytes + 1)
    validated = validate_uploaded_image(
        data=raw_bytes,
        content_type=image.content_type,
        max_bytes=settings.max_upload_bytes,
    )

    diagnosis = await analyze_crop_image(
        image_bytes=validated.content,
        mime_type=validated.mime_type,
        language=language,
        crop_hint=crop_hint,
        farmer_notes=farmer_notes,
        settings=settings,
    )

    return await persist_scan_with_image(
        user=current_user,
        image_bytes=validated.content,
        mime_type=validated.mime_type,
        extension=validated.extension,
        language=language,
        crop_hint=crop_hint,
        farmer_notes=farmer_notes,
        diagnosis=diagnosis,
        settings=settings,
    )


@router.get(
    "",
    response_model=ScanListResponse,
    summary="List authenticated user's scan history",
)
async def list_scans(
    limit: Annotated[int, Query(ge=1, le=100)] = 50,
    current_user: AuthenticatedUser = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
) -> ScanListResponse:
    """Return scan history belonging to the authenticated farmer."""
    return await list_user_scans(user=current_user, limit=limit, settings=settings)


@router.get(
    "/{scan_id}",
    response_model=ScanRecordResponse,
    summary="Get a single scan record by ID",
)
async def get_scan(
    scan_id: UUID,
    current_user: AuthenticatedUser = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
) -> ScanRecordResponse:
    """Return a single scan record owned by the authenticated farmer."""
    return await get_user_scan(
        user=current_user,
        scan_id=str(scan_id),
        settings=settings,
    )


@router.delete(
    "/{scan_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a scan record and its stored image",
)
async def delete_scan(
    scan_id: UUID,
    current_user: AuthenticatedUser = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
) -> Response:
    """Delete a scan record owned by the authenticated farmer."""
    await delete_user_scan(
        user=current_user,
        scan_id=str(scan_id),
        settings=settings,
    )
    return Response(status_code=status.HTTP_204_NO_CONTENT)
