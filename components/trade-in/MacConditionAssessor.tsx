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
  number: number;
  title: string;
  subtitle?: string;
  hasError?: boolean;
  children: React.ReactNode;
}

function QuestionBlock({
  id,
  number,
  title,
  subtitle,
  hasError,
  children,
}: QuestionBlockProps) {
  return (
    <fieldset
      id={id}
      className={`rounded-2xl border bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition ${
        hasError
          ? "border-rose-400 bg-rose-50/20 ring-2 ring-rose-500/15"
          : "border-[#e5e7eb]"
      }`}
    >
      {/* Dark Purple Gradient Header Banner matching screenshot */}
      <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#1e1b4b] via-[#3b0764] to-[#1e1b4b] px-4 py-3 text-white shadow-xs">
        <span className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white">
          {number}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-xs sm:text-[13.5px] font-bold text-white">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-[11px] text-purple-200/80">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="mt-3.5 space-y-2.5">{children}</div>
    </fieldset>
  );
}

function OptionCard({
  title,
  description,
  isSelected,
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
      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 sm:py-3.5 text-left transition bg-white ${
        isSelected
          ? "border-[#7c3aed] bg-[#faf5ff]/50 shadow-xs ring-1 ring-[#7c3aed]"
          : "border-[#e5e7eb] hover:border-[#7c3aed]/50 hover:bg-[#faf5ff]/20"
      }`}
    >
      {/* Radio circle matching screenshot */}
      <div
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition ${
          isSelected
            ? "border-[#7c3aed] bg-[#7c3aed]"
            : "border-[#cbd5e1] bg-white"
        }`}
      >
        {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-xs sm:text-[13px] font-medium text-[#111827]">
          {title}
        </div>
        {description && (
          <p className="mt-0.5 text-[11px] text-[#6b7280]">{description}</p>
        )}
      </div>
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

  // Calculate answered count out of 10 condition questions
  const answeredKeys = [
    answers.unauthorizedRepair,
    answers.lcdScreen,
    answers.lcdAssembly,
    answers.trackpad,
    answers.palmrest,
    answers.keyboard,
    answers.bodyAssembly,
    answers.batteryCycles,
    answers.originalBox,
    answers.originalAdapter,
    answers.originalCable,
  ];
  const answeredCount = answeredKeys.filter((v) => v !== undefined).length;
  const totalCount = answeredKeys.length;

  const storageDisplay =
    [selectedModel.memory, selectedModel.ssd].filter(Boolean).join(" - ") ||
    "8GB - 256GB";

  return (
    <div className="space-y-6">
      {/* Top Header & Selected device pill matching screenshot */}
      <div className="text-center">
        <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-[#111827]">
          Condition
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#6b7280]">
          Answer few questions about your device condition
        </p>

        {/* Purple gradient device badge matching screenshot */}
        <div className="mx-auto mt-4 max-w-[440px] rounded-xl border border-[#e9d5ff] bg-[#faf5ff] p-3 text-center shadow-xs">
          <p className="text-xs sm:text-sm font-bold text-[#6d28d9]">
            {selectedModel.modelNo || "A2337"} - {selectedModel.deviceName}
          </p>
          <p className="mt-0.5 text-[11px] sm:text-xs text-[#7c3aed]">
            {selectedModel.processor || `${selectedModel.chipset} chip`} |{" "}
            {storageDisplay}
          </p>
        </div>

        <div className="mx-auto mt-4 flex max-w-[860px] items-center justify-between text-xs px-1">
          <span className="text-[#9ca3af]">* Required</span>
          <span className="font-semibold text-[#7c3aed]">
            {answeredCount}/{totalCount} Questions
          </span>
        </div>
      </div>

      {/* 1. Unauthorized Repair */}
      <QuestionBlock
        id="mac-question-unauthorizedRepair"
        number={1}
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
        number={2}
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
        number={3}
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
        number={4}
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
        number={5}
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
        number={6}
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
        number={7}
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
        className="rounded-2xl border border-[#e5e7eb] bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
      >
        {/* Dark Purple Gradient Header Banner matching screenshot */}
        <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#1e1b4b] via-[#3b0764] to-[#1e1b4b] px-4 py-3 text-white shadow-xs">
          <span className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white">
            8
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-xs sm:text-[13.5px] font-bold text-white">
              Battery Cycle Count စစ်ဆေးခြင်း
            </h3>
            <p className="mt-0.5 text-[11px] text-purple-200/80">
              System Information → Power → Cycle Count တွင် ကြည့်ရှုထည့်သွင်းပါ
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#e5e7eb] bg-white p-4">
          <span className="text-xs font-semibold text-[#374151]">
            Enter Battery Cycles
          </span>
          <div className="flex items-center gap-2">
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
              className="w-24 rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-center text-sm font-bold text-[#111827] focus:border-[#7c3aed] focus:outline-none"
            />
            <span className="text-xs font-medium text-[#6b7280]">cycles</span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={1500}
          value={Math.min(1500, cycles)}
          onChange={(e) => onSelectAnswer("batteryCycles", Number(e.target.value))}
          aria-label="Battery cycles slider"
          className="mt-3 w-full accent-[#7c3aed]"
        />

        <div className="mt-3 flex items-center justify-between rounded-xl border border-[#f1f2f4] bg-[#fafafa] px-4 py-2 text-xs">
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
      </fieldset>

      {/* 9. Original Box */}
      <QuestionBlock
        id="mac-question-originalBox"
        number={9}
        title="Original Box ပါဝင်မှု စစ်ဆေးခြင်း"
        subtitle="မူလဗူးခွံ ပါရှိခြင်း ရှိ/မရှိ"
        hasError={showValidationErrors && !answers.originalBox}
      >
        <div className="space-y-2.5">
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
        number={10}
        title="Original Adapter (အားသွင်းခေါင်း) ပါဝင်မှု စစ်ဆေးခြင်း"
        subtitle="မူလ Apple Power Adapter ပါရှိခြင်း ရှိ/မရှိ"
        hasError={showValidationErrors && !answers.originalAdapter}
      >
        <div className="space-y-2.5">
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
        number={11}
        title="Original Cable (အားသွင်းကြိုး) ပါဝင်မှု စစ်ဆေးခြင်း"
        subtitle="MagSafe 3 သို့မဟုတ် USB-C အားသွင်းကြိုး ပါရှိခြင်း ရှိ/မရှိ"
        hasError={showValidationErrors && !answers.originalCable}
      >
        <div className="space-y-2.5">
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
