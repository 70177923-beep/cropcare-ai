from datetime import datetime, timezone
from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock, patch
from uuid import uuid4

import pytest
from fastapi.testclient import TestClient
from google.genai import errors as genai_errors
from postgrest.exceptions import APIError as PostgrestAPIError

from app.core.config import Settings, get_settings
from app.core.security import AuthenticatedUser, get_current_user
from app.main import app
from app.schemas.scan import DiagnosisResult, ScanListResponse, ScanRecordResponse
from app.services.gemini_service import _apply_responsible_guardrails
from app.services.image_validation import validate_uploaded_image

VALID_JPEG_BYTES = b"\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00"
VALID_PNG_BYTES = b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR"
VALID_WEBP_BYTES = b"RIFF\x24\x00\x00\x00WEBPVP8 "

TEST_USER = AuthenticatedUser(
    id="11111111-1111-1111-1111-111111111111",
    email="farmer@example.com",
    access_token="valid-test-jwt",
    full_name="Muhammad Aslam",
    preferred_language="en",
)


@pytest.fixture(autouse=True)
def clear_overrides():
    app.dependency_overrides.clear()
    yield
    app.dependency_overrides.clear()


def _test_settings(**overrides: object) -> Settings:
    defaults = {
        "supabase_url": "https://example.supabase.co",
        "supabase_anon_key": "sb_publishable_test_key",
        "gemini_api_key": "",
        "max_upload_bytes": 1024 * 1024,
    }
    defaults.update(overrides)
    return Settings(**defaults)  # type: ignore[arg-type]


# ---------------------------------------------------------------------------
# Authentication tests
# ---------------------------------------------------------------------------


def test_list_scans_requires_auth() -> None:
    client = TestClient(app)
    response = client.get("/api/v1/scans")
    assert response.status_code == 401


def test_analyze_scan_requires_auth() -> None:
    client = TestClient(app)
    response = client.post(
        "/api/v1/scans/analyze",
        files={"image": ("leaf.jpg", VALID_JPEG_BYTES, "image/jpeg")},
    )
    assert response.status_code == 401


def test_invalid_bearer_token_rejected() -> None:
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    class MockResponse:
        status_code = 401

        @staticmethod
        def json() -> dict[str, str]:
            return {"message": "invalid JWT"}

    with patch("app.core.security.httpx.AsyncClient") as mock_http:
        mock_client = AsyncMock()
        mock_client.get.return_value = MockResponse()
        mock_http.return_value.__aenter__.return_value = mock_client

        client = TestClient(app)
        response = client.get(
            "/api/v1/scans",
            headers={"Authorization": "Bearer tampered-token"},
        )

    assert response.status_code == 401
    assert "Invalid or expired" in response.json()["detail"]


def test_unconfigured_supabase_returns_503_on_auth() -> None:
    app.dependency_overrides[get_settings] = lambda: _test_settings(
        supabase_url="",
        supabase_anon_key="",
    )
    client = TestClient(app)
    response = client.get(
        "/api/v1/scans",
        headers={"Authorization": "Bearer some-token"},
    )
    assert response.status_code == 503


# ---------------------------------------------------------------------------
# Upload validation tests
# ---------------------------------------------------------------------------


def test_validate_uploaded_image_accepts_supported_formats() -> None:
    jpg = validate_uploaded_image(VALID_JPEG_BYTES, "image/jpeg", 1024)
    png = validate_uploaded_image(VALID_PNG_BYTES, "image/png", 1024)
    webp = validate_uploaded_image(VALID_WEBP_BYTES, "image/webp", 1024)

    assert jpg.extension == "jpg" and jpg.mime_type == "image/jpeg"
    assert png.extension == "png" and png.mime_type == "image/png"
    assert webp.extension == "webp" and webp.mime_type == "image/webp"


def test_analyze_rejects_unsupported_mime_type() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    client = TestClient(app)
    response = client.post(
        "/api/v1/scans/analyze",
        files={"image": ("notes.txt", b"not an image", "text/plain")},
    )
    assert response.status_code == 400
    assert "Unsupported image format" in response.json()["detail"]


def test_analyze_rejects_empty_file() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    client = TestClient(app)
    response = client.post(
        "/api/v1/scans/analyze",
        files={"image": ("empty.jpg", b"", "image/jpeg")},
    )
    assert response.status_code == 400
    assert "empty" in response.json()["detail"].lower()


def test_analyze_rejects_oversized_file() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings(max_upload_bytes=10)

    client = TestClient(app)
    response = client.post(
        "/api/v1/scans/analyze",
        files={"image": ("large.jpg", VALID_JPEG_BYTES, "image/jpeg")},
    )
    assert response.status_code == 413


def test_analyze_rejects_spoofed_image_magic_bytes() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    client = TestClient(app)
    response = client.post(
        "/api/v1/scans/analyze",
        files={"image": ("fake.jpg", b"plain text masquerading as jpeg", "image/jpeg")},
    )
    assert response.status_code == 400
    assert "do not match" in response.json()["detail"]


# ---------------------------------------------------------------------------
# Analysis response validation & route behavior tests
# ---------------------------------------------------------------------------


def test_diagnosis_result_never_claims_100_percent_confidence() -> None:
    diagnosis = DiagnosisResult(
        is_plant_image=True,
        identification_reliable=True,
        crop="Wheat",
        possible_disease="Yellow Rust",
        symptoms=["Yellow-orange stripes on upper leaves"],
        severity="moderate",
        confidence=1.0,
        prevention=["Plant certified rust-resistant varieties"],
        recommended_next_steps=["Consult your local Agriculture Extension Office"],
        preliminary_notice="Preliminary AI screening only.",
    )
    assert diagnosis.confidence == 0.95


def test_non_plant_guardrails_enforce_uncertainty() -> None:
    raw = DiagnosisResult(
        is_plant_image=False,
        identification_reliable=True,
        crop="Unknown",
        possible_disease="Not a plant",
        symptoms=[],
        severity="mild",
        confidence=0.8,
        prevention=[],
        recommended_next_steps=["Please upload a clear plant photo."],
        uncertainty_reason="Image does not show a crop or leaf.",
        preliminary_notice=" ",
    )
    guarded = _apply_responsible_guardrails(raw, "ur")
    assert guarded.identification_reliable is False
    assert guarded.severity == "unknown"
    assert guarded.confidence <= 0.25
    assert "ابتدائی اے آئی" in guarded.preliminary_notice


def test_analyze_returns_503_when_gemini_key_missing() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings(gemini_api_key="")

    client = TestClient(app)
    response = client.post(
        "/api/v1/scans/analyze",
        data={"language": "en"},
        files={"image": ("wheat.jpg", VALID_JPEG_BYTES, "image/jpeg")},
    )
    assert response.status_code == 503
    assert "GEMINI_API_KEY" in response.json()["detail"]


def test_analyze_success_flow_with_mocked_external_services() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings(
        gemini_api_key="configured-in-test"
    )

    sample_diagnosis = DiagnosisResult(
        is_plant_image=True,
        identification_reliable=True,
        crop="Wheat",
        possible_disease="Yellow Rust (Preliminary)",
        symptoms=["Yellow powdery pustules in stripes"],
        severity="moderate",
        confidence=0.82,
        prevention=["Use resistant certified wheat varieties"],
        recommended_next_steps=[
            "Confirm with your local Agriculture Extension Office before spraying."
        ],
        preliminary_notice="Preliminary screening only, not a confirmed diagnosis.",
    )

    scan_id = str(uuid4())
    saved_record = ScanRecordResponse(
        id=scan_id,
        user_id=TEST_USER.id,
        crop_name="Wheat",
        crop_hint="wheat",
        image_path=f"{TEST_USER.id}/{scan_id}.jpg",
        image_url="https://example.supabase.co/storage/v1/object/sign/crop-scans/test",
        language="en",
        farmer_notes="Yellow stripes appeared this week",
        disease_name="Yellow Rust (Preliminary)",
        severity="moderate",
        confidence=0.82,
        is_plant_image=True,
        diagnosis=sample_diagnosis,
        created_at=datetime.now(timezone.utc),
    )

    with (
        patch("app.api.v1.scans.analyze_crop_image", new=AsyncMock(return_value=sample_diagnosis)),
        patch("app.api.v1.scans.persist_scan_with_image", new=AsyncMock(return_value=saved_record)),
    ):
        client = TestClient(app)
        response = client.post(
            "/api/v1/scans/analyze",
            data={
                "language": "en",
                "crop_hint": "wheat",
                "farmer_notes": "Yellow stripes appeared this week",
            },
            files={"image": ("wheat.jpg", VALID_JPEG_BYTES, "image/jpeg")},
        )

    assert response.status_code == 201
    body = response.json()
    assert body["id"] == scan_id
    assert body["user_id"] == TEST_USER.id
    assert body["diagnosis"]["crop"] == "Wheat"
    assert body["diagnosis"]["possible_disease"] == "Yellow Rust (Preliminary)"
    assert body["diagnosis"]["confidence"] == 0.82
    assert body["diagnosis"]["severity"] == "moderate"


def test_list_scans_returns_user_records() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    empty_list = ScanListResponse(scans=[], total=0)
    with patch("app.api.v1.scans.list_user_scans", new=AsyncMock(return_value=empty_list)):
        client = TestClient(app)
        response = client.get("/api/v1/scans")

    assert response.status_code == 200
    assert response.json() == {"scans": [], "total": 0}


def test_get_scan_validates_uuid() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    client = TestClient(app)
    response = client.get("/api/v1/scans/not-a-uuid")
    assert response.status_code == 422


def test_analyze_returns_503_when_gemini_billing_required() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings(
        gemini_api_key="configured-in-test"
    )

    billing_err = genai_errors.ClientError(
        403,
        {
            "error": {
                "code": 403,
                "message": "The Gemini API free tier is not available for this project. Set up billing.",
                "status": "PERMISSION_DENIED",
            }
        },
    )
    with patch("app.services.gemini_service._analyze_sync", side_effect=billing_err):
        client = TestClient(app)
        response = client.post(
            "/api/v1/scans/analyze",
            data={"language": "en"},
            files={"image": ("wheat.jpg", VALID_JPEG_BYTES, "image/jpeg")},
        )

    assert response.status_code == 503
    assert "billing" in response.json()["detail"].lower()


def test_analyze_returns_503_when_gemini_quota_exceeded() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings(
        gemini_api_key="configured-in-test"
    )

    quota_err = genai_errors.ClientError(
        429,
        {
            "error": {
                "code": 429,
                "message": "Quota exceeded for requests.",
                "status": "RESOURCE_EXHAUSTED",
            }
        },
    )
    with patch("app.services.gemini_service._analyze_sync", side_effect=quota_err):
        client = TestClient(app)
        response = client.post(
            "/api/v1/scans/analyze",
            data={"language": "en"},
            files={"image": ("wheat.jpg", VALID_JPEG_BYTES, "image/jpeg")},
        )

    assert response.status_code == 503
    assert "quota" in response.json()["detail"].lower()


def test_list_scans_returns_503_on_postgres_permission_denied() -> None:
    app.dependency_overrides[get_current_user] = lambda: TEST_USER
    app.dependency_overrides[get_settings] = lambda: _test_settings()

    perm_err = PostgrestAPIError(
        {
            "code": "42501",
            "message": "permission denied for table scans",
            "hint": "Grant the required privileges to the current role with: GRANT SELECT ON public.scans TO authenticated;",
            "details": None,
        }
    )
    with patch("app.services.supabase_service._list_scans_sync", side_effect=perm_err):
        client = TestClient(app)
        response = client.get("/api/v1/scans")

    assert response.status_code == 503
    assert "002_authenticated_table_grants.sql" in response.json()["detail"]


def test_persist_scan_sync_uploads_image_and_inserts_expected_columns() -> None:
    from app.services.supabase_service import _persist_scan_sync

    mock_client = MagicMock()
    profiles_table = MagicMock()
    profiles_table.select.return_value.eq.return_value.limit.return_value.execute.return_value = (
        SimpleNamespace(data=[{"id": TEST_USER.id}])
    )

    inserted_rows: list[dict[str, object]] = []

    def capture_insert(payload: dict[str, object]) -> MagicMock:
        inserted_rows.append(payload)
        chain = MagicMock()
        chain.execute.return_value = SimpleNamespace(
            data=[{**payload, "created_at": "2026-12-16T13:00:00Z"}]
        )
        return chain

    scans_table = MagicMock()
    scans_table.insert.side_effect = capture_insert

    def table_router(name: str) -> MagicMock:
        return profiles_table if name == "profiles" else scans_table

    mock_client.table.side_effect = table_router
    storage_bucket = MagicMock()
    storage_bucket.create_signed_url.return_value = {
        "signedURL": "https://example.supabase.co/storage/v1/object/sign/crop-scans/signed"
    }
    mock_client.storage.from_.return_value = storage_bucket

    diagnosis = DiagnosisResult(
        is_plant_image=True,
        identification_reliable=True,
        crop="Wheat",
        possible_disease="Yellow Rust",
        symptoms=["Yellow pustules"],
        severity="moderate",
        confidence=0.81234,
        prevention=["Use resistant varieties"],
        recommended_next_steps=["Consult extension office"],
        preliminary_notice="Preliminary screening only.",
    )

    with patch("app.services.supabase_service.create_user_supabase_client", return_value=mock_client):
        result = _persist_scan_sync(
            user=TEST_USER,
            image_bytes=VALID_JPEG_BYTES,
            mime_type="image/jpeg",
            extension="jpg",
            language="en",
            crop_hint="Wheat",
            farmer_notes="Yellow stripes on leaves",
            diagnosis=diagnosis,
            settings=_test_settings(),
        )

    assert len(inserted_rows) == 1
    row = inserted_rows[0]
    assert set(row.keys()) == {
        "id",
        "user_id",
        "crop_name",
        "crop_hint",
        "image_path",
        "language",
        "farmer_notes",
        "disease_name",
        "severity",
        "confidence",
        "is_plant_image",
        "diagnosis_json",
    }
    assert row["user_id"] == TEST_USER.id
    assert str(row["image_path"]).startswith(f"{TEST_USER.id}/")
    assert row["confidence"] == 0.8123
    storage_bucket.upload.assert_called_once()
    assert result.image_url == "https://example.supabase.co/storage/v1/object/sign/crop-scans/signed"
