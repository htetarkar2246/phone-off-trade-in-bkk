// iPad trade-in models and estimation definitions
export interface IPadModel {
  id: string;
  modelName: string;
  storage: string;
  connectivity: string;
  label: string;
  basePrice: number;
  maxDeduction: number;
  lcdGood: number;
  lcdFair: number;
  bodyGood: number;
  bodyFair: number;
  noBox: number;
  noCable: number;
  noAdapter: number;
  sortOrder: number;
}

export interface IPadConditionAnswers {
  lcdCondition?: 'none' | 'minor' | 'visible' | 'display_issues';
  bodyCondition?: 'none' | 'minor' | 'visible' | 'damaged';
  cameraTest?: 'good' | 'issues';
  liquidDamage?: 'white' | 'red';
  originalAdapter?: 'yes' | 'no';
  originalBox?: 'yes' | 'no';
  originalCable?: 'yes' | 'no';
  unauthorizedRepair?: 'no' | 'yes';
}

export interface IPadEstimate {
  model: IPadModel;
  estimatedValue: number;
  finalOffer?: number;
  basePrice: number;
  totalDeductions: number;
  isRejected: boolean;
  rejectionReasons: string[];
}

export function calculateIPadEstimate(
  model: IPadModel,
  answers: IPadConditionAnswers
): IPadEstimate {
  const rejectionReasons: string[] = [];

  if (answers.lcdCondition === 'display_issues') {
    rejectionReasons.push('Display Issues (LCD ပျက်စီးနေခြင်း / Touch မကောင်းခြင်း / မီးကွက်ရှိခြင်း - လက်မခံပါ)');
  }
  if (answers.bodyCondition === 'damaged') {
    rejectionReasons.push('Damaged Body (Body ကွေးနေခြင်း / ဆေးကွာခြင်း / ကွဲအက်ခြင်း / ချိုင့်ခြင်း - လက်မခံပါ)');
  }
  if (answers.cameraTest === 'issues') {
    rejectionReasons.push('Camera Function Failure (Camera တွင် ချို့ယွင်းမှုရှိပါသည် - လက်မခံပါ)');
  }
  if (answers.liquidDamage === 'red') {
    rejectionReasons.push('Liquid Damage Detected (ရေဝင်ထားဖူးခြင်းရှိပါသည် - LCI Red/Pink - လက်မခံပါ)');
  }
  if (answers.unauthorizedRepair === 'yes') {
    rejectionReasons.push('Unauthorized Repair Detected (စက်ဖွင့်ထားဖူးခြင်းရှိပါသည် - လက်မခံပါ)');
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

  if (answers.lcdCondition === 'minor') {
    rawDeductions += model.lcdGood;
  } else if (answers.lcdCondition === 'visible') {
    rawDeductions += model.lcdFair;
  }

  if (answers.bodyCondition === 'minor') {
    rawDeductions += model.bodyGood;
  } else if (answers.bodyCondition === 'visible') {
    rawDeductions += model.bodyFair;
  }

  if (answers.originalAdapter === 'no') {
    rawDeductions += model.noAdapter;
  }
  if (answers.originalBox === 'no') {
    rawDeductions += model.noBox;
  }
  if (answers.originalCable === 'no') {
    rawDeductions += model.noCable;
  }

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

export function isIPadConditionComplete(answers: IPadConditionAnswers): boolean {
  return Boolean(
    answers.lcdCondition &&
    answers.bodyCondition &&
    answers.cameraTest &&
    answers.liquidDamage &&
    answers.originalAdapter &&
    answers.originalBox &&
    answers.originalCable &&
    answers.unauthorizedRepair
  );
}

export const IPAD_MODELS: IPadModel[] = [];
