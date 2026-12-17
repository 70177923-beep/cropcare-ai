import { CropGuideDetailTemplate } from "../../components/guides/CropGuideDetailTemplate";
import { tomatoGuide } from "../../data/cropGuides/tomato";

export function TomatoGuidePage() {
  return <CropGuideDetailTemplate guide={tomatoGuide} />;
}
