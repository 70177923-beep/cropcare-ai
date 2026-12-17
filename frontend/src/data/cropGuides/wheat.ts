import type { CropGuideData } from "../../types/cropGuide";

export const wheatGuide: CropGuideData = {
  id: "wheat",
  route: "/guides/wheat",
  theme: {
    badgeBg: "bg-amber-50 border-amber-200",
    badgeText: "text-amber-800",
    iconBg: "bg-amber-100",
    iconText: "text-amber-800",
    borderAccent: "border-amber-200/80",
  },
  name: {
    en: "Wheat",
    ur: "گندم",
  },
  scientificName: "Triticum aestivum",
  season: {
    en: "Rabi Season",
    ur: "موسمِ ربیع",
  },
  sowingWindow: {
    en: "Early to late November (optimal in most plains; slightly earlier in northern areas)",
    ur: "نومبر کا آغاز تا آخر (پنجاب و سندھ کے میدانی علاقوں میں بہترین وقت)",
  },
  soilType: {
    en: "Well-drained loam to clay loam (avoid waterlogged or highly saline patches)",
    ur: "نکاسی آب والی میرا تا بھاری میرا زمین (سیم زدہ یا کلراٹھی زمین سے بچیں)",
  },
  climateNote: {
    en: "Cool weather for tillering and dry, warm weather for grain ripening.",
    ur: "شاخیں نکالنے کے لیے ٹھنڈا موسم اور دانہ پکنے کے لیے خشک و معتدل گرم موسم موزوں ہے۔",
  },
  shortSummary: {
    en: "Pakistan's primary Rabi food staple requiring timely November sowing, crown-root irrigation, and early rust scouting.",
    ur: "پاکستان کی بنیادی ربیع خوراکی فصل جس کے لیے بروقت نومبر کی بوائی، پہلا پانی اور کنگی کی نگرانی اہم ہے۔",
  },
  introduction: {
    en: "Wheat is the backbone of food security across Punjab, Sindh, Khyber Pakhtunkhwa, and Balochistan. Achieving strong yields depends on sowing certified, disease-tolerant seed on time, maintaining even plant population, and applying water and nutrients at critical growth stages.",
    ur: "گندم پنجاب، سندھ، خیبر پختونخوا اور بلوچستان میں غذائی تحفظ کی ریڑھ کی ہڈی ہے۔ بہتر پیداوار کے لیے تصدیق شدہ اور بیماریوں کے خلاف قوتِ مدافعت رکھنے والا بیج بروقت بونا، کھیت میں پودوں کی متوازن تعداد برقرار رکھنا، اور نازک مراحل پر آبپاشی و کھاد دینا ضروری ہے۔",
  },
  growthStages: [
    {
      name: {
        en: "1. Emergence & Crown Root Initiation (CRI)",
        ur: "1۔ اگاؤ اور تاج جڑوں کا بننا (CRI)",
      },
      timing: {
        en: "Days 1–25 after sowing",
        ur: "بوائی کے 1 تا 25 دن",
      },
      focus: {
        en: "Ensure uniform moisture for germination; the first irrigation around 20–25 days supports strong root establishment.",
        ur: "یکساں اگاؤ کے لیے وتر برقرار رکھیں؛ بوائی کے 20 تا 25 دن بعد پہلا پانی جڑوں کی مضبوطی کے لیے نہایت اہم ہے۔",
      },
    },
    {
      name: {
        en: "2. Tillering",
        ur: "2۔ شگوفے / شاخیں نکلنا",
      },
      timing: {
        en: "Days 25–55",
        ur: "25 تا 55 دن",
      },
      focus: {
        en: "Healthy tiller formation determines final earhead count. Control winter weeds early before they compete for nutrients.",
        ur: "صحت مند شاخیں سٹوں کی تعداد طے کرتی ہیں۔ جڑی بوٹیوں کی ابتدائی تلفی کریں تاکہ غذائی اجزاء ضائع نہ ہوں۔",
      },
    },
    {
      name: {
        en: "3. Jointing & Booting",
        ur: "3۔ گانٹھ بننا اور گوبھ کی حالت",
      },
      timing: {
        en: "Days 55–95",
        ur: "55 تا 95 دن",
      },
      focus: {
        en: "Rapid stem elongation and spike development inside the boot. Avoid moisture stress during booting.",
        ur: "تنا تیزی سے بڑھتا ہے اور اندر سٹہ بنتا ہے۔ گوبھ کے مرحلے پر پانی کی کمی نہ آنے دیں۔",
      },
    },
    {
      name: {
        en: "4. Heading, Flowering & Grain Filling",
        ur: "4۔ سٹہ نکلنا، زردانہ اور دانہ بھرنا",
      },
      timing: {
        en: "Days 95–135",
        ur: "95 تا 135 دن",
      },
      focus: {
        en: "Monitor leaves for rust pustules and earheads for aphids. Protect moisture during early grain milk stage.",
        ur: "پتوں پر کنگی اور سٹوں پر تیلے کا معائنہ کریں۔ دودھیا حالت میں مناسب نمی برقرار رکھیں۔",
      },
    },
    {
      name: {
        en: "5. Physiological Maturity & Harvest",
        ur: "5۔ پکاؤ اور کٹائی",
      },
      timing: {
        en: "Days 135–155",
        ur: "135 تا 155 دن",
      },
      focus: {
        en: "Stop irrigation well before harvest; harvest when straw turns golden and grain moisture is low enough for safe storage.",
        ur: "کٹائی سے مناسب وقت پہلے آبپاشی بند کر دیں اور جب فصل سنہری اور دانہ سخت ہو جائے تو کٹائی کریں۔",
      },
    },
  ],
  waterCare: [
    {
      en: "Prioritize irrigation at Crown Root Initiation (~20–25 days after sowing), booting, and early grain-filling stages.",
      ur: "پہلا پانی بوائی کے 20 تا 25 دن بعد، اور اس کے بعد گوبھ اور دودھیا مراحل پر آبپاشی کو ترجیح دیں۔",
    },
    {
      en: "Avoid standing water in heavy soils for prolonged periods, as waterlogging suffocates roots and yellows foliage.",
      ur: "بھاری زمینوں میں پانی دیر تک کھڑا نہ رہنے دیں ورنہ جڑیں متاثر ہوتی ہیں اور فصل پیلی پڑ سکتی ہے۔",
    },
    {
      en: "Do not irrigate during high winds after heading to reduce the risk of crop lodging.",
      ur: "سٹے نکلنے کے بعد تیز ہوا کے دوران آبپاشی نہ کریں تاکہ فصل گرنے (لاجنگ) سے محفوظ رہے۔",
    },
  ],
  soilCare: [
    {
      en: "Use laser land leveling before sowing so irrigation water spreads evenly across the field.",
      ur: "بوائی سے پہلے لیزر لینڈ لیولنگ کروائیں تاکہ کھیت میں پانی برابر تقسیم ہو۔",
    },
    {
      en: "Base phosphorus, potassium, and nitrogen doses on a local soil test rather than guesswork.",
      ur: "فاسفورس، پوٹاش اور نائٹروجن کی مقدار اندازے کے بجائے مٹی کے تجزیے کی بنیاد پر طے کریں۔",
    },
    {
      en: "Rotate wheat with legumes or kharif crops and retain organic matter instead of burning crop residue.",
      ur: "بھوسہ یا مڈھ جلانے کے بجائے زمین میں نامیاتی مادہ شامل کریں اور مناسب فصلوں کا ہیر پھیر رکھیں۔",
    },
  ],
  diseasesAndPests: [
    {
      name: {
        en: "Yellow Rust & Leaf Rust",
        ur: "پیلا اور بھورا کنگی (زنگ)",
      },
      category: "disease",
      visibleSymptoms: {
        en: "Yellow-orange powdery pustules arranged in stripes along leaf veins (yellow rust) or scattered orange-brown spots (leaf rust).",
        ur: "پتوں کی رگوں کے ساتھ زرد یا نارنجی رنگ کی دھاری دار پھپھوندی (پیلا کنگی) یا بکھرے ہوئے بھورے دھبے۔",
      },
      prevention: {
        en: "Plant certified rust-resistant varieties approved for your province, sow within the recommended window, and inspect shaded field edges weekly from February onward.",
        ur: "اپنے صوبے کے لیے منظور شدہ اور کنگی کے خلاف مزاحم تصدیق شدہ اقسام کاشت کریں، بروقت بوائی کریں اور فروری سے کھیت کے کناروں کا ہفتہ وار معائنہ کریں۔",
      },
    },
    {
      name: {
        en: "Loose Smut",
        ur: "کانگیاری",
      },
      category: "disease",
      visibleSymptoms: {
        en: "Affected earheads emerge as dark black powdery masses instead of healthy green spikelets.",
        ur: "متاثرہ پودوں کے سٹے دانوں کے بجائے سیاہ سفوف سے بھرے نظر آتے ہیں۔",
      },
      prevention: {
        en: "Use clean certified seed and carefully remove and bag infected earheads away from the field before black spores blow onto neighboring plants.",
        ur: "صاف اور تصدیق شدہ بیج استعمال کریں اور سیاہ سٹے نظر آتے ہی احتیاط سے تھیلے میں بند کر کے کھیت سے باہر تلف کریں۔",
      },
    },
    {
      name: {
        en: "Wheat Aphids",
        ur: "گندم کا تیلا",
      },
      category: "pest",
      visibleSymptoms: {
        en: "Clusters of small green or dark insects on leaves and earheads, sticky honeydew, and localized leaf curling.",
        ur: "پتوں اور سٹوں پر چھوٹے سبز یا گہرے کیڑوں کے جھنڈ، چپچپا مادہ اور پتوں کا ہلکا مڑنا۔",
      },
      prevention: {
        en: "Preserve beneficial predators such as ladybird beetles and lacewings; avoid unnecessary broad-spectrum sprays on low border populations.",
        ur: "لیڈی برڈ بیٹل جیسے فائدہ مند کیڑوں کی حفاظت کریں اور معمولی حملے پر بلاوجہ سخت سپرے سے گریز کریں۔",
      },
    },
  ],
  safeNextSteps: [
    {
      en: "Walk fields in a W-pattern weekly and inspect both upper and lower leaf surfaces.",
      ur: "ہفتے میں ایک بار کھیت کے مختلف حصوں کا معائنہ کریں اور پتوں کی اوپری و نچلی سطح دیکھیں۔",
    },
    {
      en: "Take clear, close-up daylight photos of symptomatic leaves or earheads before deciding on any treatment.",
      ur: "کسی بھی دوا کے فیصلے سے پہلے متاثرہ پتوں یا سٹوں کی دن کی روشنی میں واضح تصویر محفوظ کریں۔",
    },
    {
      en: "Never mix multiple pesticides or exceed label instructions without verified agronomy advice.",
      ur: "مستند زرعی مشورے کے بغیر مختلف زہروں کو آپس میں نہ ملائیں اور لیبل کی ہدایات سے تجاوز نہ کریں۔",
    },
  ],
  consultExpertWhen: [
    {
      en: "Yellow or orange rust stripes appear early in the season or spread beyond isolated border patches.",
      ur: "اگر کنگی کی دھاریاں موسم کے آغاز میں ہی نظر آئیں یا کھیت کے کناروں سے آگے پھیل رہی ہوں۔",
    },
    {
      en: "Aphid colonies build heavily across earheads during milky grain stages.",
      ur: "اگر دودھیا دانے کے مرحلے پر سٹوں پر تیلے کا حملہ تیزی سے بڑھ رہا ہو۔",
    },
    {
      en: "Large patches show unexplained stunting, yellowing, or root rot despite adequate irrigation.",
      ur: "اگر مناسب آبپاشی کے باوجود کھیت کے بڑے حصوں میں پودے پیلے یا کمزور رہ جائیں۔",
    },
  ],
};
