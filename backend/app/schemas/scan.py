from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, field_validator

SeverityLevel = Literal["healthy", "mild", "moderate", "severe", "unknown"]
SupportedLanguage = Literal["en", "ur"]


class DiagnosisResult(BaseModel):
    """Structured preliminary crop disease screening returned by Gemini."""

    is_plant_image: bool = Field(
        description="True if the image clearly shows a crop, plant, leaf, stem, or fruit; False otherwise."
    )
    identification_reliable: bool = Field(
        description="True if the crop and visual pattern can be screened reliably; False if unclear or ambiguous."
    )
    crop: str = Field(
        min_length=1,
        max_length=120,
        description="Identified crop (e.g., Wheat, Rice, Cotton, Tomato, or Unknown/Other in target language).",
    )
    possible_disease: str = Field(
        min_length=1,
        max_length=200,
        description="Possible disease/pest name, 'Healthy / No obvious disease', or uncertainty message.",
    )
    symptoms: list[str] = Field(
        default_factory=list,
        description="Visible leaf, stem, or fruit symptoms observed directly in the photo.",
    )
    severity: SeverityLevel = Field(
        description="Estimated visual severity: healthy, mild, moderate, severe, or unknown."
    )
    confidence: float = Field(
        ge=0.0,
        le=0.95,
        description="Preliminary confidence estimate between 0.0 and 0.95 (never 1.0 / 100%).",
    )
    prevention: list[str] = Field(
        default_factory=list,
        description="Practical cultural and preventive hygiene steps.",
    )
    recommended_next_steps: list[str] = Field(
        default_factory=list,
        description="Safe immediate actions and when to consult a local agricultural expert.",
    )
    uncertainty_reason: str | None = Field(
        default=None,
        description="Reason for uncertainty if the photo is not a plant, blurry, or cannot be identified reliably.",
    )
    preliminary_notice: str = Field(
        min_length=1,
        description="Clear disclaimer stating this is a preliminary AI screening, not a confirmed diagnosis.",
    )

    @field_validator("confidence", mode="before")
    @classmethod
    def clamp_confidence(cls, value: float) -> float:
        """Ensure confidence never claims 100% certainty."""
        numeric = float(value)
        if numeric < 0.0:
            return 0.0
        if numeric > 0.95:
            return 0.95
        return round(numeric, 4)


class ScanRecordResponse(BaseModel):
    """Persisted crop scan returned to the authenticated farmer."""

    id: str
    user_id: str
    crop_name: str | None = None
    crop_hint: str | None = None
    image_path: str
    image_url: str | None = None
    language: SupportedLanguage
    farmer_notes: str | None = None
    disease_name: str | None = None
    severity: SeverityLevel = "unknown"
    confidence: float | None = None
    is_plant_image: bool = True
    diagnosis: DiagnosisResult
    created_at: datetime


class ScanListResponse(BaseModel):
    """List of scan records belonging to the authenticated farmer."""

    scans: list[ScanRecordResponse]
    total: int
