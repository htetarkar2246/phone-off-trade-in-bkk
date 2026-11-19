// Mac trade-in models and estimation definitions
export interface MacModel {
  id: string;
  modelNo: string;
  deviceName: string;
  processor: string;
  memory: string;
  ssd: string;
  chipset: string;
  label: string;
  basePrice: number;
  maxDeduction: number;
  lcdGood: number;
  lcdFair: number;
  lcdAssemblyGood: number;
  lcdAssemblyFair: number;
  trackpadGood: number;
  trackpadFair: number;
  palmrestGood: number;
  palmrestFair: number;
  keyboardGood: number;
  keyboardFair: number;
  bodyGood: number;
  bodyFair: number;
  bodyAssemblyGood: number;
  bodyAssemblyFair: number;
  batteryGood: number;
  batteryFair: number;
  noBox: number;
  noAdapter: number;
  noCable: number;
}

export type ChipsetCategory =
  | 'M1'
  | 'M1 Pro'
  | 'M1 Max'
  | 'M1 Ultra'
  | 'M2'
  | 'M2 Pro'
  | 'M2 Max'
  | 'M2 Ultra'
  | 'M3'
  | 'M3 Pro'
  | 'M3 Max'
  | 'M3 Ultra'
  | 'M4'
  | 'M4 Pro'
  | 'M4 Max'
  | 'M5'
  | 'Intel'
  | 'Other';

export interface MacConditionAnswers {
  unauthorizedRepair?: 'no' | 'yes';
  lcdScreen?: 'none' | 'minor' | 'visible' | 'display_issues';
  lcdAssembly?: 'none' | 'minor' | 'visible' | 'damaged';
  trackpad?: 'none' | 'minor' | 'visible' | 'damaged';
  palmrest?: 'none' | 'minor' | 'visible' | 'damaged';
  keyboard?: 'none' | 'minor' | 'visible' | 'damaged';
  bodyAssembly?: 'none' | 'minor' | 'visible' | 'damaged';
  batteryCycles?: number;
  originalBox?: 'yes' | 'no';
  originalAdapter?: 'yes' | 'no';
  originalCable?: 'yes' | 'no';
}

export interface MacEstimate {
  model: MacModel;
  estimatedValue: number;
  finalOffer?: number;
  basePrice: number;
  totalDeductions: number;
  isRejected: boolean;
  rejectionReasons: string[];
}

export function calculateMacEstimate(
  model: MacModel,
  answers: MacConditionAnswers
): MacEstimate {
  const rejectionReasons: string[] = [];

  if (answers.unauthorizedRepair === 'yes') {
    rejectionReasons.push('Unauthorized repair detected (ASSP မဟုတ်သည့် အခြား Service Center တွင် ပြုပြင်ဖူးထားခြင်း - လက်မခံပါ)');
  }
  if (answers.lcdScreen === 'display_issues') {
    rejectionReasons.push('Display Issues (LCD ကွဲနေခြင်း / Important Display Message / အမဲစက် / မီးကွက်ရှိခြင်း - လက်မခံပါ)');
  }
  if (answers.lcdAssembly === 'damaged') {
    rejectionReasons.push('LCD Assembly Damaged (ကွဲအက်ခြင်း / ချိုင့်ခြင်း / ပျက်စီးခြင်း - လက်မခံပါ)');
  }
  if (answers.trackpad === 'damaged') {
    rejectionReasons.push('Trackpad Damaged (ကွဲအက်ခြင်း / အလုပ်မလုပ်ခြင်း - လက်မခံပါ)');
  }
  if (answers.palmrest === 'damaged') {
    rejectionReasons.push('Palmrest Damaged (ကွဲအက်ခြင်း / ချိုင့်ခြင်း - လက်မခံပါ)');
  }
  if (answers.keyboard === 'damaged') {
    rejectionReasons.push('Keyboard Damaged (ခလုတ်မရိုက်နိုင်ခြင်း / ပျက်စီးခြင်း - လက်မခံပါ)');
  }
  if (answers.bodyAssembly === 'damaged') {
    rejectionReasons.push('Body Assembly Damaged (ကွေးနေခြင်း / ဆေးကွာခြင်း / ကွဲအက်ခြင်း - လက်မခံပါ)');
  }

  if (rejectionReasons.length > 0) {
    return {
      model,
      estimatedValue: 0,
      basePrice: model.basePrice,
      totalDeductions: 0,
      isRejected: true,
      rejectionReasons,
    };
  }

  let rawDeductions = 0;

  if (answers.lcdScreen === 'minor') rawDeductions += model.lcdGood;
  else if (answers.lcdScreen === 'visible') rawDeductions += model.lcdFair;

  if (answers.lcdAssembly === 'minor') rawDeductions += model.lcdAssemblyGood;
  else if (answers.lcdAssembly === 'visible') rawDeductions += model.lcdAssemblyFair;

  if (answers.trackpad === 'minor') rawDeductions += model.trackpadGood;
  else if (answers.trackpad === 'visible') rawDeductions += model.trackpadFair;

  if (answers.palmrest === 'minor') rawDeductions += model.palmrestGood;
  else if (answers.palmrest === 'visible') rawDeductions += model.palmrestFair;

  if (answers.keyboard === 'minor') rawDeductions += model.keyboardGood;
  else if (answers.keyboard === 'visible') rawDeductions += model.keyboardFair;

  if (answers.bodyAssembly === 'minor') rawDeductions += model.bodyAssemblyGood;
  else if (answers.bodyAssembly === 'visible') rawDeductions += model.bodyAssemblyFair;

  const cycles = answers.batteryCycles ?? 100;
  if (cycles > 1000) {
    rawDeductions += model.batteryFair;
  } else if (cycles > 500) {
    rawDeductions += model.batteryGood;
  }

  if (answers.originalBox === 'no') rawDeductions += model.noBox;
  if (answers.originalAdapter === 'no') rawDeductions += model.noAdapter;
  if (answers.originalCable === 'no') rawDeductions += model.noCable;

  const cappedDeductions = Math.min(rawDeductions, model.maxDeduction);
  const finalPrice = Math.max(0, model.basePrice - cappedDeductions);

  return {
    model,
    estimatedValue: finalPrice,
    basePrice: model.basePrice,
    totalDeductions: cappedDeductions,
    isRejected: false,
    rejectionReasons: [],
  };
}

export function isMacConditionComplete(answers: MacConditionAnswers): boolean {
  return Boolean(
    answers.unauthorizedRepair &&
    answers.lcdScreen &&
    answers.lcdAssembly &&
    answers.trackpad &&
    answers.palmrest &&
    answers.keyboard &&
    answers.bodyAssembly &&
    typeof answers.batteryCycles === 'number' &&
    answers.originalBox &&
    answers.originalAdapter &&
    answers.originalCable
  );
}

export function getFirstMissingMacConditionId(answers: MacConditionAnswers): string | null {
  if (!answers.unauthorizedRepair) return "unauthorizedRepair";
  if (!answers.lcdScreen) return "lcdScreen";
  if (!answers.lcdAssembly) return "lcdAssembly";
  if (!answers.trackpad) return "trackpad";
  if (!answers.palmrest) return "palmrest";
  if (!answers.keyboard) return "keyboard";
  if (!answers.bodyAssembly) return "bodyAssembly";
  if (typeof answers.batteryCycles !== 'number') return "batteryCycles";
  if (!answers.originalBox) return "originalBox";
  if (!answers.originalAdapter) return "originalAdapter";
  if (!answers.originalCable) return "originalCable";
  return null;
}

export const MAC_MODELS: MacModel[] = [];
