import type { CropGuideData } from "../../types/cropGuide";

export const cottonGuide: CropGuideData = {
  id: "cotton",
  route: "/guides/cotton",
  theme: {
    badgeBg: "bg-sky-50 border-sky-200",
    badgeText: "text-sky-800",
    iconBg: "bg-sky-100",
    iconText: "text-sky-800",
    borderAccent: "border-sky-200/80",
  },
  name: {
    en: "Cotton",
    ur: "کپاس",
  },
  scientificName: "Gossypium hirsutum",
  season: {
    en: "Kharif Season",
    ur: "موسمِ خریف",
  },
  sowingWindow: {
    en: "April to May (regional windows vary across Sindh and southern/central Punjab)",
    ur: "اپریل تا مئی (سندھ اور جنوبی و وسطی پنجاب میں علاقائی شیڈول کے مطابق)",
  },
  soilType: {
    en: "Deep, well-drained sandy loam to loam (sensitive to waterlogging)",
    ur: "گہری اور نکاسی آب والی ریتلی میرا تا میرا زمین (کھڑے پانی سے حساس)",
  },
  climateNote: {
    en: "Warm sunny growing conditions and dry weather during boll opening and picking.",
    ur: "نشوونما کے لیے گرم دھوپ والا موسم اور ٹینڈے کھلنے و چنائی کے وقت خشک موسم موزوں ہے۔",
  },
  shortSummary: {
    en: "High-value Kharif fiber crop requiring clean field sanitation, regular scouting for whitefly and bollworms, and careful drainage.",
    ur: "اہم نقد آور خریف فصل جس میں کھیت کی صفائی، سفید مکھی و سنڈیوں کی باقاعدہ نگرانی اور نکاسی آب ضروری ہے۔",
  },
  introduction: {
    en: "Cotton is a cornerstone of Pakistan's agricultural economy, especially in southern Punjab and Sindh. Successful cotton management depends heavily on timely sowing, clean weed-free field borders, regular pest scouting, and avoiding excessive vegetative growth.",
    ur: "کپاس پاکستان خصوصاً جنوبی پنجاب اور سندھ کی زرعی معیشت کا اہم ستون ہے۔ کامیاب فصل کے لیے بروقت بوائی، کھیت کے کناروں کی جڑی بوٹیوں سے صفائی، کیڑوں کی باقاعدہ پیمائش (پیسٹ اسکاؤٹنگ) اور پودوں کی متوازن بڑھوتری ضروری ہے۔",
  },
  growthStages: [
    {
      name: {
        en: "1. Germination & Seedling Stage",
        ur: "1۔ اگاؤ اور پودے کا ابتدائی مرحلہ",
      },
      timing: {
        en: "Days 1–25",
        ur: "1 تا 25 دن",
      },
      focus: {
        en: "Use delinted certified seed, maintain proper plant spacing, and protect seedlings from early sucking pests and crusting.",
        ur: "صحت مند اور تصدیق شدہ بیج بوئیں، پودوں کا مناسب فاصلہ رکھیں اور ابتدائی رس چوسنے والے کیڑوں سے بچاؤ کریں۔",
      },
    },
    {
      name: {
        en: "2. Vegetative Branching",
        ur: "2۔ شاخوں کی نشوونما",
      },
      timing: {
        en: "Days 25–50",
        ur: "25 تا 50 دن",
      },
      focus: {
        en: "Keep fields and bunds weed-free to reduce whitefly and virus reservoirs; avoid excessive nitrogen.",
        ur: "کھیت اور وٹوں کو جڑی بوٹیوں سے صاف رکھیں تاکہ سفید مکھی اور وائرس کی پناہ گاہیں ختم ہوں۔",
      },
    },
    {
      name: {
        en: "3. Squaring & Flowering",
        ur: "3۔ گڈی اور پھول بننا",
      },
      timing: {
        en: "Days 50–85",
        ur: "50 تا 85 دن",
      },
      focus: {
        en: "Critical stage for moisture and nutrient balance. Scout twice weekly for jassid, whitefly, and bollworm eggs/larvae.",
        ur: "پانی اور خوراک کے توازن کے لیے نہایت اہم مرحلہ۔ ہفتے میں دو بار سست تیلا، سفید مکھی اور سنڈیوں کا معائنہ کریں۔",
      },
    },
    {
      name: {
        en: "4. Boll Formation & Development",
        ur: "4۔ ٹینڈے بننا اور بڑھنا",
      },
      timing: {
        en: "Days 85–130",
        ur: "85 تا 130 دن",
      },
      focus: {
        en: "Inspect fallen squares and green bolls for pink or spotted bollworm entry holes; maintain steady but non-waterlogged irrigation.",
        ur: "گرے ہوئے پھولوں اور سبز ٹینڈوں میں گلابی یا چتکبری سنڈی کے سوراخ چیک کریں اور کھیت میں پانی کھڑا نہ ہونے دیں۔",
      },
    },
    {
      name: {
        en: "5. Boll Opening, Picking & Residue Cleanup",
        ur: "5۔ ٹینڈے کھلنا، چنائی اور چھڑیوں کی صفائی",
      },
      timing: {
        en: "Days 130–170+",
        ur: "130 تا 170+ دن",
      },
      focus: {
        en: "Pick dry clean cotton in clear daylight and destroy or compost leftover bolls/sticks promptly after final picking to break pink bollworm carry-over.",
        ur: "صاف اور خشک کپاس دن کی روشنی میں چنیں اور آخری چنائی کے بعد بچی ہوئی چھڑیاں و کچے ٹینڈے تلف کریں تاکہ گلابی سنڈی اگلے سال نہ آئے۔",
      },
    },
  ],
  waterCare: [
    {
      en: "Delay excessive early irrigation if root depth is still developing; irrigate carefully during flowering and boll filling.",
      ur: "ابتدائی دنوں میں غیر ضروری زیادہ پانی نہ دیں؛ پھول اور ٹینڈے بننے کے دوران متوازن آبپاشی کریں۔",
    },
    {
      en: "Drain rainwater promptly—cotton roots deteriorate rapidly in standing water, causing sudden wilting.",
      ur: "بارش کا فالتو پانی فوراً نکال دیں کیونکہ کھڑا پانی کپاس کی جڑوں کو نقصان پہنچاتا اور پودے مرجھانے کا سبب بنتا ہے۔",
    },
    {
      en: "Use furrow or bed-and-furrow irrigation where possible to conserve water and improve root aeration.",
      ur: "ممکن ہو تو کھیلوں (پٹڑیوں) پر کاشت اور آبپاشی کریں تاکہ پانی کی بچت اور جڑوں کو ہوا ملے۔",
    },
  ],
  soilCare: [
    {
      en: "Deep plow during land preparation to break hardpans and support deep taproot growth.",
      ur: "زمین کی تیاری میں گہرا ہل چلائیں تاکہ سخت تہہ ٹوٹے اور کپاس کی گہری جڑ آسانی سے بڑھے۔",
    },
    {
      en: "Keep nitrogen balanced with phosphorus and potassium; excess nitrogen encourages soft leaves that attract sucking pests.",
      ur: "نائٹروجن کو فاسفورس اور پوٹاش کے ساتھ متوازن رکھیں؛ زیادہ یوریا نرم پتے بناتی ہے جو کیڑوں کو متوجہ کرتے ہیں۔",
    },
    {
      en: "Practice crop rotation (e.g., cotton-wheat or legume break) to reduce soil-borne wilt and pest buildup.",
      ur: "زمین سے لگنے والی بیماریوں اور کیڑوں کو کم کرنے کے لیے فصلوں کی تبدیلی (جیسے گندم یا پھلی دار فصلیں) اپنائیں۔",
    },
  ],
  diseasesAndPests: [
    {
      name: {
        en: "Cotton Leaf Curl Virus (CLCuV)",
        ur: "کپاس کا پتہ مروڑ وائرس (CLCuV)",
      },
      category: "disease",
      visibleSymptoms: {
        en: "Upward or downward leaf curling, thickened dark veins on leaf undersides, and small leaf-like growths (enations).",
        ur: "پتوں کا اوپر یا نیچے کی طرف مڑنا، پتے کی نچلی رگوں کا موٹا ہونا اور چھوٹے پیالہ نما ابھار بننا۔",
      },
      prevention: {
        en: "Use tolerant varieties, sow within recommended dates, remove weed hosts around field margins, and manage whitefly populations early.",
        ur: "وائرس برداشت کرنے والی اقسام بوئیں، بروقت بوائی کریں، کھیت کے اطراف جڑی بوٹیاں تلف کریں اور سفید مکھی پر شروع سے نظر رکھیں۔",
      },
    },
    {
      name: {
        en: "Whitefly & Jassid",
        ur: "سفید مکھی اور سست تیلا",
      },
      category: "pest",
      visibleSymptoms: {
        en: "Tiny white insects or pale green hoppers on leaf undersides; leaves turn yellow/cupped (jassid) or coated with sticky honeydew and black sooty mold (whitefly).",
        ur: "پتے کے نچلے حصے پر سفید مکھی یا ہلکا سبز تیلا؛ پتوں کے کناروں کا پیلا یا پیالہ نما ہونا اور کالے فنگس (سوٹی مولڈ) کا جمنا۔",
      },
      prevention: {
        en: "Avoid late sowing, remove alternate host weeds, preserve natural enemies, and follow local threshold-based scouting.",
        ur: "تاخیر سے بوائی سے بچیں، متبادل میزبان جڑی بوٹیاں ختم کریں، قدرتی دوست کیڑے بچائیں اور معاشی نقصان کی حد کے مطابق فیصلہ کریں۔",
      },
    },
    {
      name: {
        en: "Pink & Spotted Bollworms",
        ur: "گلابی اور چتکبری سنڈی",
      },
      category: "pest",
      visibleSymptoms: {
        en: "Rosette flowers (petals stuck together), bored squares or bolls, stained lint, and premature boll drop.",
        ur: "پھولوں کی پنکھڑیوں کا آپس میں جڑ کر گلاب جیسا بننا، ٹینڈوں میں سوراخ، داغدار روئی اور کچے ٹینڈوں کا گرنا۔",
      },
      prevention: {
        en: "Destroy leftover sticks and unopened bolls after final picking, use pheromone traps for monitoring, and scout green bolls weekly.",
        ur: "آخری چنائی کے بعد چھڑیاں اور کچے ٹینڈے فوراً تلف کریں، فیرومون پھندوں سے نگرانی کریں اور سبز ٹینڈوں کا ہفتہ وار معائنہ کریں۔",
      },
    },
  ],
  safeNextSteps: [
    {
      en: "Examine the underside of leaves across 20–25 random plants during early morning scouting.",
      ur: "صبح کے وقت کھیت کے مختلف حصوں میں 20 تا 25 پودوں کے پتوں کی نچلی سطح کا معائنہ کریں۔",
    },
    {
      en: "Avoid repeated use of the same chemical group, which accelerates pest resistance in whitefly and bollworms.",
      ur: "ایک ہی زہر کا بار بار سپرے نہ کریں کیونکہ اس سے سفید مکھی اور سنڈیوں میں مزاحمت پیدا ہو جاتی ہے۔",
    },
    {
      en: "Always wear protective gear and consult local pest-scouting bulletins before spraying.",
      ur: "سپرے کے دوران حفاظتی لباس پہنیں اور مقامی پیسٹ وارننگ رپورٹس کے مطابق عمل کریں۔",
    },
  ],
  consultExpertWhen: [
    {
      en: "Whitefly nymphs/adults or jassid damage approach local economic threshold levels.",
      ur: "جب سفید مکھی یا سست تیلے کا حملہ مقامی معاشی نقصان کی حد کے قریب پہنچ رہا ہو۔",
    },
    {
      en: "Rosette flowers or bored green bolls are found during weekly boll checks.",
      ur: "جب ہفتہ وار معائنے میں جڑے ہوئے پھول یا سنڈی سے متاثرہ سبز ٹینڈے ملیں۔",
    },
    {
      en: "Plants exhibit sudden wilting after rain or irrigation (possible root stress or wilt disease).",
      ur: "جب بارش یا آبپاشی کے بعد پودے اچانک مرجھانے لگیں۔",
    },
  ],
};
