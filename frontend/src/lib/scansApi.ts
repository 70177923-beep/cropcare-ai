import { env } from "../config/env";
import type { Language } from "../i18n/types";
import type { ScanListResponse, ScanRecord } from "../types/scan";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { detail?: unknown; message?: unknown };
    if (typeof body.detail === "string" && body.detail.trim()) {
      return `HTTP ${response.status}: ${body.detail}`;
    }
    if (typeof body.message === "string" && body.message.trim()) {
      return `HTTP ${response.status}: ${body.message}`;
    }
  } catch {
    // Non-JSON response body
  }
  return `HTTP ${response.status}: ${response.statusText || "Request failed."}`;
}

function buildNetworkError(url: string, err: unknown): ApiError {
  const reason = err instanceof Error && err.message ? ` (${err.message})` : "";
  return new ApiError(
    `Unable to reach the CropCare AI backend server at ${url}${reason}. Make sure FastAPI is running on port 8000.`,
    0
  );
}

export interface AnalyzeScanPayload {
  image: File;
  language: Language;
  cropHint?: string;
  farmerNotes?: string;
  accessToken: string;
}

export async function analyzeCropScan({
  image,
  language,
  cropHint,
  farmerNotes,
  accessToken,
}: AnalyzeScanPayload): Promise<ScanRecord> {
  const url = `${env.apiBaseUrl}/api/v1/scans/analyze`;
  const formData = new FormData();
  formData.append("image", image);
  formData.append("language", language);
  if (cropHint && cropHint.trim()) {
    formData.append("crop_hint", cropHint.trim());
  }
  if (farmerNotes && farmerNotes.trim()) {
    formData.append("farmer_notes", farmerNotes.trim());
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: formData,
    });
  } catch (err) {
    throw buildNetworkError(url, err);
  }

  if (!response.ok) {
    throw new ApiError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as ScanRecord;
}

export async function fetchScanHistory(
  accessToken: string,
  limit = 50
): Promise<ScanListResponse> {
  const url = `${env.apiBaseUrl}/api/v1/scans?limit=${limit}`;
  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  } catch (err) {
    throw buildNetworkError(url, err);
  }

  if (!response.ok) {
    throw new ApiError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as ScanListResponse;
}

export async function fetchScanById(
  scanId: string,
  accessToken: string
): Promise<ScanRecord> {
  const url = `${env.apiBaseUrl}/api/v1/scans/${encodeURIComponent(scanId)}`;
  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  } catch (err) {
    throw buildNetworkError(url, err);
  }

  if (!response.ok) {
    throw new ApiError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as ScanRecord;
}

export async function deleteScanById(
  scanId: string,
  accessToken: string
): Promise<void> {
  const url = `${env.apiBaseUrl}/api/v1/scans/${encodeURIComponent(scanId)}`;
  let response: Response;
  try {
    response = await fetch(url, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  } catch (err) {
    throw buildNetworkError(url, err);
  }

  if (!response.ok) {
    throw new ApiError(await parseErrorMessage(response), response.status);
  }
}
