import type { CropGuideData, CropId } from "../../types/cropGuide";
import { cottonGuide } from "./cotton";
import { riceGuide } from "./rice";
import { tomatoGuide } from "./tomato";
import { wheatGuide } from "./wheat";

export const cropGuides: CropGuideData[] = [
  wheatGuide,
  riceGuide,
  cottonGuide,
  tomatoGuide,
];

export const cropGuidesById: Record<CropId, CropGuideData> = {
  wheat: wheatGuide,
  rice: riceGuide,
  cotton: cottonGuide,
  tomato: tomatoGuide,
};

export function getCropGuide(id: CropId): CropGuideData {
  return cropGuidesById[id];
}
