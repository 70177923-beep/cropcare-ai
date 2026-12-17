import type { Language } from "../i18n/types";

export type CropId = "wheat" | "rice" | "cotton" | "tomato";

export type LocalizedText = Record<Language, string>;

export interface GrowthStage {
  name: LocalizedText;
  timing: LocalizedText;
  focus: LocalizedText;
}

export interface DiseasePestItem {
  name: LocalizedText;
  category: "disease" | "pest";
  visibleSymptoms: LocalizedText;
  prevention: LocalizedText;
}

export interface CropGuideData {
  id: CropId;
  route: `/guides/${CropId}`;
  theme: {
    badgeBg: string;
    badgeText: string;
    iconBg: string;
    iconText: string;
    borderAccent: string;
  };
  name: LocalizedText;
  scientificName: string;
  season: LocalizedText;
  sowingWindow: LocalizedText;
  soilType: LocalizedText;
  climateNote: LocalizedText;
  shortSummary: LocalizedText;
  introduction: LocalizedText;
  growthStages: GrowthStage[];
  waterCare: LocalizedText[];
  soilCare: LocalizedText[];
  diseasesAndPests: DiseasePestItem[];
  safeNextSteps: LocalizedText[];
  consultExpertWhen: LocalizedText[];
}
