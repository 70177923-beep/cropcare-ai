import type { CropGuideData } from "../../types/cropGuide";

export const tomatoGuide: CropGuideData = {
  id: "tomato",
  route: "/guides/tomato",
  theme: {
    badgeBg: "bg-rose-50 border-rose-200",
    badgeText: "text-rose-800",
    iconBg: "bg-rose-100",
    iconText: "text-rose-800",
    borderAccent: "border-rose-200/80",
  },
  name: {
    en: "Tomato",
    ur: "ٹماٹر",
  },
  scientificName: "Solanum lycopersicum",
  season: {
    en: "Multi-season (Plains & Tunnel)",
    ur: "متعدد موسم (میدانی اور ٹنل)",
  },
  sowingWindow: {
    en: "Autumn/winter plains (nursery Aug–Oct), spring (Jan–Feb), or summer hills/tunnels",
    ur: "میدانی علاقوں میں خزاں/سردی (پنیری اگست تا اکتوبر)، بہار (جنوری تا فروری) اور پہاڑی علاقوں/ٹنل میں موسم کے مطابق",
  },
  soilType: {
    en: "Fertile, well-drained loam rich in organic matter (pH 6.0–7.0)",
    ur: "نامیاتی مادے سے بھرپور، زرخیز اور نکاسی آب والی میرا زمین (pH 6.0–7.0)",
  },
  climateNote: {
    en: "Moderate temperatures (18–28°C) favor pollination; extreme heat or frost reduces fruit set.",
    ur: "معتدل درجہ حرارت (18 تا 28 ڈگری) پھول اور پھل بننے کے لیے بہترین ہے؛ شدید گرمی یا پالا پھل کم کر دیتا ہے۔",
  },
  shortSummary: {
    en: "High-return vegetable crop requiring raised-bed drainage, steady irrigation, staking for airflow, and blight/virus vigilance.",
    ur: "زیادہ منافع بخش سبزی جس کے لیے پٹڑیوں پر نکاسی آب، متوازن آبپاشی، سہارا (اسٹیکنگ) اور جھلساؤ و وائرس سے بچاؤ اہم ہے۔",
  },
  introduction: {
    en: "Tomatoes are grown across Pakistan in open fields, low/high tunnels, and highland valleys. Because tomatoes are sensitive to humidity-driven blights, whitefly-transmitted viruses, and uneven watering, clean nursery protection and raised-bed cultivation make a decisive difference.",
    ur: "ٹماٹر پاکستان بھر میں کھلے کھیتوں، ٹنل فارمنگ اور پہاڑی وادیوں میں کاشت ہوتا ہے۔ چونکہ ٹماٹر نمی سے پھیلنے والے جھلساؤ، سفید مکھی سے پھیلنے والے وائرس اور غیر متوازن آبپاشی سے جلدی متاثر ہوتا ہے، اس لیے محفوظ پنیری اور پٹڑیوں پر کاشت نہایت مفید رہتی ہے۔",
  },
  growthStages: [
    {
      name: {
        en: "1. Protected Nursery & Transplanting",
        ur: "1۔ محفوظ پنیری اور منتقلی",
      },
      timing: {
        en: "Days 1–30 in nursery",
        ur: "پنیری کے 1 تا 30 دن",
      },
      focus: {
        en: "Raise seedlings under fine insect-proof netting to block whiteflies early; transplant onto raised beds or ridges.",
        ur: "پنیری کو شروع سے باریک جالی (انسیکٹ نیٹ) کے نیچے اگائیں تاکہ سفید مکھی نہ بیٹھے، اور پٹڑیوں پر منتقل کریں۔",
      },
    },
    {
      name: {
        en: "2. Vegetative Growth & Staking",
        ur: "2۔ پودے کی بڑھوتری اور سہارا دینا",
      },
      timing: {
        en: "Days 1–30 after transplanting",
        ur: "منتقلی کے 1 تا 30 دن",
      },
      focus: {
        en: "Provide stakes/trellising for taller varieties and keep lower leaves off wet soil to reduce blight splashing.",
        ur: "بڑھنے والی اقسام کو سہارا (اسٹیکنگ) دیں اور نچلے پتوں کو گیلی مٹی سے دور رکھیں تاکہ جھلساؤ نہ لگے۔",
      },
    },
    {
      name: {
        en: "3. Flowering & Fruit Set",
        ur: "3۔ پھول آنا اور پھل بننا",
      },
      timing: {
        en: "Days 30–55 after transplanting",
        ur: "منتقلی کے 30 تا 55 دن",
      },
      focus: {
        en: "Maintain uniform soil moisture and balanced calcium/potassium nutrition; avoid sudden dry-wet swings.",
        ur: "مٹی میں یکساں نمی اور کیلشیم و پوٹاش کا توازن رکھیں؛ اچانک خشکی اور زیادہ پانی سے بچیں۔",
      },
    },
    {
      name: {
        en: "4. Fruit Development & Ripening",
        ur: "4۔ پھل کا بڑھنا اور پکنا",
      },
      timing: {
        en: "Days 55–85 after transplanting",
        ur: "منتقلی کے 55 تا 85 دن",
      },
      focus: {
        en: "Scout fruits for borer holes and check undersides of leaves during humid spells for early or late blight.",
        ur: "پھل میں سنڈی کے سوراخ چیک کریں اور مرطوب موسم میں اگیتے و پچھیتے جھلساؤ کی علامات پر نظر رکھیں۔",
      },
    },
    {
      name: {
        en: "5. Multiple Pickings & Sanitation",
        ur: "5۔ چنائی اور کھیت کی صفائی",
      },
      timing: {
        en: "Days 80–120+",
        ur: "80 تا 120+ دن",
      },
      focus: {
        en: "Harvest carefully without bruising stems, remove rotting fruits from rows, and observe pre-harvest safety intervals.",
        ur: "پودے کو نقصان پہنچائے بغیر چنائی کریں، گلے سڑے ٹماٹر کھیت سے باہر نکالیں اور سپرے کے بعد محفوظ وقفے کا خیال رکھیں۔",
      },
    },
  ],
  waterCare: [
    {
      en: "Water consistently at the root zone (furrow or drip) and avoid wetting foliage, especially in late afternoon or evening.",
      ur: "پانی جڑوں کے قریب (کھیلوں یا ڈرپ سے) باقاعدگی سے دیں اور خاص طور پر شام کے وقت پتوں کو گیلا کرنے سے بچیں۔",
    },
    {
      en: "Irregular watering during fruit growth causes fruit cracking and blossom-end rot (dark sunken bottom spots).",
      ur: "پھل بنتے وقت پانی میں بے ترتیبی پھل پھٹنے اور پھل کے نچلے حصے کے گلنے (بلاسم اینڈ راٹ) کا سبب بنتی ہے۔",
    },
    {
      en: "Use mulching on beds to conserve moisture, keep fruit clean, and prevent soil fungi from splashing onto lower leaves.",
      ur: "پٹڑیوں پر ملچنگ کا استعمال کریں تاکہ نمی برقرار رہے، پھل صاف رہے اور مٹی کی پھپھوندی پتوں پر نہ اچھلے۔",
    },
  ],
  soilCare: [
    {
      en: "Mix well-rotted compost or farmyard manure into beds before transplanting to improve drainage and soil structure.",
      ur: "منتقلی سے پہلے اچھی طرح گلی سڑی گوبر کی کھاد یا کمپوسٹ شامل کریں تاکہ نکاسی آب اور زمین کی ساخت بہتر ہو۔",
    },
    {
      en: "Rotate tomatoes away from potatoes, chilies, eggplants, and other nightshade crops for at least 2–3 seasons.",
      ur: "کم از کم 2 تا 3 موسموں تک ٹماٹر کو آلو، مرچ اور بینگن والی زمین پر مسلسل نہ لگائیں۔",
    },
    {
      en: "Clean tools and wash hands after handling tobacco or diseased plants to avoid spreading contact viruses.",
      ur: "بیمار پودوں کو چھونے کے بعد اوزار صاف کریں اور ہاتھ دھوئیں تاکہ وائرس صحت مند پودوں میں نہ پھیلے۔",
    },
  ],
  diseasesAndPests: [
    {
      name: {
        en: "Early Blight & Late Blight",
        ur: "اگیتا اور پچھیتا جھلساؤ",
      },
      category: "disease",
      visibleSymptoms: {
        en: "Early blight causes dark concentric 'target' rings on older leaves; late blight causes fast-spreading water-soaked dark blotches on leaves, stems, and fruit during cool humid weather.",
        ur: "اگیتے جھلساؤ میں پرانے پتوں پر گول دائروں والے بھورے دھبے بنتے ہیں؛ پچھیتے جھلساؤ میں ٹھنڈے مرطوب موسم میں پتوں، تنوں اور پھل پر تیزی سے گیلے سیاہ دھبے پھیلتے ہیں۔",
      },
      prevention: {
        en: "Use wide spacing, stake plants for airflow, avoid overhead watering, remove heavily infected lower leaves cleanly, and rotate out of nightshade crops.",
        ur: "مناسب فاصلہ رکھیں، پودوں کو سہارا دیں، اوپر سے چھڑکاؤ کے بجائے کھیلوں میں پانی دیں، نیچے کے متاثرہ پتے احتیاط سے ہٹائیں اور فصلوں کا ہیر پھیر رکھیں۔",
      },
    },
    {
      name: {
        en: "Tomato Yellow Leaf Curl Virus (TYLCV)",
        ur: "ٹماٹر کا پتہ مروڑ وائرس (TYLCV)",
      },
      category: "disease",
      visibleSymptoms: {
        en: "Stunted plants with small, cupped, upward-curling yellow-edged young leaves and poor flowering/fruit set.",
        ur: "پودوں کا قد چھوٹا رہ جانا، نئے پتوں کا چھوٹا، پیلا اور اوپر کی طرف مڑا ہوا ہونا اور پھول و پھل کا کم لگنا۔",
      },
      prevention: {
        en: "Grow seedlings under whitefly-proof nursery netting, remove visibly infected young plants early, and keep surrounding weeds cleared.",
        ur: "پنیری سفید مکھی سے محفوظ جالی میں تیار کریں، شروع میں متاثر ہونے والے پودے کھیت سے نکال دیں اور اطراف کی جڑی بوٹیاں صاف رکھیں۔",
      },
    },
    {
      name: {
        en: "Tomato Fruit Borer & Whitefly",
        ur: "پھل کی سنڈی اور سفید مکھی",
      },
      category: "pest",
      visibleSymptoms: {
        en: "Circular holes bored into green or ripening tomatoes (fruit borer) or tiny white flies under leaves causing yellowing and honeydew.",
        ur: "سبز یا پکتے ٹماٹروں میں گول سوراخ (پھل کی سنڈی) یا پتوں کے نیچے سفید مکھی کا حملہ اور چپچپا مادہ۔",
      },
      prevention: {
        en: "Destroy infested dropped fruits, use yellow sticky traps in tunnels/nurseries for monitoring, and scout flower clusters weekly.",
        ur: "کیڑے لگے اور گرے ہوئے ٹماٹر کھیت سے تلف کریں، ٹنل اور پنیری میں پیلے چپچپے کارڈ لگائیں اور پھولوں کا ہفتہ وار معائنہ کریں۔",
      },
    },
  ],
  safeNextSteps: [
    {
      en: "Inspect the lower older leaves and new top shoots separately—blights usually start low while viruses show first on young tips.",
      ur: "نیچے کے پرانے پتوں اور اوپر کی نئی کونپلوں کا الگ الگ معائنہ کریں—جھلساؤ عموماً نیچے سے اور وائرس اوپر کی نئی کونپلوں سے ظاہر ہوتا ہے۔",
    },
    {
      en: "Remove and bury or bag badly blighted leaves away from the field rather than tossing them into irrigation channels.",
      ur: "زیادہ متاثرہ پتوں کو کھالوں یا نالیوں میں پھینکنے کے بجائے کھیت سے باہر محفوظ طریقے سے تلف کریں۔",
    },
    {
      en: "For vegetables picked frequently, strictly respect pre-harvest intervals on any approved product label.",
      ur: "ٹماٹر جیسی بار بار چنی جانے والی سبزی پر کسی بھی منظور شدہ دوا کے بعد کٹائی کے محفوظ وقفے پر سختی سے عمل کریں۔",
    },
  ],
  consultExpertWhen: [
    {
      en: "Dark water-soaked blight spots appear during cool, foggy, or rainy weather (late blight can devastate crops rapidly).",
      ur: "اگر ٹھنڈے، دھند یا بارش والے موسم میں گیلے سیاہ دھبے نظر آئیں کیونکہ پچھیتا جھلساؤ بہت تیزی سے فصل تباہ کر سکتا ہے۔",
    },
    {
      en: "Multiple young plants show curling, yellowing top shoots within weeks of transplanting.",
      ur: "اگر منتقلی کے چند ہفتوں میں کئی پودوں کی اوپری کونپلیں مڑنے اور پیلی پڑنے لگیں۔",
    },
    {
      en: "Plants wilt suddenly during midday heat and fail to recover overnight.",
      ur: "اگر پودے دوپہر کی گرمی میں اچانک مرجھا جائیں اور رات کو بھی بحال نہ ہوں۔",
    },
  ],
};
