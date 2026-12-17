import type { CropGuideData } from "../../types/cropGuide";

export const riceGuide: CropGuideData = {
  id: "rice",
  route: "/guides/rice",
  theme: {
    badgeBg: "bg-emerald-50 border-emerald-200",
    badgeText: "text-emerald-800",
    iconBg: "bg-emerald-100",
    iconText: "text-emerald-800",
    borderAccent: "border-emerald-200/80",
  },
  name: {
    en: "Rice",
    ur: "چاول (دھان)",
  },
  scientificName: "Oryza sativa",
  season: {
    en: "Kharif Season",
    ur: "موسمِ خریف",
  },
  sowingWindow: {
    en: "Nursery in May–June; transplanting in June–July (depending on Basmati vs. coarse varieties)",
    ur: "پنیری مئی تا جون؛ منتقلی جون تا جولائی (باسمتی اور موٹی اقسام کے مطابق)",
  },
  soilType: {
    en: "Loam to heavy clay loam capable of holding moisture cleanly",
    ur: "میرا تا چکنی بھاری زمین جو پانی کو مناسب وقت تک روک سکے",
  },
  climateNote: {
    en: "Warm humid summers with steady sunlight during grain filling.",
    ur: "گرم و مرطوب موسم اور دانہ بھرتے وقت مناسب دھوپ بہتر پیداوار میں مدد دیتی ہے۔",
  },
  shortSummary: {
    en: "Major Kharif crop requiring healthy nursery management, balanced nitrogen, and vigilance against blast and stem borers.",
    ur: "اہم خریف فصل جس میں صحت مند پنیری، متوازن نائٹروجن اور بلاسٹ و تنے کی سنڈی سے بچاؤ بنیادی اہمیت رکھتا ہے۔",
  },
  introduction: {
    en: "Rice is cultivated widely in Punjab's Kalar tract (famous for aromatic Basmati) as well as Sindh and Balochistan. Strong stands begin with healthy, weed-free nurseries, proper seedling age at transplanting, balanced fertilization, and clean water management.",
    ur: "چاول پنجاب کے کلر بیلٹ (باسمتی کے لیے مشہور) سمیت سندھ اور بلوچستان میں بڑے پیمانے پر کاشت ہوتا ہے۔ اچھی فصل کی بنیاد صحت مند پنیری، مناسب عمر کے پودوں کی منتقلی، متوازن کھاد اور صاف آبپاشی پر ہے۔",
  },
  growthStages: [
    {
      name: {
        en: "1. Nursery Raising & Seedling Stage",
        ur: "1۔ پنیری کی تیاری اور ابتدائی نشوونما",
      },
      timing: {
        en: "Days 1–30 in nursery",
        ur: "پنیری کے 1 تا 30 دن",
      },
      focus: {
        en: "Use healthy treated seed on clean nursery beds and transplant seedlings around 25–30 days old without root damage.",
        ur: "صحت مند بیج سے صاف کیاریوں میں پنیری اگائیں اور تقریباً 25 تا 30 دن کی پنیری جڑوں کو نقصان پہنچائے بغیر منتقل کریں۔",
      },
    },
    {
      name: {
        en: "2. Transplanting & Active Tillering",
        ur: "2۔ منتقلی اور شگوفے نکلنا",
      },
      timing: {
        en: "Days 1–35 after transplanting",
        ur: "منتقلی کے 1 تا 35 دن",
      },
      focus: {
        en: "Maintain shallow water initially for establishment and keep recommended spacing for air circulation and weed control.",
        ur: "شروع میں پودوں کے جمنے کے لیے ہلکا پانی رکھیں اور ہوا کے گزر و جڑی بوٹیوں کے کنٹرول کے لیے مناسب فاصلہ برقرار رکھیں۔",
      },
    },
    {
      name: {
        en: "3. Panicle Initiation & Booting",
        ur: "3۔ منجر بننا اور گوبھ کا مرحلہ",
      },
      timing: {
        en: "Days 35–65 after transplanting",
        ur: "منتقلی کے 35 تا 65 دن",
      },
      focus: {
        en: "Avoid drought stress and excessive late nitrogen, which increases susceptibility to rice blast and bacterial blight.",
        ur: "اس مرحلے پر پانی کی کمی نہ ہونے دیں اور تاخیر سے زیادہ یوریا ڈالنے سے گریز کریں کیونکہ اس سے بیماریوں کا خطرہ بڑھتا ہے۔",
      },
    },
    {
      name: {
        en: "4. Heading, Flowering & Grain Filling",
        ur: "4۔ منجر نکلنا، پھول اور دانہ بھرنا",
      },
      timing: {
        en: "Days 65–95 after transplanting",
        ur: "منتقلی کے 65 تا 95 دن",
      },
      focus: {
        en: "Scout for whiteheads from stem borers, neck blast lesions, and planthoppers at the base of stems.",
        ur: "تنے کی سنڈی سے سفید منجر (وائٹ ہیڈز)، گردن توڑ بلاسٹ اور پودوں کے نچلے حصے میں تیلے کا معائنہ کریں۔",
      },
    },
    {
      name: {
        en: "5. Ripening & Harvest",
        ur: "5۔ پکاؤ اور کٹائی",
      },
      timing: {
        en: "Days 95–120 after transplanting",
        ur: "منتقلی کے 95 تا 120 دن",
      },
      focus: {
        en: "Drain standing water 10–15 days before harvest for uniform ripening and clean harvesting.",
        ur: "یکساں پکاؤ اور آسانی سے کٹائی کے لیے فصل پکنے سے 10 تا 15 دن پہلے پانی نکال دیں۔",
      },
    },
  ],
  waterCare: [
    {
      en: "Keep water shallow during early establishment rather than submerging young seedlings deeply.",
      ur: "پنیری منتقلی کے فوراً بعد گہرا پانی بھرنے کے بجائے ہلکی سطح برقرار رکھیں۔",
    },
    {
      en: "Avoid continuous uncontrolled field-to-field water overflow, which spreads bacterial blight and weed seeds.",
      ur: "ایک کھیت سے دوسرے کھیت میں پانی کے بلا روک ٹوک بہاؤ سے بچیں کیونکہ اس سے جراثیمی جھلساؤ اور جڑی بوٹیاں پھیلتی ہیں۔",
    },
    {
      en: "Drain the field before harvest so heavy equipment or manual harvesting does not damage grain quality.",
      ur: "کٹائی سے پہلے کھیت خشک کر لیں تاکہ دانے کا معیار اور کٹائی کا عمل بہتر رہے۔",
    },
  ],
  soilCare: [
    {
      en: "Apply zinc and phosphorus where soil tests indicate deficiency, as zinc deficiency commonly causes bronzing in Pakistani paddy soils.",
      ur: "مٹی کے تجزیے کے مطابق فاسفورس اور زنک کا استعمال کریں کیونکہ زنک کی کمی پاکستانی دھان کے کھیتوں میں عام ہے۔",
    },
    {
      en: "Avoid over-applying nitrogen; split nitrogen doses responsibly to prevent lush, disease-prone foliage and lodging.",
      ur: "نائٹروجن (یوریا) ضرورت سے زیادہ نہ ڈالیں؛ ضرورت کے مطابق اقساط میں دیں تاکہ فصل گرنے اور بیماریوں سے بچے۔",
    },
    {
      en: "Incorporate or manage rice stubble after harvest to break stem borer overwintering cycles.",
      ur: "کٹائی کے بعد مڈھوں کو مناسب طریقے سے تلف یا زمین میں ملا دیں تاکہ تنے کی سنڈی اگلی فصل تک نہ پہنچے۔",
    },
  ],
  diseasesAndPests: [
    {
      name: {
        en: "Rice Blast",
        ur: "دھان کا بلاسٹ (جھلساؤ)",
      },
      category: "disease",
      visibleSymptoms: {
        en: "Diamond- or spindle-shaped lesions with gray-white centers and brown margins on leaves, or dark rotting at the panicle neck.",
        ur: "پتوں پر بادام یا ہیرے کی شکل کے دھبے جن کا مرکز سرمئی سفید اور کنارے بھورے ہوں، یا منجروں کی گردن کا کالا پڑ کر ٹوٹنا۔",
      },
      prevention: {
        en: "Grow locally adapted tolerant varieties, avoid excess nitrogen fertilization, and maintain proper plant spacing for airflow.",
        ur: "علاقائی مزاحم اقسام کاشت کریں، زیادہ یوریا سے گریز کریں اور ہوا کے گزر کے لیے مناسب فاصلہ رکھیں۔",
      },
    },
    {
      name: {
        en: "Bacterial Leaf Blight (BLB)",
        ur: "پتوں کا جراثیمی جھلساؤ (BLB)",
      },
      category: "disease",
      visibleSymptoms: {
        en: "Water-soaked yellow-to-straw-colored wavy stripes starting from leaf tips and margins, drying inward.",
        ur: "پتوں کے کناروں یا سروں سے شروع ہونے والی پیلی یا سوکھی ہوئی لہردار دھاریاں جو اندر کی طرف پھیلتی ہیں۔",
      },
      prevention: {
        en: "Use healthy seed, avoid transplanting damaged seedlings, balance nitrogen with potash, and prevent infected runoff from entering healthy plots.",
        ur: "صحت مند بیج استعمال کریں، منتقلی کے وقت پودوں کو زخمی نہ ہونے دیں، کھاد متوازن رکھیں اور متاثرہ کھیت کا پانی دوسرے کھیت میں نہ جانے دیں۔",
      },
    },
    {
      name: {
        en: "Rice Stem Borers",
        ur: "چاول کے تنے کی سنڈی",
      },
      category: "pest",
      visibleSymptoms: {
        en: "Central shoot dries into a 'deadheart' during tillering, or entire panicles turn empty white ('whiteheads') after heading.",
        ur: "شگوفوں کے مرحلے پر درمیانی کونپل کا سوکھ جانا (ڈیڈ ہارٹ) یا سٹہ نکلنے کے بعد خالی سفید منجریں (وائٹ ہیڈ) بننا۔",
      },
      prevention: {
        en: "Follow regional transplanting dates, monitor moths with light or pheromone traps, and plow stubble soon after harvest.",
        ur: "علاقائی شیڈول کے مطابق منتقلی کریں، روشنی یا فیرومون پھندوں سے نگرانی کریں اور کٹائی کے بعد مڈھوں کو تلف کریں۔",
      },
    },
  ],
  safeNextSteps: [
    {
      en: "Inspect plant stems near the waterline as well as upper leaves when scouting.",
      ur: "معائنہ کرتے وقت اوپری پتوں کے ساتھ پانی کی سطح کے قریب پودے کے تنے بھی چیک کریں۔",
    },
    {
      en: "Separate zinc deficiency symptoms (rusty-brown leaf bronzing) from fungal leaf spots before choosing any spray.",
      ur: "کسی بھی سپرے سے پہلے زنک کی کمی (پتوں کا تانبے جیسا رنگ) اور پھپھوندی کے دھبوں میں فرق سمجھیں۔",
    },
    {
      en: "Use only recommended, label-approved crop protection products and protect fish/waterways nearby.",
      ur: "صرف منظور شدہ زرعی ادویات لیبل کے مطابق استعمال کریں اور قریبی آبی گزرگاہوں کو محفوظ رکھیں۔",
    },
  ],
  consultExpertWhen: [
    {
      en: "Neck blast lesions or bacterial blight stripes appear rapidly after rain or high humidity.",
      ur: "اگر بارش یا زیادہ نمی کے بعد گردن توڑ بلاسٹ یا جراثیمی جھلساؤ تیزی سے پھیل رہا ہو۔",
    },
    {
      en: "Deadhearts or whiteheads appear consistently across multiple parts of the paddy field.",
      ur: "اگر کھیت کے متعدد حصوں میں ڈیڈ ہارٹ یا سفید منجریں واضح طور پر بڑھ رہی ہوں۔",
    },
    {
      en: "Leaves turn brown/yellow in patches and do not recover after checking water levels.",
      ur: "اگر پانی کی سطح درست رکھنے کے باوجود کھیت میں پیلے یا بھورے دھبے پھیل رہے ہوں۔",
    },
  ],
};
