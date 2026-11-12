export type CalculatorStep = 1 | 2 | 3;

export interface IPhoneModel {
  id: string;
  label: string;
  series: string;
  storage: string;
  baseValue: number;
}

export type ConditionQuestionId =
  | "ceirStatus"
  | "lcdCondition"
  | "bodyCondition"
  | "cameraTest"
  | "waterDamage"
  | "originalBox"
  | "originalCable"
  | "unauthorizedRepair"
  | "deviceFunction";

export interface ConditionOption {
  value: string;
  label: string;
  description: string;
  multiplier: number;
}

export interface ConditionQuestion {
  id: ConditionQuestionId;
  title: string;
  subtitle: string;
  link?: { label: string; href: string };
  options: ConditionOption[];
}

export interface ConditionAnswers {
  ceirStatus?: string;
  lcdCondition?: string;
  bodyCondition?: string;
  batteryHealth?: number;
  cameraTest?: string;
  waterDamage?: string;
  originalBox?: string;
  originalCable?: string;
  unauthorizedRepair?: string;
  deviceFunction?: string;
}

export interface TradeUpModel {
  id: string;
  label: string;
  priceMmk: number;
}

export interface TradeInEstimate {
  model: IPhoneModel;
  estimatedValue: number;
  minEstimate: number;
  maxEstimate: number;
  conditionGrade: "Excellent" | "Good" | "Fair" | "Needs Repair";
  summaryItems: Array<{
    questionTitle: string;
    selectedLabel: string;
  }>;
}

export function formatMmk(amount: number): string {
  return `${amount.toLocaleString("en-US")} MMK`;
}

export const TRADE_UP_MODELS: TradeUpModel[] = [
  { id: "new-18-pm-2tb", label: "iPhone 18 Pro Max 2TB", priceMmk: 14485000 },
  { id: "new-18-p-2tb", label: "iPhone 18 Pro 2TB", priceMmk: 13985000 },
  { id: "new-18-pm-1tb", label: "iPhone 18 Pro Max 1TB", priceMmk: 11485000 },
  { id: "new-18-p-1tb", label: "iPhone 18 Pro 1TB", priceMmk: 10885000 },
  { id: "new-18-pm-512", label: "iPhone 18 Pro Max 512GB", priceMmk: 9385000 },
  { id: "new-18-p-512", label: "iPhone 18 Pro 512GB", priceMmk: 8885000 },
  { id: "new-18-pm-256", label: "iPhone 18 Pro Max 256GB", priceMmk: 8285000 },
  { id: "new-18-p-256", label: "iPhone 18 Pro 256GB", priceMmk: 7785000 },
  { id: "new-17-pm-512", label: "iPhone 17 Pro Max 512GB", priceMmk: 7450000 },
  { id: "new-17-pm-256", label: "iPhone 17 Pro Max 256GB", priceMmk: 6650000 },
  { id: "new-17-p-256", label: "iPhone 17 Pro 256GB", priceMmk: 6150000 },
  { id: "new-17-256", label: "iPhone 17 256GB", priceMmk: 4850000 },
  { id: "new-17-128", label: "iPhone 17 128GB", priceMmk: 4350000 },
  { id: "new-16-pm-256", label: "iPhone 16 Pro Max 256GB", priceMmk: 5450000 },
  { id: "new-16-p-256", label: "iPhone 16 Pro 256GB", priceMmk: 4950000 },
  { id: "new-16-128", label: "iPhone 16 128GB", priceMmk: 3650000 },
];

export const DEVICE_FUNCTION_CHECKS = [
  "Face ID / Touch ID",
  "Charging Port",
  "Speakers & Microphone",
  "Side & Volume Buttons",
  "Wi-Fi & Bluetooth",
  "Vibration / Haptic",
  "True Tone Display",
  "SIM / Cellular Signal",
];

export const IPHONE_MODELS: IPhoneModel[] = [
  // iPhone 11 series (MMK base trade-in values)
  { id: "iphone-11-64", label: "iPhone 11 64GB", series: "iPhone 11", storage: "64GB", baseValue: 900000 },
  { id: "iphone-11-128", label: "iPhone 11 128GB", series: "iPhone 11", storage: "128GB", baseValue: 1000000 },
  { id: "iphone-11-256", label: "iPhone 11 256GB", series: "iPhone 11", storage: "256GB", baseValue: 1100000 },
  { id: "iphone-11-pro-64", label: "iPhone 11 Pro 64GB", series: "iPhone 11 Pro", storage: "64GB", baseValue: 1150000 },
  { id: "iphone-11-pro-256", label: "iPhone 11 Pro 256GB", series: "iPhone 11 Pro", storage: "256GB", baseValue: 1300000 },
  { id: "iphone-11-pro-512", label: "iPhone 11 Pro 512GB", series: "iPhone 11 Pro", storage: "512GB", baseValue: 1400000 },
  { id: "iphone-11-pro-max-64", label: "iPhone 11 Pro Max 64GB", series: "iPhone 11 Pro Max", storage: "64GB", baseValue: 1350000 },
  { id: "iphone-11-pro-max-256", label: "iPhone 11 Pro Max 256GB", series: "iPhone 11 Pro Max", storage: "256GB", baseValue: 1500000 },
  { id: "iphone-11-pro-max-512", label: "iPhone 11 Pro Max 512GB", series: "iPhone 11 Pro Max", storage: "512GB", baseValue: 1620000 },

  // iPhone 12 series
  { id: "iphone-12-64", label: "iPhone 12 64GB", series: "iPhone 12", storage: "64GB", baseValue: 1200000 },
  { id: "iphone-12-128", label: "iPhone 12 128GB", series: "iPhone 12", storage: "128GB", baseValue: 1320000 },
  { id: "iphone-12-256", label: "iPhone 12 256GB", series: "iPhone 12", storage: "256GB", baseValue: 1450000 },
  { id: "iphone-12-mini-64", label: "iPhone 12 mini 64GB", series: "iPhone 12 mini", storage: "64GB", baseValue: 1000000 },
  { id: "iphone-12-mini-128", label: "iPhone 12 mini 128GB", series: "iPhone 12 mini", storage: "128GB", baseValue: 1120000 },
  { id: "iphone-12-mini-256", label: "iPhone 12 mini 256GB", series: "iPhone 12 mini", storage: "256GB", baseValue: 1220000 },
  { id: "iphone-12-pro-128", label: "iPhone 12 Pro 128GB", series: "iPhone 12 Pro", storage: "128GB", baseValue: 1650000 },
  { id: "iphone-12-pro-256", label: "iPhone 12 Pro 256GB", series: "iPhone 12 Pro", storage: "256GB", baseValue: 1800000 },
  { id: "iphone-12-pro-512", label: "iPhone 12 Pro 512GB", series: "iPhone 12 Pro", storage: "512GB", baseValue: 1950000 },
  { id: "iphone-12-pro-max-128", label: "iPhone 12 Pro Max 128GB", series: "iPhone 12 Pro Max", storage: "128GB", baseValue: 1950000 },
  { id: "iphone-12-pro-max-256", label: "iPhone 12 Pro Max 256GB", series: "iPhone 12 Pro Max", storage: "256GB", baseValue: 2100000 },
  { id: "iphone-12-pro-max-512", label: "iPhone 12 Pro Max 512GB", series: "iPhone 12 Pro Max", storage: "512GB", baseValue: 2250000 },

  // iPhone 13 series
  { id: "iphone-13-128", label: "iPhone 13 128GB", series: "iPhone 13", storage: "128GB", baseValue: 1700000 },
  { id: "iphone-13-256", label: "iPhone 13 256GB", series: "iPhone 13", storage: "256GB", baseValue: 1850000 },
  { id: "iphone-13-512", label: "iPhone 13 512GB", series: "iPhone 13", storage: "512GB", baseValue: 2000000 },
  { id: "iphone-13-mini-128", label: "iPhone 13 mini 128GB", series: "iPhone 13 mini", storage: "128GB", baseValue: 1450000 },
  { id: "iphone-13-mini-256", label: "iPhone 13 mini 256GB", series: "iPhone 13 mini", storage: "256GB", baseValue: 1600000 },
  { id: "iphone-13-mini-512", label: "iPhone 13 mini 512GB", series: "iPhone 13 mini", storage: "512GB", baseValue: 1750000 },
  { id: "iphone-13-pro-128", label: "iPhone 13 Pro 128GB", series: "iPhone 13 Pro", storage: "128GB", baseValue: 2150000 },
  { id: "iphone-13-pro-256", label: "iPhone 13 Pro 256GB", series: "iPhone 13 Pro", storage: "256GB", baseValue: 2320000 },
  { id: "iphone-13-pro-512", label: "iPhone 13 Pro 512GB", series: "iPhone 13 Pro", storage: "512GB", baseValue: 2500000 },
  { id: "iphone-13-pro-max-128", label: "iPhone 13 Pro Max 128GB", series: "iPhone 13 Pro Max", storage: "128GB", baseValue: 2550000 },
  { id: "iphone-13-pro-max-256", label: "iPhone 13 Pro Max 256GB", series: "iPhone 13 Pro Max", storage: "256GB", baseValue: 2750000 },
  { id: "iphone-13-pro-max-512", label: "iPhone 13 Pro Max 512GB", series: "iPhone 13 Pro Max", storage: "512GB", baseValue: 2950000 },

  // iPhone 14 series
  { id: "iphone-14-128", label: "iPhone 14 128GB", series: "iPhone 14", storage: "128GB", baseValue: 2100000 },
  { id: "iphone-14-256", label: "iPhone 14 256GB", series: "iPhone 14", storage: "256GB", baseValue: 2280000 },
  { id: "iphone-14-512", label: "iPhone 14 512GB", series: "iPhone 14", storage: "512GB", baseValue: 2480000 },
  { id: "iphone-14-plus-128", label: "iPhone 14 Plus 128GB", series: "iPhone 14 Plus", storage: "128GB", baseValue: 2300000 },
  { id: "iphone-14-plus-256", label: "iPhone 14 Plus 256GB", series: "iPhone 14 Plus", storage: "256GB", baseValue: 2480000 },
  { id: "iphone-14-plus-512", label: "iPhone 14 Plus 512GB", series: "iPhone 14 Plus", storage: "512GB", baseValue: 2680000 },
  { id: "iphone-14-pro-128", label: "iPhone 14 Pro 128GB", series: "iPhone 14 Pro", storage: "128GB", baseValue: 2800000 },
  { id: "iphone-14-pro-256", label: "iPhone 14 Pro 256GB", series: "iPhone 14 Pro", storage: "256GB", baseValue: 3000000 },
  { id: "iphone-14-pro-512", label: "iPhone 14 Pro 512GB", series: "iPhone 14 Pro", storage: "512GB", baseValue: 3250000 },
  { id: "iphone-14-pro-max-128", label: "iPhone 14 Pro Max 128GB", series: "iPhone 14 Pro Max", storage: "128GB", baseValue: 3200000 },
  { id: "iphone-14-pro-max-256", label: "iPhone 14 Pro Max 256GB", series: "iPhone 14 Pro Max", storage: "256GB", baseValue: 3450000 },
  { id: "iphone-14-pro-max-512", label: "iPhone 14 Pro Max 512GB", series: "iPhone 14 Pro Max", storage: "512GB", baseValue: 3700000 },

  // iPhone 15 series
  { id: "iphone-15-128", label: "iPhone 15 128GB", series: "iPhone 15", storage: "128GB", baseValue: 2800000 },
  { id: "iphone-15-256", label: "iPhone 15 256GB", series: "iPhone 15", storage: "256GB", baseValue: 3000000 },
  { id: "iphone-15-512", label: "iPhone 15 512GB", series: "iPhone 15", storage: "512GB", baseValue: 3250000 },
  { id: "iphone-15-plus-128", label: "iPhone 15 Plus 128GB", series: "iPhone 15 Plus", storage: "128GB", baseValue: 3050000 },
  { id: "iphone-15-plus-256", label: "iPhone 15 Plus 256GB", series: "iPhone 15 Plus", storage: "256GB", baseValue: 3250000 },
  { id: "iphone-15-plus-512", label: "iPhone 15 Plus 512GB", series: "iPhone 15 Plus", storage: "512GB", baseValue: 3500000 },
  { id: "iphone-15-pro-128", label: "iPhone 15 Pro 128GB", series: "iPhone 15 Pro", storage: "128GB", baseValue: 3650000 },
  { id: "iphone-15-pro-256", label: "iPhone 15 Pro 256GB", series: "iPhone 15 Pro", storage: "256GB", baseValue: 3900000 },
  { id: "iphone-15-pro-512", label: "iPhone 15 Pro 512GB", series: "iPhone 15 Pro", storage: "512GB", baseValue: 4200000 },
  { id: "iphone-15-pro-max-256", label: "iPhone 15 Pro Max 256GB", series: "iPhone 15 Pro Max", storage: "256GB", baseValue: 4300000 },
  { id: "iphone-15-pro-max-512", label: "iPhone 15 Pro Max 512GB", series: "iPhone 15 Pro Max", storage: "512GB", baseValue: 4600000 },
  { id: "iphone-15-pro-max-1tb", label: "iPhone 15 Pro Max 1TB", series: "iPhone 15 Pro Max", storage: "1TB", baseValue: 4950000 },

  // iPhone 16 series
  { id: "iphone-16-128", label: "iPhone 16 128GB", series: "iPhone 16", storage: "128GB", baseValue: 3500000 },
  { id: "iphone-16-256", label: "iPhone 16 256GB", series: "iPhone 16", storage: "256GB", baseValue: 3750000 },
  { id: "iphone-16-512", label: "iPhone 16 512GB", series: "iPhone 16", storage: "512GB", baseValue: 4050000 },
  { id: "iphone-16-plus-128", label: "iPhone 16 Plus 128GB", series: "iPhone 16 Plus", storage: "128GB", baseValue: 3800000 },
  { id: "iphone-16-plus-256", label: "iPhone 16 Plus 256GB", series: "iPhone 16 Plus", storage: "256GB", baseValue: 4050000 },
  { id: "iphone-16-plus-512", label: "iPhone 16 Plus 512GB", series: "iPhone 16 Plus", storage: "512GB", baseValue: 4350000 },
  { id: "iphone-16-pro-128", label: "iPhone 16 Pro 128GB", series: "iPhone 16 Pro", storage: "128GB", baseValue: 4450000 },
  { id: "iphone-16-pro-256", label: "iPhone 16 Pro 256GB", series: "iPhone 16 Pro", storage: "256GB", baseValue: 4750000 },
  { id: "iphone-16-pro-512", label: "iPhone 16 Pro 512GB", series: "iPhone 16 Pro", storage: "512GB", baseValue: 5050000 },
  { id: "iphone-16-pro-max-256", label: "iPhone 16 Pro Max 256GB", series: "iPhone 16 Pro Max", storage: "256GB", baseValue: 5150000 },
  { id: "iphone-16-pro-max-512", label: "iPhone 16 Pro Max 512GB", series: "iPhone 16 Pro Max", storage: "512GB", baseValue: 5500000 },
  { id: "iphone-16-pro-max-1tb", label: "iPhone 16 Pro Max 1TB", series: "iPhone 16 Pro Max", storage: "1TB", baseValue: 5850000 },

  // iPhone 17 series
  { id: "iphone-17-128", label: "iPhone 17 128GB", series: "iPhone 17", storage: "128GB", baseValue: 4100000 },
  { id: "iphone-17-256", label: "iPhone 17 256GB", series: "iPhone 17", storage: "256GB", baseValue: 4400000 },
  { id: "iphone-17-512", label: "iPhone 17 512GB", series: "iPhone 17", storage: "512GB", baseValue: 4700000 },
  { id: "iphone-17-pro-256", label: "iPhone 17 Pro 256GB", series: "iPhone 17 Pro", storage: "256GB", baseValue: 5300000 },
  { id: "iphone-17-pro-512", label: "iPhone 17 Pro 512GB", series: "iPhone 17 Pro", storage: "512GB", baseValue: 5650000 },
  { id: "iphone-17-pro-max-256", label: "iPhone 17 Pro Max 256GB", series: "iPhone 17 Pro Max", storage: "256GB", baseValue: 5800000 },
  { id: "iphone-17-pro-max-512", label: "iPhone 17 Pro Max 512GB", series: "iPhone 17 Pro Max", storage: "512GB", baseValue: 6200000 },
  { id: "iphone-17-pro-max-1tb", label: "iPhone 17 Pro Max 1TB", series: "iPhone 17 Pro Max", storage: "1TB", baseValue: 6600000 },
];

export const CEIR_QUESTION: ConditionQuestion = {
  id: "ceirStatus",
  title: "CEIR Status",
  subtitle: "Check at",
  link: { label: "https://ceir.e-gov.mm", href: "https://ceir.e-gov.mm" },
  options: [
    {
      value: "unpaid",
      label: "CEIR Unpaid",
      description: "IMEI tax has not been paid in the CEIR system.",
      multiplier: 0.9,
    },
    {
      value: "paid",
      label: "CEIR Tax Paid",
      description: "Both SIM / IMEI entries are tax-paid in CEIR.",
      multiplier: 1,
    },
    {
      value: "one-sim",
      label: "Only One SIM Tax Paid",
      description: "Only one IMEI/SIM slot is registered as tax-paid.",
      multiplier: 0.95,
    },
  ],
};

export const LCD_QUESTION: ConditionQuestion = {
  id: "lcdCondition",
  title: "LCD Condition",
  subtitle: "မှန်သားပြင် အခြေအနေကို ရွေးချယ်ပါ",
  options: [
    {
      value: "flawless",
      label: "အနာအဆာ မရှိပါ",
      description: "No scratches, dead pixels, or display discoloration.",
      multiplier: 1,
    },
    {
      value: "minor-scratches",
      label: "အနည်းငယ် အစင်းရာရှိ",
      description: "Light surface micro-scratches visible under bright light.",
      multiplier: 0.9,
    },
    {
      value: "heavy-scratches",
      label: "အစင်းရာများ / ထိခိုက်မှုရှိ",
      description: "Deep scratches or noticeable glass wear.",
      multiplier: 0.78,
    },
    {
      value: "display-issues",
      label: "Display Issues",
      description: "Cracked glass, lines, dead pixels, burn-in, or touch issues.",
      multiplier: 0.5,
    },
  ],
};

export const BODY_QUESTION: ConditionQuestion = {
  id: "bodyCondition",
  title: "Body, Backglass, Camera lenses Condition",
  subtitle: "ကိုယ်ထည်၊ နောက်မှန်နှင့် ကင်မရာမှန် အခြေအနေကို ရွေးချယ်ပါ",
  options: [
    {
      value: "flawless",
      label: "အနာအဆာ မရှိပါ",
      description: "Clean housing, frame, back glass, and camera lenses with no marks.",
      multiplier: 1,
    },
    {
      value: "minor-wear",
      label: "အနည်းငယ် အစင်းရာ / ပွန်းပဲ့မှုရှိ",
      description: "Minor scuffs or faint marks on the frame or back glass.",
      multiplier: 0.92,
    },
    {
      value: "heavy-wear",
      label: "အစင်းရာ / ထိခိုက်မှုများရှိ",
      description: "Visible dents, chips, or heavy wear on frame or corners.",
      multiplier: 0.8,
    },
    {
      value: "damages",
      label: "Damages",
      description: "Cracked back glass, bent frame, or broken camera lens glass.",
      multiplier: 0.6,
    },
  ],
};

export const CAMERA_TEST_QUESTION: ConditionQuestion = {
  id: "cameraTest",
  title: "Camera Test",
  subtitle: "ကင်မရာ အဖြူရောင်နောက်ခံတွင် Spot / Dust / Color Issue စစ်ဆေးပါ",
  options: [
    {
      value: "perfect",
      label: "ကင်မရာ အကောင်းဆုံး အခြေအနေ",
      description: "Clean focus and clear image with no spots, dust, or discoloration.",
      multiplier: 1,
    },
    {
      value: "spot-dust",
      label: "Camera တွင် Spot / Dust ပါရှိသည်",
      description: "Minor dust specks or faint spots visible on white background.",
      multiplier: 0.85,
    },
    {
      value: "camera-issue",
      label: "Camera Error / Focus Issue",
      description: "Camera fails to focus, shakes, or shows black/blank feed.",
      multiplier: 0.65,
    },
  ],
};

export const WATER_DAMAGE_QUESTION: ConditionQuestion = {
  id: "waterDamage",
  title: "ရေဝင်ထားခြင်း ရှိမရှိ စစ်ဆေးခြင်း",
  subtitle: "Check SIM tray liquid indicator and lens condensation.",
  options: [
    {
      value: "none",
      label: "ရေဝင်ထားခြင်း မရှိပါ",
      description: "No liquid exposure or moisture signs.",
      multiplier: 1,
    },
    {
      value: "damaged",
      label: "ရေဝင်ထားခြင်း ရှိပါသည်",
      description: "Liquid contact indicator triggered or moisture inside.",
      multiplier: 0.55,
    },
  ],
};

export const ORIGINAL_BOX_QUESTION: ConditionQuestion = {
  id: "originalBox",
  title: "Original Box",
  subtitle: "Include matching IMEI original box if available.",
  options: [
    {
      value: "yes",
      label: "Yes - Original Box Included",
      description: "Matching Apple retail box included.",
      multiplier: 1,
    },
    {
      value: "no",
      label: "No - Original Box Not Included",
      description: "Device only without original box.",
      multiplier: 0.96,
    },
  ],
};

export const ORIGINAL_CABLE_QUESTION: ConditionQuestion = {
  id: "originalCable",
  title: "Original Cable",
  subtitle: "Include original Apple USB-C / Lightning cable if available.",
  options: [
    {
      value: "yes",
      label: "Yes - Original Cable Included",
      description: "Original working Apple charging cable included.",
      multiplier: 1,
    },
    {
      value: "no",
      label: "No - Original Cable Not Included",
      description: "Original charging cable unavailable.",
      multiplier: 0.98,
    },
  ],
};

export const REPAIR_QUESTION: ConditionQuestion = {
  id: "unauthorizedRepair",
  title: "တစ်စုံတစ်ရာ ပြုပြင်ထားခြင်း ရှိမရှိ (Unauthorized Repair)",
  subtitle: "Check Settings → General → About for Parts and Service History.",
  options: [
    {
      value: "none",
      label: "ပြုပြင်ထားခြင်း မရှိပါ",
      description: "All original factory parts; never opened or repaired.",
      multiplier: 1,
    },
    {
      value: "repaired",
      label: "ပြုပြင်ထားခြင်း ရှိပါသည်",
      description: "Previously opened or serviced (official genuine parts only).",
      multiplier: 0.85,
    },
  ],
};

export const DEVICE_FUNCTION_QUESTION: ConditionQuestion = {
  id: "deviceFunction",
  title: "Device Function စစ်ဆေးခြင်း",
  subtitle: "Verify all core hardware functions operate normally.",
  options: [
    {
      value: "all-working",
      label: "All Functions Work Perfectly",
      description: "Every listed hardware feature works without issue.",
      multiplier: 1,
    },
    {
      value: "issues",
      label: "Some Functions Have Issues",
      description: "One or more hardware features do not work properly.",
      multiplier: 0.65,
    },
  ],
};

export const CONDITION_QUESTIONS: ConditionQuestion[] = [
  CEIR_QUESTION,
  LCD_QUESTION,
  BODY_QUESTION,
  CAMERA_TEST_QUESTION,
  WATER_DAMAGE_QUESTION,
  ORIGINAL_BOX_QUESTION,
  ORIGINAL_CABLE_QUESTION,
  REPAIR_QUESTION,
  DEVICE_FUNCTION_QUESTION,
];

export function isConditionComplete(answers: ConditionAnswers): boolean {
  const batteryValid =
    typeof answers.batteryHealth === "number" &&
    answers.batteryHealth >= 1 &&
    answers.batteryHealth <= 100;

  return (
    batteryValid &&
    CONDITION_QUESTIONS.every((question) => Boolean(answers[question.id]))
  );
}

export function calculateEstimate(
  model: IPhoneModel,
  answers: ConditionAnswers
): TradeInEstimate {
  let combinedMultiplier = 1;
  const summaryItems: TradeInEstimate["summaryItems"] = [];

  for (const question of CONDITION_QUESTIONS) {
    if (question.id === "cameraTest") {
      const battery = answers.batteryHealth ?? 100;
      const batteryMultiplier =
        battery >= 85 ? 1 : battery >= 80 ? 0.94 : 0.86;
      combinedMultiplier *= batteryMultiplier;
      summaryItems.push({
        questionTitle: "Battery Health %",
        selectedLabel: `${battery}%`,
      });
    }

    const selectedValue = answers[question.id];
    const matchedOption =
      question.options.find((opt) => opt.value === selectedValue) ??
      question.options[0];
    combinedMultiplier *= matchedOption.multiplier;
    summaryItems.push({
      questionTitle: question.title,
      selectedLabel: matchedOption.label,
    });
  }

  const rawValue = Math.round((model.baseValue * combinedMultiplier) / 5000) * 5000;
  const estimatedValue = Math.max(100000, rawValue);
  const spread = Math.max(25000, Math.round((estimatedValue * 0.05) / 5000) * 5000);

  let conditionGrade: TradeInEstimate["conditionGrade"] = "Needs Repair";
  if (combinedMultiplier >= 0.9) {
    conditionGrade = "Excellent";
  } else if (combinedMultiplier >= 0.75) {
    conditionGrade = "Good";
  } else if (combinedMultiplier >= 0.52) {
    conditionGrade = "Fair";
  }

  return {
    model,
    estimatedValue,
    minEstimate: Math.max(50000, estimatedValue - spread),
    maxEstimate: estimatedValue + spread,
    conditionGrade,
    summaryItems,
  };
}
