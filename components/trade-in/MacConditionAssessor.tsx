"use client";

import type { MacConditionAnswers, MacModel } from "@/lib/mac-data";

interface MacConditionAssessorProps {
  selectedModel: MacModel;
  answers: MacConditionAnswers;
  showValidationErrors?: boolean;
  onSelectAnswer: <K extends keyof MacConditionAnswers>(
    key: K,
    val: MacConditionAnswers[K]
  ) => void;
}

interface QuestionCardProps {
  id: string;
  stepNumber: number;
  title: string;
  hasError?: boolean;
  children: React.ReactNode;
}

function QuestionCard({
  id,
  stepNumber,
  title,
  hasError,
  children,
}: QuestionCardProps) {
  return (
    <fieldset
      id={id}
      className={`overflow-hidden rounded-2xl border bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition ${
        hasError
          ? "border-rose-400 bg-rose-50/20 ring-2 ring-rose-500/15"
          : "border-[#e5e7eb]"
      }`}
    >
      {/* Dark Purple Gradient Header Bar matching screenshot */}
      <div className="flex items-center justify-between bg-gradient-to-r from-[#180828] via-[#2e1065] to-[#4c1d95] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-[11px] font-bold">
            {stepNumber}
          </span>
          <h3 className="text-xs font-bold sm:text-[13.5px]">{title}</h3>
        </div>
        <span
          className={`text-[11px] font-semibold ${
            hasError ? "text-rose-300" : "text-white/60"
          }`}
        >
          {hasError ? "Required" : "*"}
        </span>
      </div>

      <div className="p-4 space-y-2.5">{children}</div>
    </fieldset>
  );
}

function RadioOption({
  label,
  isSelected,
  isDanger,
  onSelect,
}: {
  label: string;
  isSelected: boolean;
  isDanger?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
        isSelected
          ? isDanger
            ? "border-rose-600 bg-gradient-to-r from-rose-950 via-rose-900 to-rose-950 text-white shadow-xs font-bold"
            : "border-[#4c1d95] bg-[#faf5ff] text-[#4c1d95] font-bold shadow-xs ring-1 ring-[#4c1d95]/20"
          : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#7c3aed]/40 hover:bg-gray-50/70"
      }`}
    >
      <span className="text-xs sm:text-[13px]">{label}</span>
      <span
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
          isSelected
            ? isDanger
              ? "border-white bg-white text-rose-900"
              : "border-[#4c1d95] bg-[#4c1d95] text-white"
            : "border-[#d1d5db] bg-white"
        }`}
      >
        {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      </span>
    </button>
  );
}

export function MacConditionAssessor({
  selectedModel,
  answers,
  showValidationErrors = false,
  onSelectAnswer,
}: MacConditionAssessorProps) {
  const cycles = answers.batteryCycles ?? 100;

  return (
    <div className="space-y-4">
      {/* Selected Model Pill Banner */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-center">
        <h2 className="font-display text-xl font-bold text-[#111827]">
          Condition
        </h2>
        <p className="mt-1 text-xs text-[#6b7280]">
          Answer all questions about your device condition
        </p>

        <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-[#e9d5ff] bg-[#faf5ff] px-4 py-2 text-xs font-bold text-[#4c1d95]">
          <span>{selectedModel.modelNo}</span>
          <span>·</span>
          <span>{selectedModel.deviceName}</span>
          <span>·</span>
          <span>{selectedModel.processor}</span>
          <span>·</span>
          <span>
            {selectedModel.memory} · {selectedModel.ssd}
          </span>
        </div>
      </div>

      {/* 1. Unauthorized Repair */}
      <QuestionCard
        id="mac-q-unauthorizedRepair"
        stepNumber={1}
        title="စက်ဖွင့်ထားဖူးခြင်းရှိမရှိ စစ်ဆေးခြင်း (Unauthorized Repair)"
        hasError={showValidationErrors && !answers.unauthorizedRepair}
      >
        <RadioOption
          label="စက်ဖွင့်ထားဖူးခြင်း မရှိပါ"
          isSelected={answers.unauthorizedRepair === "no"}
          onSelect={() => onSelectAnswer("unauthorizedRepair", "no")}
        />
        <RadioOption
          label="စက်ဖွင့်ထားဖူးခြင်း ရှိပါသည် (လက်မခံပါ)"
          isSelected={answers.unauthorizedRepair === "yes"}
          isDanger
          onSelect={() => onSelectAnswer("unauthorizedRepair", "yes")}
        />
      </QuestionCard>

      {/* 2. LCD Screen Condition */}
      <QuestionCard
        id="mac-q-lcdScreen"
        stepNumber={2}
        title="LCD Screen Condition စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.lcdScreen}
      >
        <RadioOption
          label="အစင်းရာစင်း မရှိပါ"
          isSelected={answers.lcdScreen === "none"}
          onSelect={() => onSelectAnswer("lcdScreen", "none")}
        />
        <RadioOption
          label="Screen မျက်နှာပြင်တွင် အစင်းရာစင်း အနည်းငယ်ရှိပါသည်"
          isSelected={answers.lcdScreen === "minor"}
          onSelect={() => onSelectAnswer("lcdScreen", "minor")}
        />
        <RadioOption
          label="Screen မျက်နှာပြင်တွင် အစင်းရာစင်း သိသိသာသာရှိပါသည်"
          isSelected={answers.lcdScreen === "visible"}
          onSelect={() => onSelectAnswer("lcdScreen", "visible")}
        />
        <RadioOption
          label="Display Issues (Screen ပျက်စီးနေခြင်း / Touch မကောင်းခြင်း / မီးကွက်ရှိခြင်း - လက်မခံပါ)"
          isSelected={answers.lcdScreen === "display_issues"}
          isDanger
          onSelect={() => onSelectAnswer("lcdScreen", "display_issues")}
        />
      </QuestionCard>

      {/* 3. LCD Assembly */}
      <QuestionCard
        id="mac-q-lcdAssembly"
        stepNumber={3}
        title="LCD Assembly အစင်းရာစင်း စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.lcdAssembly}
      >
        <RadioOption
          label="အစင်းရာစင်း မရှိပါ"
          isSelected={answers.lcdAssembly === "none"}
          onSelect={() => onSelectAnswer("lcdAssembly", "none")}
        />
        <RadioOption
          label="အစင်းရာစင်း အနည်းငယ်ရှိပါသည်"
          isSelected={answers.lcdAssembly === "minor"}
          onSelect={() => onSelectAnswer("lcdAssembly", "minor")}
        />
        <RadioOption
          label="အစင်းရာစင်း သိသိသာသာရှိပါသည်"
          isSelected={answers.lcdAssembly === "visible"}
          onSelect={() => onSelectAnswer("lcdAssembly", "visible")}
        />
        <RadioOption
          label="Damaged (ကွဲအက်ခြင်း / ချိုင့်ခြင်း / ဆေးကွာခြင်း - လက်မခံပါ)"
          isSelected={answers.lcdAssembly === "damaged"}
          isDanger
          onSelect={() => onSelectAnswer("lcdAssembly", "damaged")}
        />
      </QuestionCard>

      {/* 4. Trackpad */}
      <QuestionCard
        id="mac-q-trackpad"
        stepNumber={4}
        title="Trackpad အခြေအနေ စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.trackpad}
      >
        <RadioOption
          label="အစင်းရာစင်း မရှိပါ"
          isSelected={answers.trackpad === "none"}
          onSelect={() => onSelectAnswer("trackpad", "none")}
        />
        <RadioOption
          label="အစင်းရာစင်း အနည်းငယ်ရှိပါသည်"
          isSelected={answers.trackpad === "minor"}
          onSelect={() => onSelectAnswer("trackpad", "minor")}
        />
        <RadioOption
          label="အစင်းရာစင်း သိသိသာသာရှိပါသည်"
          isSelected={answers.trackpad === "visible"}
          onSelect={() => onSelectAnswer("trackpad", "visible")}
        />
        <RadioOption
          label="Damaged (ကွဲအက်ခြင်း / ချိုင့်ခြင်း / အလုပ်မလုပ်ခြင်း - လက်မခံပါ)"
          isSelected={answers.trackpad === "damaged"}
          isDanger
          onSelect={() => onSelectAnswer("trackpad", "damaged")}
        />
      </QuestionCard>

      {/* 5. Palmrest */}
      <QuestionCard
        id="mac-q-palmrest"
        stepNumber={5}
        title="Palm rest Condition စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.palmrest}
      >
        <RadioOption
          label="အစင်းရာစင်း မရှိပါ"
          isSelected={answers.palmrest === "none"}
          onSelect={() => onSelectAnswer("palmrest", "none")}
        />
        <RadioOption
          label="အစင်းရာစင်း အနည်းငယ်ရှိပါသည်"
          isSelected={answers.palmrest === "minor"}
          onSelect={() => onSelectAnswer("palmrest", "minor")}
        />
        <RadioOption
          label="အစင်းရာစင်း သိသိသာသာရှိပါသည်"
          isSelected={answers.palmrest === "visible"}
          onSelect={() => onSelectAnswer("palmrest", "visible")}
        />
        <RadioOption
          label="Damaged (ကွဲအက်ခြင်း / ချိုင့်ခြင်း - လက်မခံပါ)"
          isSelected={answers.palmrest === "damaged"}
          isDanger
          onSelect={() => onSelectAnswer("palmrest", "damaged")}
        />
      </QuestionCard>

      {/* 6. Keyboard */}
      <QuestionCard
        id="mac-q-keyboard"
        stepNumber={6}
        title="Keyboard Condition စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.keyboard}
      >
        <RadioOption
          label="အစင်းရာစင်း မရှိပါ"
          isSelected={answers.keyboard === "none"}
          onSelect={() => onSelectAnswer("keyboard", "none")}
        />
        <RadioOption
          label="အစင်းရာစင်း အနည်းငယ်ရှိပါသည်"
          isSelected={answers.keyboard === "minor"}
          onSelect={() => onSelectAnswer("keyboard", "minor")}
        />
        <RadioOption
          label="အစင်းရာစင်း သိသိသာသာရှိပါသည်"
          isSelected={answers.keyboard === "visible"}
          onSelect={() => onSelectAnswer("keyboard", "visible")}
        />
        <RadioOption
          label="Damaged (ခလုတ်မရိုက်နိုင်ခြင်း / ပျက်စီးခြင်း - လက်မခံပါ)"
          isSelected={answers.keyboard === "damaged"}
          isDanger
          onSelect={() => onSelectAnswer("keyboard", "damaged")}
        />
      </QuestionCard>

      {/* 7. Body Assembly */}
      <QuestionCard
        id="mac-q-bodyAssembly"
        stepNumber={7}
        title="Body Assembly အစင်းရာစင်း စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.bodyAssembly}
      >
        <RadioOption
          label="အစင်းရာစင်း မရှိပါ"
          isSelected={answers.bodyAssembly === "none"}
          onSelect={() => onSelectAnswer("bodyAssembly", "none")}
        />
        <RadioOption
          label="အစင်းရာစင်း အနည်းငယ်ရှိပါသည်"
          isSelected={answers.bodyAssembly === "minor"}
          onSelect={() => onSelectAnswer("bodyAssembly", "minor")}
        />
        <RadioOption
          label="အစင်းရာစင်း သိသိသာသာရှိပါသည်"
          isSelected={answers.bodyAssembly === "visible"}
          onSelect={() => onSelectAnswer("bodyAssembly", "visible")}
        />
        <RadioOption
          label="Damaged (ကွေးနေခြင်း / ဆေးကွာခြင်း / ကွဲအက်ခြင်း - လက်မခံပါ)"
          isSelected={answers.bodyAssembly === "damaged"}
          isDanger
          onSelect={() => onSelectAnswer("bodyAssembly", "damaged")}
        />
      </QuestionCard>

      {/* 8. Battery Cycle Count */}
      <QuestionCard
        id="mac-q-batteryCycles"
        stepNumber={8}
        title="Battery Cycle Count စစ်ဆေးခြင်း"
        hasError={showValidationErrors && typeof answers.batteryCycles !== "number"}
      >
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-3">
          <label
            htmlFor="mac-battery-cycles"
            className="text-xs font-semibold text-[#374151]"
          >
            Battery Cycles
          </label>
          <div className="flex items-center gap-1.5">
            <input
              id="mac-battery-cycles"
              type="number"
              min={1}
              max={2500}
              value={cycles}
              onChange={(e) =>
                onSelectAnswer(
                  "batteryCycles",
                  Math.max(1, Number(e.target.value) || 1)
                )
              }
              className="w-24 rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-right text-xs font-bold text-[#111827] focus:border-[#4c1d95] focus:outline-none"
            />
            <span className="text-xs font-medium text-[#6b7280]">cycles</span>
          </div>
        </div>
        <p className="text-[11px] text-[#6b7280]">
          Apple Menu → About This Mac → System Report → Power → Cycle Count
        </p>
      </QuestionCard>

      {/* 9. Original Box */}
      <QuestionCard
        id="mac-q-originalBox"
        stepNumber={9}
        title="Original Box ရှိ/မရှိ စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.originalBox}
      >
        <RadioOption
          label="Original Box ရှိပါသည်"
          isSelected={answers.originalBox === "yes"}
          onSelect={() => onSelectAnswer("originalBox", "yes")}
        />
        <RadioOption
          label="Original Box မရှိပါ"
          isSelected={answers.originalBox === "no"}
          onSelect={() => onSelectAnswer("originalBox", "no")}
        />
      </QuestionCard>

      {/* 10. Original Adapter */}
      <QuestionCard
        id="mac-q-originalAdapter"
        stepNumber={10}
        title="Original Adapter ရှိ/မရှိ စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.originalAdapter}
      >
        <RadioOption
          label="Original Adapter ရှိပါသည်"
          isSelected={answers.originalAdapter === "yes"}
          onSelect={() => onSelectAnswer("originalAdapter", "yes")}
        />
        <RadioOption
          label="Original Adapter မရှိပါ"
          isSelected={answers.originalAdapter === "no"}
          onSelect={() => onSelectAnswer("originalAdapter", "no")}
        />
      </QuestionCard>

      {/* 11. Original Cable */}
      <QuestionCard
        id="mac-q-originalCable"
        stepNumber={11}
        title="Original Cable ရှိ/မရှိ စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.originalCable}
      >
        <RadioOption
          label="Original Cable ရှိပါသည်"
          isSelected={answers.originalCable === "yes"}
          onSelect={() => onSelectAnswer("originalCable", "yes")}
        />
        <RadioOption
          label="Original Cable မရှိပါ"
          isSelected={answers.originalCable === "no"}
          onSelect={() => onSelectAnswer("originalCable", "no")}
        />
      </QuestionCard>
    </div>
  );
}

