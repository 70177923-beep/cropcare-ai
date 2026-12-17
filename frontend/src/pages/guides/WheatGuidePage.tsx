import { CropGuideDetailTemplate } from "../../components/guides/CropGuideDetailTemplate";
import { wheatGuide } from "../../data/cropGuides/wheat";

export function WheatGuidePage() {
  return <CropGuideDetailTemplate guide={wheatGuide} />;
}
