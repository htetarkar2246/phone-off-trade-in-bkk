// Apple Watch trade-in models and estimation definitions
export interface WatchModel {
  id: string;
  name: string;
  series: string;
  caseSize: string;
  connectivity: "GPS" | "Cellular";
  basePrice: number;
  maxDeduction: number;
  batteryServiceFee: number;
  sortOrder: number;
}

export interface WatchConditionAnswers {
  lcdCondition?: "none" | "minor" | "visible" | "display_issues";
  bodyCondition?: "none" | "minor" | "visible" | "damaged";
  batteryHealth: number;
  watchBand?: "none" | "minor" | "damaged";
  originalCable?: "yes" | "no";
  originalBox?: "yes" | "no";
}

export type WatchConditionQuestionId = keyof WatchConditionAnswers;

export interface WatchEstimateItem {
  label: string;
  value: string;
  deduction: number;
}

export interface WatchEstimate {
  model: WatchModel;
  estimatedValue: number;
  basePrice: number;
  totalDeductions: number;
  cappedDeductions: number;
  isCapped: boolean;
  isRejected: boolean;
  rejectionReasons: string[];
  breakdown: WatchEstimateItem[];
}

export const WATCH_MODELS: WatchModel[] = [
  {
    id: "watch-se2-40mm-gps",
    name: "Apple Watch SE2 40mm GPS",
    series: "SE2",
    caseSize: "40mm",
    connectivity: "GPS",
    basePrice: 550000,
    maxDeduction: 250000,
    batteryServiceFee: 70000,
    sortOrder: 1,
  },
  {
    id: "watch-se2-44mm-gps",
    name: "Apple Watch SE2 44mm GPS",
    series: "SE2",
    caseSize: "44mm",
    connectivity: "GPS",
    basePrice: 650000,
    maxDeduction: 250000,
    batteryServiceFee: 70000,
    sortOrder: 2,
  },
  {
    id: "watch-s9-41mm-gps",
    name: "Apple Watch Series 9 41mm GPS",
    series: "Series 9",
    caseSize: "41mm",
    connectivity: "GPS",
    basePrice: 700000,
    maxDeduction: 250000,
    batteryServiceFee: 70000,
    sortOrder: 3,
  },
  {
    id: "watch-s9-45mm-gps",
    name: "Apple Watch Series 9 45mm GPS",
    series: "Series 9",
    caseSize: "45mm",
    connectivity: "GPS",
    basePrice: 800000,
    maxDeduction: 250000,
    batteryServiceFee: 70000,
    sortOrder: 4,
  },
  {
    id: "watch-s10-42mm-gps",
    name: "Apple Watch Series 10 42mm GPS",
    series: "Series 10",
    caseSize: "42mm",
    connectivity: "GPS",
    basePrice: 900000,
    maxDeduction: 300000,
    batteryServiceFee: 70000,
    sortOrder: 5,
  },
  {
    id: "watch-s10-46mm-gps",
    name: "Apple Watch Series 10 46mm GPS",
    series: "Series 10",
    caseSize: "46mm",
    connectivity: "GPS",
    basePrice: 1000000,
    maxDeduction: 300000,
    batteryServiceFee: 70000,
    sortOrder: 6,
  },
  {
    id: "watch-s11-42mm-gps",
    name: "Apple Watch Series 11 42mm GPS",
    series: "Series 11",
    caseSize: "42mm",
    connectivity: "GPS",
    basePrice: 1100000,
    maxDeduction: 300000,
    batteryServiceFee: 70000,
    sortOrder: 7,
  },
  {
    id: "watch-s11-46mm-gps",
    name: "Apple Watch Series 11 46mm GPS",
    series: "Series 11",
    caseSize: "46mm",
    connectivity: "GPS",
    basePrice: 1200000,
    maxDeduction: 300000,
    batteryServiceFee: 70000,
    sortOrder: 8,
  },
  {
    id: "watch-ultra-49mm-cellular",
    name: "Apple Watch Ultra 49mm Cellular",
    series: "Ultra",
    caseSize: "49mm",
    connectivity: "Cellular",
    basePrice: 1050000,
    maxDeduction: 300000,
    batteryServiceFee: 70000,
    sortOrder: 9,
  },
  {
    id: "watch-ultra2-49mm-cellular",
    name: "Apple Watch Ultra 2 49mm Cellular",
    series: "Ultra 2",
    caseSize: "49mm",
    connectivity: "Cellular",
    basePrice: 1600000,
    maxDeduction: 300000,
    batteryServiceFee: 70000,
    sortOrder: 10,
  },
];

export function calculateWatchEstimate(
  model: WatchModel,
  answers: WatchConditionAnswers
): WatchEstimate {
  const rejectionReasons: string[] = [];
  const breakdown: WatchEstimateItem[] = [];

  // Check Rejection Conditions
  if (answers.lcdCondition === "display_issues") {
    rejectionReasons.push(
      "Display Issue (Screen ပေါ်တွင် အစင်းကြောင်းများ၊ အမဲစက်များ သို့မဟုတ် Touch မကောင်းပါက လက်မခံပါ)"
    );
  }
  if (answers.bodyCondition === "damaged") {
    rejectionReasons.push(
      "Damaged Body (Body ကွဲအက်ခြင်း၊ ချိုင့်ဝင်ခြင်း၊ ကွေးနေခြင်း သို့မဟုတ် ပျက်စီးနေပါက လက်မခံပါ)"
    );
  }

  if (rejectionReasons.length > 0) {
    return {
      model,
      estimatedValue: 0,
      basePrice: model.basePrice,
      totalDeductions: 0,
      cappedDeductions: 0,
      isCapped: false,
      isRejected: true,
      rejectionReasons,
      breakdown: [],
    };
  }

  let totalDeductions = 0;

  // 1. LCD Condition
  let lcdDeduct = 0;
  let lcdLabel = "အပွန်းအစင်း မရှိပါ";
  if (answers.lcdCondition === "minor") {
    lcdDeduct = 30000;
    lcdLabel = "အပွန်းအစင်း အနည်းငယ်ရှိသည် (-30,000 MMK)";
  } else if (answers.lcdCondition === "visible") {
    lcdDeduct = 70000;
    lcdLabel = "အပွန်းအစင်း များစွာရှိသည် (-70,000 MMK)";
  }
  totalDeductions += lcdDeduct;
  breakdown.push({
    label: "LCD Condition",
    value: lcdLabel,
    deduction: lcdDeduct,
  });

  // 2. Body Condition
  let bodyDeduct = 0;
  let bodyLabel = "အပွန်းအစင်း မရှိပါ";
  if (answers.bodyCondition === "minor") {
    bodyDeduct = 25000;
    bodyLabel = "အပွန်းအစင်း အနည်းငယ်ရှိသည် (-25,000 MMK)";
  } else if (answers.bodyCondition === "visible") {
    bodyDeduct = 50000;
    bodyLabel = "အပွန်းအစင်း များစွာရှိသည် (-50,000 MMK)";
  }
  totalDeductions += bodyDeduct;
  breakdown.push({
    label: "Body Condition",
    value: bodyLabel,
    deduction: bodyDeduct,
  });

  // 3. Battery Health
  const bh = answers.batteryHealth ?? 100;
  let batteryDeduct = 0;
  let batteryLabel = `${bh}% (Good)`;
  if (bh >= 96) {
    batteryDeduct = 0;
    batteryLabel = `${bh}% (Excellent)`;
  } else if (bh >= 90) {
    batteryDeduct = 15000;
    batteryLabel = `${bh}% (-15,000 MMK)`;
  } else if (bh >= 81) {
    batteryDeduct = 35000;
    batteryLabel = `${bh}% (-35,000 MMK)`;
  } else {
    batteryDeduct = model.batteryServiceFee + 35000;
    batteryLabel = `${bh}% Service Required (-${batteryDeduct.toLocaleString()} MMK)`;
  }
  totalDeductions += batteryDeduct;
  breakdown.push({
    label: "Battery Health",
    value: batteryLabel,
    deduction: batteryDeduct,
  });

  // 4. Accessories Check (Watch Band)
  let bandDeduct = 0;
  let bandLabel = "အပွန်းအစင်း မရှိပါ";
  if (answers.watchBand === "minor") {
    bandDeduct = 15000;
    bandLabel = "အပွန်းအစင်း အနည်းငယ်ရှိသည် (-15,000 MMK)";
  } else if (answers.watchBand === "damaged") {
    bandDeduct = 30000;
    bandLabel = "ပျက်စီးနေသည် (-30,000 MMK)";
  }
  totalDeductions += bandDeduct;
  breakdown.push({
    label: "Watch Band",
    value: bandLabel,
    deduction: bandDeduct,
  });

  // 5. Original Cable
  let cableDeduct = 0;
  let cableLabel = "ပါရှိသည်";
  if (answers.originalCable === "no") {
    cableDeduct = 20000;
    cableLabel = "မပါရှိပါ (-20,000 MMK)";
  }
  totalDeductions += cableDeduct;
  breakdown.push({
    label: "Original Cable",
    value: cableLabel,
    deduction: cableDeduct,
  });

  // 6. Original Box
  let boxDeduct = 0;
  let boxLabel = "ပါရှိသည်";
  if (answers.originalBox === "no") {
    boxDeduct = 20000;
    boxLabel = "မပါရှိပါ (-20,000 MMK)";
  }
  totalDeductions += boxDeduct;
  breakdown.push({
    label: "Original Box",
    value: boxLabel,
    deduction: boxDeduct,
  });

  const isCapped = totalDeductions > model.maxDeduction;
  const cappedDeductions = isCapped ? model.maxDeduction : totalDeductions;
  const estimatedValue = Math.max(0, model.basePrice - cappedDeductions);

  return {
    model,
    estimatedValue,
    basePrice: model.basePrice,
    totalDeductions,
    cappedDeductions,
    isCapped,
    isRejected: false,
    rejectionReasons: [],
    breakdown,
  };
}

export function isWatchConditionComplete(answers: WatchConditionAnswers): boolean {
  return (
    answers.lcdCondition !== undefined &&
    answers.bodyCondition !== undefined &&
    typeof answers.batteryHealth === "number" &&
    answers.batteryHealth >= 0 &&
    answers.batteryHealth <= 100 &&
    answers.watchBand !== undefined &&
    answers.originalCable !== undefined &&
    answers.originalBox !== undefined
  );
}

export function getFirstMissingWatchConditionId(
  answers: WatchConditionAnswers
): string | null {
  if (!answers.lcdCondition) return "lcdCondition";
  if (!answers.bodyCondition) return "bodyCondition";
  if (typeof answers.batteryHealth !== "number" || isNaN(answers.batteryHealth)) {
    return "batteryHealth";
  }
  if (!answers.watchBand) return "watchBand";
  if (!answers.originalCable) return "originalCable";
  if (!answers.originalBox) return "originalBox";
  return null;
}

