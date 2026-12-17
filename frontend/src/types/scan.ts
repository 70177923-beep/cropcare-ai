import type { Language } from "../i18n/types";

export type SeverityLevel = "healthy" | "mild" | "moderate" | "severe" | "unknown";

export interface DiagnosisResult {
  is_plant_image: boolean;
  identification_reliable: boolean;
  crop: string;
  possible_disease: string;
  symptoms: string[];
  severity: SeverityLevel;
  confidence: number;
  prevention: string[];
  recommended_next_steps: string[];
  uncertainty_reason: string | null;
  preliminary_notice: string;
}

export interface ScanRecord {
  id: string;
  user_id: string;
  crop_name: string | null;
  crop_hint: string | null;
  image_path: string;
  image_url: string | null;
  language: Language;
  farmer_notes: string | null;
  disease_name: string | null;
  severity: SeverityLevel;
  confidence: number | null;
  is_plant_image: boolean;
  diagnosis: DiagnosisResult;
  created_at: string;
}

export interface ScanListResponse {
  scans: ScanRecord[];
  total: number;
}
