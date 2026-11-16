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

export function MacConditionAssessor({
  selectedModel,
  answers,
  showValidationErrors = false,
  onSelectAnswer,
}: MacConditionAssessorProps) {
  const cycles = answers.batteryCycles ?? 200;
  const cycleStatusLabel =
    cycles < 500
      ? "Normal Condition (< 500 cycles)"
      : cycles < 1000
      ? "Fair Condition (500–999 cycles)"
      : "Service Recommended (≥ 1000 cycles)";
  const cycleGood = cycles < 1000;

  return (
    <div className="space-y-4">
      {/* Selected device pill header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e5e7eb] bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div>
          <span className="text-xs font-medium text-[#6b7280]">
            Selected Device
          </span>
          <p className="font-display text-sm font-bold text-[#111827]">
            {selectedModel.deviceName} ({selectedModel.modelNo})
          </p>
          <span className="text-[11px] text-[#6b7280]">
            {selectedModel.processor} · {selectedModel.ssd}
          </span>
        </div>
        <span className="rounded-full border border-[#e9d5ff] bg-[#faf5ff] px-3 py-1 text-xs font-semibold text-[#5b21b6]">
          Step 3 of 4
        </span>
      </div>

      {/* 1. Unauthorized Repair */}
      <QuestionBlock
        id="mac-question-unauthorizedRepair"
        title="စက်ဖွင့်ထားဖူးခြင်းရှိမရှိ စစ်ဆေးခြင်း (Unauthorized Repair)"
        subtitle="Third-party service center တွင် စက်ဖွင့်ပြုပြင်ထားခြင်း ရှိ/မရှိ"
        hasError={showValidationErrors && !answers.unauthorizedRepair}
      >
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            {
              id: "no",
              title: "စက်ဖွင့်ထားဖူးခြင်း မရှိပါ",
              description: "Never opened or repaired by third party",
            },
            {
              id: "yes",
              title: "စက်ဖွင့်ထားဖူးခြင်း ရှိပါသည်",
              description: "Opened or repaired (Reject / Ineligible)",
              isDanger: true,
            },
          ].map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={answers.unauthorizedRepair === opt.id}
              isDanger={opt.isDanger}
              onSelect={() => onSelectAnswer("unauthorizedRepair", opt.id as "no" | "yes")}
            />
          ))}
        </div>
      </QuestionBlock>

      {/* 2. LCD Condition */}
      <QuestionBlock
        id="mac-question-lcdScreen"
        title="LCD Screen Condition စစ်ဆေးခြင်း"
        subtitle="Screen မှန်သားမျက်နှာပြင်ပေါ်ရှိ အပွန်းအစင်းများ"
        hasError={showValidationErrors && !answers.lcdScreen}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း ၊ ခြစ်ရာ လုံးဝမရှိပါ (Flawless)",
            description: "No scratches, spots, or marks on display",
          },
          {
            id: "minor",
            title: "Screen မျက်နှာပြင်တွင် အပွန်းအစင်း အနည်းငယ်ရှိပါသည် (Minor scratches)",
            description: "Light hairline scratches only visible under bright light",
          },
          {
            id: "visible",
            title: "Screen မျက်နှာပြင်တွင် အပွန်းအစင်း သိသိသာသာရှိပါသည် (Heavy scratches)",
            description: "Visible surface scratches across display panel",
          },
          {
            id: "display_issues",
            title: "Display Issues (လိုင်းကျ၊ အမဲစက်၊ အလင်းကွက် သို့မဟုတ် မီးလင်းနေခြင်း - လက်မခံပါ)",
            description: "Lines, spots, discoloration or backlight failure (Reject)",
            isDanger: true,
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.lcdScreen === opt.id}
            isDanger={opt.isDanger}
            onSelect={() => onSelectAnswer("lcdScreen", opt.id as any)}
          />
        ))}
      </QuestionBlock>

      {/* 3. LCD Assembly */}
      <QuestionBlock
        id="mac-question-lcdAssembly"
        title="LCD Assembly အပြင်ဘောင် စစ်ဆေးခြင်း"
        subtitle="Screen ဘေးဘောင်နှင့် အဖုံး (Top Case) အခြေအနေ"
        hasError={showValidationErrors && !answers.lcdAssembly}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း ၊ ပဲ့ရာ ၊ ချိုင့်ရာ လုံးဝမရှိပါ (Flawless)",
            description: "No dents or chips on top lid assembly",
          },
          {
            id: "minor",
            title: "Display Outer Angle တွင် အပွန်းအစင်း အနည်းငယ်ရှိပါသည် (Minor wear)",
            description: "Small cosmetic scuffs along bezel edges",
          },
          {
            id: "visible",
            title: "Display Outer Angle တွင် ချိုင့်ရာ အနည်းငယ်ရှိပါသည် (Small dent)",
            description: "Noticeable small corner dent on display shell",
          },
          {
            id: "damaged",
            title: "Display Outer Angle တွင် ပဲ့ရာ ၊ ချိုင့်ရာ ကြီးမားစွာရှိပါသည် (Heavy dent/cracked - Reject)",
            description: "Severe dent, bend or crack (Reject)",
            isDanger: true,
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.lcdAssembly === opt.id}
            isDanger={opt.isDanger}
            onSelect={() => onSelectAnswer("lcdAssembly", opt.id as any)}
          />
        ))}
      </QuestionBlock>

      {/* 4. Trackpad Condition */}
      <QuestionBlock
        id="mac-question-trackpad"
        title="Trackpad အခြေအနေ စစ်ဆေးခြင်း"
        subtitle="Trackpad မျက်နှာပြင်နှင့် Click/Haptic အလုပ်လုပ်မှု"
        hasError={showValidationErrors && !answers.trackpad}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း ၊ ခြစ်ရာ လုံးဝမရှိပါ (Flawless)",
            description: "Smooth and fully functional click/haptic",
          },
          {
            id: "minor",
            title: "Trackpad တွင် အပွန်းအစင်း အနည်းငယ်ရှိပါသည် (Minor scratches)",
            description: "Minor superficial shine or scratch",
          },
          {
            id: "visible",
            title: "Trackpad တွင် အပွန်းအစင်း သိသိသာသာရှိပါသည် (Heavy scratches)",
            description: "Heavy wear or rough surface",
          },
          {
            id: "damaged",
            title: "Trackpad ကွဲအက် ၊ ပျက်စီး ၊ Click မရ (Damaged / Broken - Reject)",
            description: "Cracked glass or unresponsive click (Reject)",
            isDanger: true,
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.trackpad === opt.id}
            isDanger={opt.isDanger}
            onSelect={() => onSelectAnswer("trackpad", opt.id as any)}
          />
        ))}
      </QuestionBlock>

      {/* 5. Palmrest Condition */}
      <QuestionBlock
        id="mac-question-palmrest"
        title="Palmrest Condition စစ်ဆေးခြင်း"
        subtitle="Keyboard ဘေးလက်တင်နေရာ (Top Case Surface)"
        hasError={showValidationErrors && !answers.palmrest}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း ၊ ခြစ်ရာ လုံးဝမရှိပါ (Flawless)",
            description: "Clean aluminum surface with zero marks",
          },
          {
            id: "minor",
            title: "Palmrest ပေါ်တွင် အပွန်းအစင်း အနည်းငယ်ရှိပါသည် (Minor wear)",
            description: "Slight rub marks or faint scratches",
          },
          {
            id: "visible",
            title: "Palmrest ပေါ်တွင် အပွန်းအစင်း သိသိသာသာရှိပါသည် (Heavy wear)",
            description: "Noticeable discoloration or heavy scratches",
          },
          {
            id: "damaged",
            title: "Palmrest ပေါ်တွင် ချိုင့်ရာ ၊ ပဲ့ရာ ၊ ကွေးနေခြင်း (Severe damage - Reject)",
            description: "Deep dents or deformed palmrest (Reject)",
            isDanger: true,
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.palmrest === opt.id}
            isDanger={opt.isDanger}
            onSelect={() => onSelectAnswer("palmrest", opt.id as any)}
          />
        ))}
      </QuestionBlock>

      {/* 6. Keyboard Condition */}
      <QuestionBlock
        id="mac-question-keyboard"
        title="Keyboard Condition စစ်ဆေးခြင်း"
        subtitle="Keycaps အခြေအနေနှင့် ခလုတ်အားလုံး အလုပ်လုပ်မှု"
        hasError={showValidationErrors && !answers.keyboard}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း ၊ ခြစ်ရာ လုံးဝမရှိပါ (Flawless)",
            description: "All keys click crisply and backlighting works",
          },
          {
            id: "minor",
            title: "Keyboard ပေါ်တွင် စာသားပြယ်ခြင်း ၊ ပြောင်လက်ခြင်း အနည်းငယ်ရှိပါသည် (Minor wear)",
            description: "Slight key shine on frequent keys",
          },
          {
            id: "visible",
            title: "Keyboard ပေါ်တွင် စာသားပြယ်ခြင်း ၊ ပြောင်လက်ခြင်း သိသိသာသာရှိပါသည် (Heavy wear)",
            description: "Visible keycap wear or fading",
          },
          {
            id: "damaged",
            title: "Keyboard ခလုတ်မရိုက်နိုင် ၊ ပြုတ်ကျ ၊ ပျက်စီး (Broken keys - Reject)",
            description: "Stuck/missing keys or liquid sticky keys (Reject)",
            isDanger: true,
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.keyboard === opt.id}
            isDanger={opt.isDanger}
            onSelect={() => onSelectAnswer("keyboard", opt.id as any)}
          />
        ))}
      </QuestionBlock>

      {/* 7. Body Assembly */}
      <QuestionBlock
        id="mac-question-bodyAssembly"
        title="Body Assembly အောက်ခြမ်း စစ်ဆေးခြင်း"
        subtitle="MacBook အောက်ခြေအဖုံး (Bottom Cover) နှင့် ဘေးဘောင်များ"
        hasError={showValidationErrors && !answers.bodyAssembly}
      >
        {[
          {
            id: "none",
            title: "အပွန်းအစင်း ၊ ပဲ့ရာ ၊ ချိုင့်ရာ လုံးဝမရှိပါ (Flawless)",
            description: "Zero scuffs on bottom cover and edges",
          },
          {
            id: "minor",
            title: "Body Assembly အောက်ခြမ်းတွင် အပွန်းအစင်း အနည်းငယ်ရှိပါသည် (Minor scuffs)",
            description: "Small bottom scratches near rubber feet",
          },
          {
            id: "visible",
            title: "Body Assembly အောက်ခြမ်းတွင် ချိုင့်ရာ အနည်းငယ်ရှိပါသည် (Small dent)",
            description: "Visible scuffing or small shallow dent",
          },
          {
            id: "damaged",
            title: "Body Assembly အောက်ခြမ်းတွင် ပဲ့ရာ ၊ ချိုင့်ရာ ကြီးမားစွာရှိပါသည် (Severe damage - Reject)",
            description: "Large dent, deep gash, or bent body (Reject)",
            isDanger: true,
          },
        ].map((opt) => (
          <OptionCard
            key={opt.id}
            title={opt.title}
            description={opt.description}
            isSelected={answers.bodyAssembly === opt.id}
            isDanger={opt.isDanger}
            onSelect={() => onSelectAnswer("bodyAssembly", opt.id as any)}
          />
        ))}
      </QuestionBlock>

      {/* 8. Battery Cycle Count */}
      <fieldset
        id="mac-question-batteryCycles"
        className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[14.5px] font-bold text-[#111827]">
              Battery Cycle Count <span className="text-rose-500">*</span>
            </h3>
            <p className="mt-0.5 text-xs text-[#6b7280]">
              System Information → Power → Cycle Count တွင် ကြည့်ရှုထည့်သွင်းပါ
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
              min={0}
              max={3000}
              value={cycles}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                if (!Number.isNaN(parsed)) {
                  onSelectAnswer("batteryCycles", Math.max(0, parsed));
                }
              }}
              aria-label="Battery Cycle Count"
              className="w-20 rounded-lg border border-[#e5e7eb] bg-white px-2.5 py-1 text-sm font-bold text-[#111827] focus:border-[#5b21b6] focus:outline-none"
            />
            <span className="text-xs font-semibold text-[#6b7280]">cycles</span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={1500}
          value={Math.min(1500, cycles)}
          onChange={(e) => onSelectAnswer("batteryCycles", Number(e.target.value))}
          aria-label="Battery cycles slider"
          className="mt-3 w-full accent-[#4c1d95]"
        />

        <div className="mt-3 flex items-center justify-between rounded-xl border border-[#f1f2f4] bg-[#fafafa] px-4 py-2.5 text-xs">
          <span className="font-medium text-[#4b5563]">
            Battery Health Status:
          </span>
          <span
            className={`font-bold ${
              cycleGood ? "text-emerald-600" : "text-amber-600"
            }`}
          >
            {cycleStatusLabel}
          </span>
        </div>
        <p className="mt-2 text-[11px] text-[#6b7280]">
          Apple Menu → About This Mac → System Report → Power → Cycle Count
        </p>
      </fieldset>

      {/* 9. Original Box */}
      <QuestionBlock
        id="mac-question-originalBox"
        title="Original Box ပါဝင်မှု စစ်ဆေးခြင်း"
        subtitle="မူလဗူးခွံ ပါရှိခြင်း ရှိ/မရှိ"
        hasError={showValidationErrors && !answers.originalBox}
      >
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: "yes", title: "Original Box ပါရှိပါသည်", description: "Included in good condition" },
            { id: "no", title: "Original Box မပါရှိပါ", description: "Not available" },
          ].map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={answers.originalBox === opt.id}
              onSelect={() => onSelectAnswer("originalBox", opt.id as "yes" | "no")}
            />
          ))}
        </div>
      </QuestionBlock>

      {/* 10. Original Adapter */}
      <QuestionBlock
        id="mac-question-originalAdapter"
        title="Original Adapter (အားသွင်းခေါင်း) ပါဝင်မှု စစ်ဆေးခြင်း"
        subtitle="မူလ Apple Power Adapter ပါရှိခြင်း ရှိ/မရှိ"
        hasError={showValidationErrors && !answers.originalAdapter}
      >
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: "yes", title: "Original Adapter ပါရှိပါသည်", description: "Original power adapter available" },
            { id: "no", title: "Original Adapter မပါရှိပါ", description: "Not available" },
          ].map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={answers.originalAdapter === opt.id}
              onSelect={() => onSelectAnswer("originalAdapter", opt.id as "yes" | "no")}
            />
          ))}
        </div>
      </QuestionBlock>

      {/* 11. Original Cable */}
      <QuestionBlock
        id="mac-question-originalCable"
        title="Original Cable (အားသွင်းကြိုး) ပါဝင်မှု စစ်ဆေးခြင်း"
        subtitle="MagSafe 3 သို့မဟုတ် USB-C အားသွင်းကြိုး ပါရှိခြင်း ရှိ/မရှိ"
        hasError={showValidationErrors && !answers.originalCable}
      >
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { id: "yes", title: "Original Cable ပါရှိပါသည်", description: "Original charging cable available" },
            { id: "no", title: "Original Cable မပါရှိပါ", description: "Not available" },
          ].map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={answers.originalCable === opt.id}
              onSelect={() => onSelectAnswer("originalCable", opt.id as "yes" | "no")}
            />
          ))}
        </div>
      </QuestionBlock>
    </div>
  );
}
