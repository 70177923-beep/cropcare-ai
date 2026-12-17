import { CropGuideDetailTemplate } from "../../components/guides/CropGuideDetailTemplate";
import { riceGuide } from "../../data/cropGuides/rice";

export function RiceGuidePage() {
  return <CropGuideDetailTemplate guide={riceGuide} />;
}
