"use client";

import type { IPadConditionAnswers, IPadModel } from "@/lib/ipad-data";

interface IPadConditionAssessorProps {
  selectedModel: IPadModel;
  answers: IPadConditionAnswers;
  showValidationErrors?: boolean;
  onSelectAnswer: <K extends keyof IPadConditionAnswers>(
    key: K,
    val: IPadConditionAnswers[K]
  ) => void;
}

interface QuestionBlockProps {
  id: string;
  title: string;
  subtitle?: string;
  hasError?: boolean;
  children: React.ReactNode;
}

function QuestionBlock({
  id,
  title,
  subtitle,
  hasError,
  children,
}: QuestionBlockProps) {
  return (
    <fieldset
      id={id}
      className={`rounded-2xl border p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition sm:p-6 ${
        hasError
          ? "border-rose-400 bg-rose-50/25 ring-2 ring-rose-500/15"
          : "border-[#e5e7eb] bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-[14.5px] font-bold text-[#111827]">
            {title} <span className="text-rose-500">*</span>
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-[#6b7280]">{subtitle}</p>
          )}
        </div>
        <span
          className={`shrink-0 text-[11px] font-semibold ${
            hasError ? "text-rose-600" : "text-[#9ca3af]"
          }`}
        >
          {hasError ? "This field is required" : "Required"}
        </span>
      </div>

      <div className="mt-4 space-y-2.5">{children}</div>
    </fieldset>
  );
}

function OptionCard({
  title,
  description,
  isSelected,
  isDanger,
  onSelect,
}: {
  title: string;
  description: string;
  isSelected: boolean;
  isDanger?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full cursor-pointer rounded-xl border px-4 py-3 text-left transition ${
        isSelected
          ? isDanger
            ? "border-rose-600 bg-gradient-to-r from-rose-950 via-rose-900 to-rose-950 text-white shadow-xs"
            : "border-[#3b0764] bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.24)]"
          : "border-[#e5e7eb] bg-white text-[#111827] hover:border-[#7c3aed]/40 hover:bg-[#faf5ff]"
      }`}
    >
      <div className="text-[13px] font-bold">{title}</div>
      <p
        className={`mt-0.5 text-[11.5px] leading-relaxed ${
          isSelected ? "text-white/80" : "text-[#6b7280]"
        }`}
      >
        {description}
      </p>
    </button>
  );
}

export function IPadConditionAssessor({
  selectedModel,
  answers,
  showValidationErrors = false,
  onSelectAnswer,
}: IPadConditionAssessorProps) {
  return (
    <div className="space-y-4">
      {/* Selected device pill header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e5e7eb] bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div>
          <span className="text-xs font-medium text-[#6b7280]">
            Selected Device
          </span>
          <p className="font-display text-sm font-bold text-[#111827]">
            {selectedModel.label}
          </p>
        </div>
        <span className="rounded-full border border-[#e9d5ff] bg-[#faf5ff] px-3 py-1 text-xs font-semibold text-[#5b21b6]">
          Step 2 of 3
        </span>
      </div>

      {/* 1. LCD Condition */}
      <QuestionBlock
        id="ipad-question-lcdCondition"
        title="LCD Condition"
        hasError={showValidationErrors && !answers.lcdCondition}
      >
        <OptionCard
          title="အစင်းရာစင်း မရှိပါ"
          description="LCD ပေါ်တွင် အစင်းရာစင်း မရှိပါ"
          isSelected={answers.lcdCondition === "none"}
          onSelect={() => onSelectAnswer("lcdCondition", "none")}
        />
        <OptionCard
          title="အစင်းရာစင်း အနည်းငယ်ရှိပါသည်"
          description="LCD ပေါ်တွင် အစင်းရာစင်း အနု ရှိပါသည်"
          isSelected={answers.lcdCondition === "minor"}
          onSelect={() => onSelectAnswer("lcdCondition", "minor")}
        />
        <OptionCard
          title="အစင်းရာစင်း သိသိသာသာရှိပါသည်"
          description="LCD ပေါ်တွင် အစင်းရာစင်း ထင်ရှားစွာရှိပါသည်"
          isSelected={answers.lcdCondition === "visible"}
          onSelect={() => onSelectAnswer("lcdCondition", "visible")}
        />
        <OptionCard
          title="Display Issues"
          description="LCD ပျက်စီးနေခြင်း / Touch မကောင်းခြင်း / မီးကွက်ရှိခြင်း / Important Display Message ပေါ်နေခြင်း / မူရင်းမဟုတ်ခြင်း - လက်မခံပါ"
          isSelected={answers.lcdCondition === "display_issues"}
          isDanger
          onSelect={() => onSelectAnswer("lcdCondition", "display_issues")}
        />
      </QuestionBlock>

      {/* 2. Body, Back glass, Camera lenses Condition */}
      <QuestionBlock
        id="ipad-question-bodyCondition"
        title="Body, Back glass, Camera lenses Condition"
        hasError={showValidationErrors && !answers.bodyCondition}
      >
        <OptionCard
          title="အစင်းရာစင်း မရှိပါ"
          description="Back glass, Camera lenses, Body ဘေးဘောင်, အပေါက်များ, အကွေးအကောက်, Button များတွင် အစင်းရာစင်း မရှိပါ"
          isSelected={answers.bodyCondition === "none"}
          onSelect={() => onSelectAnswer("bodyCondition", "none")}
        />
        <OptionCard
          title="အစင်းရာစင်း အနည်းငယ်ရှိပါသည်"
          description="Back glass, Camera lenses, Body ဘေးဘောင်, အပေါက်များ, အကွေးအကောက်, Button များတွင် အစင်းရာစင်း အနု ရှိပါသည်"
          isSelected={answers.bodyCondition === "minor"}
          onSelect={() => onSelectAnswer("bodyCondition", "minor")}
        />
        <OptionCard
          title="အစင်းရာစင်း သိသိသာသာရှိပါသည်"
          description="Back glass, Camera lenses, Body ဘေးဘောင်, အပေါက်များ, အကွေးအကောက်, Button များတွင် အစင်းရာစင်း ထင်ရှားစွာရှိပါသည်"
          isSelected={answers.bodyCondition === "visible"}
          onSelect={() => onSelectAnswer("bodyCondition", "visible")}
        />
        <OptionCard
          title="Damaged"
          description="Body ကွေးနေခြင်း / ဆေးကွာခြင်း / ကွဲအက်ခြင်း / ချိုင့်ခြင်း / Back Glass, Camera မှန် ကွဲအက်, အပေါက် ပိတ်ဆို့ခြင်း / Button အလုပ်မလုပ်ခြင်း - လက်မခံပါ"
          isSelected={answers.bodyCondition === "damaged"}
          isDanger
          onSelect={() => onSelectAnswer("bodyCondition", "damaged")}
        />
      </QuestionBlock>

      {/* 3. Camera Test */}
      <QuestionBlock
        id="ipad-question-cameraTest"
        title="Camera Test"
        subtitle="Main Camera နှင့် Front Camera တို့တွင် စစ်ဆေးပါ (Photo, Video, 0.5x, 1x, 2x, Flashlight, Focus စသည်တို့ကို စစ်ဆေးပါ)"
        hasError={showValidationErrors && !answers.cameraTest}
      >
        <OptionCard
          title="အားလုံး ကောင်းမွန်"
          description="Main Camera နှင့် Front Camera တို့တွင် စစ်ဆေးပြီးနောက် (Photo, Video, Zoom, Flashlight, Focus) အားလုံး ချောမွေ့စွာအလုပ်လုပ်"
          isSelected={answers.cameraTest === "good"}
          onSelect={() => onSelectAnswer("cameraTest", "good")}
        />
        <OptionCard
          title="အားလုံး ချို့ယွင်းမှုရှိ"
          description="Camera တွင် အစက်အပြောက်ရှိခြင်း သို့မဟုတ် Camera Function ချို့ယွင်းမှုတစ်ခုခုရှိခြင်း"
          isSelected={answers.cameraTest === "issues"}
          isDanger
          onSelect={() => onSelectAnswer("cameraTest", "issues")}
        />
      </QuestionBlock>

      {/* 4. Liquid Damage */}
      <QuestionBlock
        id="ipad-question-liquidDamage"
        title="ရေဝင်ထားဖူးခြင်းရှိမရှိ စစ်ဆေးခြင်း"
        subtitle="Remove SIM tray and check Liquid Contact Indicator (LCI). If it has turned red or pink, it indicates liquid damage."
        hasError={showValidationErrors && !answers.liquidDamage}
      >
        <OptionCard
          title="ရေဝင်ထားဖူးခြင်း မရှိပါ - LCI is White"
          description="The Liquid Contact Indicator is white/silver, showing no liquid exposure."
          isSelected={answers.liquidDamage === "white"}
          onSelect={() => onSelectAnswer("liquidDamage", "white")}
        />
        <OptionCard
          title="ရေဝင်ထားဖူးခြင်း ရှိပါသည် - LCI is Red/Pink"
          description="The Liquid Contact Indicator has turned red or pink, indicating liquid exposure."
          isSelected={answers.liquidDamage === "red"}
          isDanger
          onSelect={() => onSelectAnswer("liquidDamage", "red")}
        />
      </QuestionBlock>

      {/* 5. Original Adapter */}
      <QuestionBlock
        id="ipad-question-originalAdapter"
        title="Original Adapter"
        subtitle="Do you still have the original adapter? Having the original adapter helps maintain the device value."
        hasError={showValidationErrors && !answers.originalAdapter}
      >
        <OptionCard
          title="Yes - I have the original adapter"
          description="Original power adapter is available and functional."
          isSelected={answers.originalAdapter === "yes"}
          onSelect={() => onSelectAnswer("originalAdapter", "yes")}
        />
        <OptionCard
          title="No - I don't have the original adapter"
          description="Original power adapter is not available."
          isSelected={answers.originalAdapter === "no"}
          onSelect={() => onSelectAnswer("originalAdapter", "no")}
        />
      </QuestionBlock>

      {/* 6. Original Box */}
      <QuestionBlock
        id="ipad-question-originalBox"
        title="Original Box"
        subtitle="Do you still have the original box? Having the original box helps maintain the device value."
        hasError={showValidationErrors && !answers.originalBox}
      >
        <OptionCard
          title="Yes - I have the original box"
          description="Original packaging is available and in good condition."
          isSelected={answers.originalBox === "yes"}
          onSelect={() => onSelectAnswer("originalBox", "yes")}
        />
        <OptionCard
          title="No - I don't have the original box"
          description="Original packaging is not available."
          isSelected={answers.originalBox === "no"}
          onSelect={() => onSelectAnswer("originalBox", "no")}
        />
      </QuestionBlock>

      {/* 7. Original Cable */}
      <QuestionBlock
        id="ipad-question-originalCable"
        title="Original Cable"
        subtitle="Do you still have the original cable? Having the original cable helps maintain the device value."
        hasError={showValidationErrors && !answers.originalCable}
      >
        <OptionCard
          title="Yes - I have the original cable"
          description="Original charging cable is available and functional."
          isSelected={answers.originalCable === "yes"}
          onSelect={() => onSelectAnswer("originalCable", "yes")}
        />
        <OptionCard
          title="No - I don't have the original cable"
          description="Original charging cable is not available."
          isSelected={answers.originalCable === "no"}
          onSelect={() => onSelectAnswer("originalCable", "no")}
        />
      </QuestionBlock>

      {/* 8. Unauthorized Repair */}
      <QuestionBlock
        id="ipad-question-unauthorizedRepair"
        title="စက်ဖွင့်ထားဖူးခြင်းရှိမရှိ စစ်ဆေးခြင်း (Unauthorized Repair)"
        subtitle="Has this device been opened before by non-authorized repair?"
        hasError={showValidationErrors && !answers.unauthorizedRepair}
      >
        <OptionCard
          title="စက်ဖွင့်ထားဖူးခြင်း မရှိပါ"
          description="Device has never been opened or repaired by unauthorized technicians."
          isSelected={answers.unauthorizedRepair === "no"}
          onSelect={() => onSelectAnswer("unauthorizedRepair", "no")}
        />
        <OptionCard
          title="စက်ဖွင့်ထားဖူးခြင်း ရှိပါသည်"
          description="Device has been opened or repaired by non-Apple authorized service providers."
          isSelected={answers.unauthorizedRepair === "yes"}
          isDanger
          onSelect={() => onSelectAnswer("unauthorizedRepair", "yes")}
        />
      </QuestionBlock>
    </div>
  );
}

