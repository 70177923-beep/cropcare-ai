from dataclasses import dataclass

from fastapi import HTTPException, status

ALLOWED_IMAGE_MIME_TYPES: dict[str, str] = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
}

CANONICAL_MIME_TYPES: dict[str, str] = {
    "image/jpeg": "image/jpeg",
    "image/jpg": "image/jpeg",
    "image/png": "image/png",
    "image/webp": "image/webp",
}


@dataclass(frozen=True)
class ValidatedImage:
    """Validated binary image payload ready for storage and Gemini analysis."""

    content: bytes
    mime_type: str
    extension: str
    size_bytes: int


def _matches_magic_bytes(data: bytes, canonical_mime: str) -> bool:
    """Verify binary file header matches the declared image MIME type."""
    if canonical_mime == "image/jpeg":
        return len(data) >= 3 and data[:3] == b"\xff\xd8\xff"
    if canonical_mime == "image/png":
        return len(data) >= 8 and data[:8] == b"\x89PNG\r\n\x1a\n"
    if canonical_mime == "image/webp":
        return len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP"
    return False


def validate_uploaded_image(
    data: bytes,
    content_type: str | None,
    max_bytes: int,
) -> ValidatedImage:
    """Validate uploaded image size, declared MIME type, and magic bytes."""
    normalized_type = (content_type or "").split(";")[0].strip().lower()
    if normalized_type not in ALLOWED_IMAGE_MIME_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported image format. Please upload a JPEG, PNG, or WebP image.",
        )

    size_bytes = len(data)
    if size_bytes == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The uploaded image file is empty.",
        )

    if size_bytes > max_bytes:
        max_mb = max_bytes // (1024 * 1024)
        raise HTTPException(
            status_code=status.HTTP_413_CONTENT_TOO_LARGE,
            detail=f"Image file is too large. Maximum allowed size is {max_mb} MB.",
        )

    canonical_mime = CANONICAL_MIME_TYPES[normalized_type]
    if not _matches_magic_bytes(data, canonical_mime):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File contents do not match a valid JPEG, PNG, or WebP image.",
        )

    return ValidatedImage(
        content=data,
        mime_type=canonical_mime,
        extension=ALLOWED_IMAGE_MIME_TYPES[normalized_type],
        size_bytes=size_bytes,
    )
