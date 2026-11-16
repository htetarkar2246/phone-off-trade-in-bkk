"use client";

import type {
  WatchConditionAnswers,
  WatchConditionQuestionId,
  WatchModel,
} from "@/lib/watch-data";

interface WatchConditionAssessorProps {
  selectedModel: WatchModel;
  answers: WatchConditionAnswers;
  onSelectCondition: (
    questionId: WatchConditionQuestionId,
    value: string
  ) => void;
  onChangeBattery: (batteryHealth: number) => void;
  showValidationErrors?: boolean;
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
  description?: string;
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
      {description && (
        <p
          className={`mt-0.5 text-[11.5px] leading-relaxed ${
            isSelected ? "text-white/80" : "text-[#6b7280]"
          }`}
        >
          {description}
        </p>
      )}
    </button>
  );
}

export function WatchConditionAssessor({
  selectedModel,
  answers,
  onSelectCondition,
  onChangeBattery,
  showValidationErrors = false,
}: WatchConditionAssessorProps) {
  const battery = answers.batteryHealth ?? 100;
  const batteryGood = battery >= 80;
  const batteryStatusLabel =
    battery >= 96
      ? "Excellent (96%–100%)"
      : battery >= 90
      ? "Good (90%–95%)"
      : battery >= 80
      ? "Normal (80%–89%)"
      : "Service Recommended (< 80%)";

  return (
    <div className="space-y-4">
      {/* Selected device pill header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e5e7eb] bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div>
          <span className="text-xs font-medium text-[#6b7280]">
            Selected Device
          </span>
          <p className="font-display text-sm font-bold text-[#111827]">
            {selectedModel.name}
          </p>
          <span className="text-[11px] text-[#6b7280]">
            {selectedModel.caseSize} · {selectedModel.connectivity}
          </span>
        </div>
        <span className="rounded-full border border-[#e9d5ff] bg-[#faf5ff] px-3 py-1 text-xs font-semibold text-[#5b21b6]">
          Step 2 of 3
        </span>
      </div>

      {/* 1. LCD Condition */}
      <QuestionBlock
        id="condition-lcdCondition"
        title="LCD Condition"
        subtitle="Screen အခြေအနေနှင့် ထိတွေ့မှုအပိုင်း စစ်ဆေးခြင်း"
        hasError={showValidationErrors && !answers.lcdCondition}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း မရှိပါ",
            description: "မျက်နှာပြင်တွင် အစင်းရာ လုံးဝမရှိဘဲ မူလအတိုင်း ကောင်းမွန်ပါသည် (Flawless)",
          },
          {
            id: "minor",
            title: "အပွန်းအစင်း အနည်းငယ်ရှိသည်",
            description: "အလင်းရောင်အောက်တွင်သာ မြင်ရသော ပါးလွှာသည့် အစင်းရာအနည်းငယ်ရှိသည် (Minor scratches)",
          },
          {
            id: "visible",
            title: "အပွန်းအစင်း များစွာရှိသည်",
            description: "သိသာထင်ရှားသော အစင်းရာများစွာ ရှိသည် (Heavy scratches)",
          },
          {
            id: "display_issues",
            title: "Display Issue",
            description: "အစင်းကြောင်းများ၊ အမဲစက်များ၊ မီးကွက် သို့မဟုတ် Touch မကောင်းပါ (Display/Touch issues - Reject)",
            isDanger: true,
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.lcdCondition === opt.id}
            isDanger={opt.isDanger}
            onSelect={() => onSelectCondition("lcdCondition", opt.id)}
          />
        ))}
      </QuestionBlock>

      {/* 2. Body Condition */}
      <QuestionBlock
        id="condition-bodyCondition"
        title="Body Condition"
        subtitle="နာရီကိုယ်ထည်နှင့် အနောက်ခြမ်း Sensor Glass အခြေအနေ"
        hasError={showValidationErrors && !answers.bodyCondition}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း မရှိပါ",
            description: "ကိုယ်ထည်တွင် အပွန်းအစင်းနှင့် ချိုင့်ခွက်ရာ မရှိပါ (Flawless)",
          },
          {
            id: "minor",
            title: "အပွန်းအစင်း အနည်းငယ်ရှိသည်",
            description: "ကိုယ်ထည်အစွန်းများတွင် သေးငယ်သော အစင်းရာအနည်းငယ်ရှိသည် (Minor scratches)",
          },
          {
            id: "visible",
            title: "အပွန်းအစင်း များစွာရှိသည်",
            description: "ဆေးကွာခြင်း သို့မဟုတ် ထင်ရှားသော ခြစ်ရာများရှိသည် (Heavy wear)",
          },
          {
            id: "damaged",
            title: "Damaged",
            description: "ကိုယ်ထည် ကွဲအက်ခြင်း၊ ချိုင့်ဝင်ခြင်း၊ ကွေးနေခြင်း သို့မဟုတ် Sensor glass ကွဲနေသည် (Damaged - Reject)",
            isDanger: true,
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.bodyCondition === opt.id}
            isDanger={opt.isDanger}
            onSelect={() => onSelectCondition("bodyCondition", opt.id)}
          />
        ))}
      </QuestionBlock>

      {/* 3. Battery Health % */}
      <fieldset
        id="condition-batteryHealth"
        className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[14.5px] font-bold text-[#111827]">
              Battery Health % <span className="text-rose-500">*</span>
            </h3>
            <p className="mt-0.5 text-xs text-[#6b7280]">
              Apple Watch ၏ လက်ရှိ Maximum Capacity ရာခိုင်နှုန်းကို ထည့်သွင်းပါ
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <svg
              className="h-4 w-4 text-[#7c3aed]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="16" height="10" x="2" y="7" rx="2" ry="2" />
              <line x1="22" x2="22" y1="11" y2="13" />
              <line x1="6" x2="6" y1="11" y2="13" />
              <line x1="10" x2="10" y1="11" y2="13" />
            </svg>
            <input
              type="number"
              min={1}
              max={100}
              value={battery}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                if (!Number.isNaN(parsed)) {
                  onChangeBattery(Math.max(1, Math.min(100, parsed)));
                }
              }}
              aria-label="Battery Health percentage"
              className="w-16 rounded-lg border border-[#e5e7eb] bg-white px-2.5 py-1 text-sm font-bold text-[#111827] focus:border-[#5b21b6] focus:outline-none"
            />
            <span className="text-sm font-semibold text-[#6b7280]">%</span>
          </div>
        </div>

        <input
          type="range"
          min={50}
          max={100}
          value={Math.max(50, battery)}
          onChange={(e) => onChangeBattery(Number(e.target.value))}
          aria-label="Battery Health slider"
          className="mt-3 w-full accent-[#4c1d95]"
        />

        <div className="mt-3 flex items-center justify-between rounded-xl border border-[#f1f2f4] bg-[#fafafa] px-4 py-2.5 text-xs">
          <span className="font-medium text-[#4b5563]">
            Battery Health Status:
          </span>
          <span
            className={`font-bold ${
              batteryGood ? "text-emerald-600" : "text-amber-600"
            }`}
          >
            {batteryStatusLabel}
          </span>
        </div>
        <p className="mt-2 text-[11px] text-[#6b7280]">
          Settings → Battery → Battery Health
        </p>
      </fieldset>

      {/* 4. Accessories Check (Watch Band) */}
      <QuestionBlock
        id="condition-watchBand"
        title="Accessories Check (Watch Band)"
        subtitle="မူလကြိုး သို့မဟုတ် အပိုလက်ပတ်ကြိုး အခြေအနေ"
        hasError={showValidationErrors && !answers.watchBand}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း မရှိပါ",
            description: "Watch Band မူလအတိုင်း အသစ်နီးပါး သန့်ရှင်းကောင်းမွန်ပါသည်",
          },
          {
            id: "minor",
            title: "အပွန်းအစင်း အနည်းငယ်ရှိသည်",
            description: "ပုံမှန် အသုံးပြုထားသော ဟောင်းနွမ်းမှု အနည်းငယ်ရှိသည်",
          },
          {
            id: "damaged",
            title: "ပျက်စီးနေသည်",
            description: "ကြိုးပြဲနေခြင်း၊ ပျက်စီးနေခြင်း သို့မဟုတ် မပါရှိပါ",
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.watchBand === opt.id}
            onSelect={() => onSelectCondition("watchBand", opt.id)}
          />
        ))}
      </QuestionBlock>

      {/* 5. Original Cable */}
      <QuestionBlock
        id="condition-originalCable"
        title="Original Cable"
        subtitle="မူလအားသွင်းကြိုး (Magnetic Fast Charger Cable) ပါဝင်မှု"
        hasError={showValidationErrors && !answers.originalCable}
      >
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: "yes", title: "ပါရှိသည်", description: "Original Charging Cable ပါရှိပါသည်" },
            { id: "no", title: "မပါရှိပါ", description: "ကြိုးမပါရှိပါ" },
          ].map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={answers.originalCable === opt.id}
              onSelect={() => onSelectCondition("originalCable", opt.id)}
            />
          ))}
        </div>
      </QuestionBlock>

      {/* 6. Original Box */}
      <QuestionBlock
        id="condition-originalBox"
        title="Original Box"
        subtitle="မူလဗူးခွံ ပါဝင်မှု အခြေအနေ"
        hasError={showValidationErrors && !answers.originalBox}
      >
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: "yes", title: "ပါရှိသည်", description: "Original Box ပါရှိပါသည်" },
            { id: "no", title: "မပါရှိပါ", description: "ဗူးမပါရှိပါ" },
          ].map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={answers.originalBox === opt.id}
              onSelect={() => onSelectCondition("originalBox", opt.id)}
            />
          ))}
        </div>
      </QuestionBlock>
    </div>
  );
}
