import { Flower2, Leaf, Sprout, Wheat, type LucideProps } from "lucide-react";
import type { CropId } from "../../types/cropGuide";

const cropIconMap: Record<CropId, typeof Wheat> = {
  wheat: Wheat,
  rice: Sprout,
  cotton: Flower2,
  tomato: Leaf,
};

interface CropIconProps extends LucideProps {
  cropId: CropId;
}

export function CropIcon({ cropId, ...props }: CropIconProps) {
  const Icon = cropIconMap[cropId];
  return <Icon {...props} />;
}
