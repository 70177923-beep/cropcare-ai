import logging

from fastapi import HTTPException, status
from google import genai
from google.genai import errors as genai_errors
from google.genai import types
from pydantic import ValidationError
from starlette.concurrency import run_in_threadpool

from app.core.config import Settings
from app.prompts.disease_detection import (
    build_disease_detection_prompt,
    build_disease_detection_system_instruction,
)
from app.schemas.scan import DiagnosisResult, SupportedLanguage

logger = logging.getLogger(__name__)

DEFAULT_PRELIMINARY_NOTICE: dict[SupportedLanguage, str] = {
    "en": (
        "Preliminary AI visual screening only — not a confirmed diagnosis. "
        "Consult your local Agriculture Extension Office or a qualified agronomist "
        "before applying chemical treatments."
    ),
    "ur": (
        "یہ صرف ابتدائی اے آئی بصری جانچ ہے، حتمی تشخیص نہیں۔ کسی بھی کیمیائی دوا "
        "کے استعمال سے پہلے اپنے مقامی محکمہ زراعت توسیع یا مستند زرعی ماہر سے مشورہ کریں۔"
    ),
}


def _apply_responsible_guardrails(
    diagnosis: DiagnosisResult,
    language: SupportedLanguage,
) -> DiagnosisResult:
    """Enforce conservative certainty caps and preliminary disclaimer guarantees."""
    updates: dict[str, object] = {}

    if not diagnosis.preliminary_notice.strip():
        updates["preliminary_notice"] = DEFAULT_PRELIMINARY_NOTICE[language]

    if not diagnosis.is_plant_image:
        updates["identification_reliable"] = False
        updates["severity"] = "unknown"
        updates["confidence"] = min(diagnosis.confidence, 0.25)
    elif not diagnosis.identification_reliable:
        updates["confidence"] = min(diagnosis.confidence, 0.55)

    if updates:
        return diagnosis.model_copy(update=updates)
    return diagnosis


def _analyze_sync(
    image_bytes: bytes,
    mime_type: str,
    language: SupportedLanguage,
    crop_hint: str | None,
    farmer_notes: str | None,
    settings: Settings,
) -> DiagnosisResult:
    client = genai.Client(api_key=settings.gemini_api_key.strip())
    prompt_text = build_disease_detection_prompt(
        language=language,
        crop_hint=crop_hint,
        farmer_notes=farmer_notes,
    )
    system_instruction = build_disease_detection_system_instruction(language)

    response = client.models.generate_content(
        model=settings.gemini_model,
        contents=[
            types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
            prompt_text,
        ],
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            response_mime_type="application/json",
            response_schema=DiagnosisResult,
            temperature=0.2,
        ),
    )

    parsed = getattr(response, "parsed", None)
    if isinstance(parsed, DiagnosisResult):
        return _apply_responsible_guardrails(parsed, language)

    raw_text = getattr(response, "text", None)
    if not raw_text:
        raise ValueError("Gemini returned an empty response.")

    validated = DiagnosisResult.model_validate_json(raw_text)
    return _apply_responsible_guardrails(validated, language)


async def analyze_crop_image(
    image_bytes: bytes,
    mime_type: str,
    language: SupportedLanguage,
    crop_hint: str | None,
    farmer_notes: str | None,
    settings: Settings,
) -> DiagnosisResult:
    """Send a crop image to Google Gemini and return a validated DiagnosisResult."""
    if not settings.is_gemini_configured:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                "Google Gemini API key is not configured on the backend. "
                "Set GEMINI_API_KEY in backend/.env to enable AI disease detection."
            ),
        )

    try:
        return await run_in_threadpool(
            _analyze_sync,
            image_bytes,
            mime_type,
            language,
            crop_hint,
            farmer_notes,
            settings,
        )
    except HTTPException:
        raise
    except genai_errors.APIError as exc:
        logger.warning(
            "Gemini API error (code=%s, status=%s): %s",
            exc.code,
            exc.status,
            exc.message,
        )
        if exc.code == 429:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Google Gemini API quota or rate limit exceeded. Please try again later or check billing/quota.",
            ) from exc
        if exc.code in (401, 403):
            detail = (
                "Google Gemini API access was denied for the configured project. "
                "Verify GEMINI_API_KEY permissions and ensure billing or free-tier access is enabled in Google AI Studio."
            )
            if exc.message and "billing" in exc.message.lower():
                detail = (
                    "Google Gemini API free tier is unavailable for the configured project. "
                    "Enable billing in Google AI Studio (https://aistudio.google.com/billing) or use a key from an eligible project."
                )
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=detail,
            ) from exc
        if exc.code == 404:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail=f"Configured Gemini model '{settings.gemini_model}' was not found or is unsupported.",
            ) from exc
        if exc.code == 503:
            raise HTTPException(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                detail="Google Gemini service is temporarily busy due to high demand. Please wait a few seconds and try again.",
            ) from exc
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to complete Gemini image analysis right now. Please try again later.",
        ) from exc
    except (ValidationError, ValueError) as exc:
        logger.warning("Gemini returned unexpected response format: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="AI service returned an unexpected response format. Please try again.",
        ) from exc
    except Exception as exc:
        logger.exception("Unexpected error during Gemini crop analysis")
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to complete Gemini image analysis right now. Please try again later.",
        ) from exc
