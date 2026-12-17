import { CropGuideDetailTemplate } from "../../components/guides/CropGuideDetailTemplate";
import { cottonGuide } from "../../data/cropGuides/cotton";

export function CottonGuidePage() {
  return <CropGuideDetailTemplate guide={cottonGuide} />;
}
