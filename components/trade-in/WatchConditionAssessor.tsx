"use client";

import type {
  WatchConditionAnswers,
  WatchConditionQuestionId,
} from "@/lib/watch-data";

interface WatchConditionAssessorProps {
  answers: WatchConditionAnswers;
  onSelectCondition: (
    questionId: WatchConditionQuestionId,
    value: string
  ) => void;
  onChangeBattery: (batteryHealth: number) => void;
  showValidationErrors?: boolean;
}

export function WatchConditionAssessor({
  answers,
  onSelectCondition,
  onChangeBattery,
  showValidationErrors = false,
}: WatchConditionAssessorProps) {
  function handleBatteryStep(delta: number) {
    const current = answers.batteryHealth ?? 100;
    const next = Math.max(0, Math.min(100, current + delta));
    onChangeBattery(next);
  }

  function handleBatteryInput(e: React.ChangeEvent<HTMLInputElement>) {
    const val = parseInt(e.target.value, 10);
    if (isNaN(val)) {
      onChangeBattery(0);
    } else {
      onChangeBattery(Math.max(0, Math.min(100, val)));
    }
  }

  const isLcdMissing = showValidationErrors && !answers.lcdCondition;
  const isBodyMissing = showValidationErrors && !answers.bodyCondition;
  const isBandMissing = showValidationErrors && !answers.watchBand;
  const isCableMissing = showValidationErrors && !answers.originalCable;
  const isBoxMissing = showValidationErrors && !answers.originalBox;

  return (
    <div className="flex flex-col space-y-4 sm:space-y-5">
      <div>
        <h2 className="text-base font-bold text-[#111827] sm:text-lg">
          How is the device condition?
        </h2>
        <p className="mt-0.5 text-xs text-[#6b7280] sm:text-sm">
          Please answer accurately for the most precise valuation
        </p>
      </div>

      {/* 1. LCD Condition */}
      <section
        id="condition-lcdCondition"
        tabIndex={-1}
        className={`rounded-2xl border p-4 sm:p-5 transition ${
          isLcdMissing
            ? "border-red-300 bg-red-50/20 shadow-xs"
            : "border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-[13.5px] font-bold text-[#111827]">
            LCD condition <span className="text-red-500">*</span>
          </h3>
          {isLcdMissing && (
            <span className="text-[11px] font-medium text-red-500">Required</span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2">
          {[
            { id: "none", label: "အပွန်းအစင်း မရှိပါ (Flawless)" },
            { id: "minor", label: "အပွန်းအစင်း အနည်းငယ်ရှိသည် (Minor scratches)" },
            { id: "visible", label: "အပွန်းအစင်း များစွာရှိသည် (Heavy scratches)" },
            { id: "display_issues", label: "Display Issue (Dead pixel / lines / touch issues)" },
          ].map((opt) => {
            const isSelected = answers.lcdCondition === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectCondition("lcdCondition", opt.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-[13px] transition ${
                  isSelected
                    ? "border-[#7c3aed] bg-[#faf5ff] text-[#4c1d95] font-semibold ring-1 ring-[#7c3aed]"
                    : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#c084fc] hover:bg-[#faf5ff]/40"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Body Condition */}
      <section
        id="condition-bodyCondition"
        tabIndex={-1}
        className={`rounded-2xl border p-4 sm:p-5 transition ${
          isBodyMissing
            ? "border-red-300 bg-red-50/20 shadow-xs"
            : "border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-[13.5px] font-bold text-[#111827]">
            Body condition <span className="text-red-500">*</span>
          </h3>
          {isBodyMissing && (
            <span className="text-[11px] font-medium text-red-500">Required</span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2">
          {[
            { id: "none", label: "အပွန်းအစင်း မရှိပါ (Flawless)" },
            { id: "minor", label: "အပွန်းအစင်း အနည်းငယ်ရှိသည် (Minor scratches)" },
            { id: "visible", label: "အပွန်းအစင်း များစွာရှိသည် (Heavy scratches)" },
            { id: "damaged", label: "Damaged (Cracked / dented / bent body)" },
          ].map((opt) => {
            const isSelected = answers.bodyCondition === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectCondition("bodyCondition", opt.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-[13px] transition ${
                  isSelected
                    ? "border-[#7c3aed] bg-[#faf5ff] text-[#4c1d95] font-semibold ring-1 ring-[#7c3aed]"
                    : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#c084fc] hover:bg-[#faf5ff]/40"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Battery Health % */}
      <section
        id="condition-batteryHealth"
        tabIndex={-1}
        className="rounded-2xl border border-[#e5e7eb] bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-[13.5px] font-bold text-[#111827]">
            Battery Health % <span className="text-red-500">*</span>
          </h3>
          <span className="text-xs font-semibold text-[#7c3aed]">
            {answers.batteryHealth ?? 100}%
          </span>
        </div>

        <div className="mt-3 flex items-center justify-center">
          <div className="flex items-center rounded-xl border border-[#e5e7eb] bg-white shadow-xs">
            <button
              type="button"
              onClick={() => handleBatteryStep(-1)}
              className="flex h-10 w-11 items-center justify-center rounded-l-xl text-base font-bold text-[#6b7280] hover:bg-[#f9fafb] active:bg-[#f3f4f6]"
              aria-label="Decrease battery health"
            >
              −
            </button>
            <input
              type="number"
              min={0}
              max={100}
              value={answers.batteryHealth ?? 100}
              onChange={handleBatteryInput}
              className="h-10 w-16 border-x border-[#e5e7eb] text-center text-sm font-semibold text-[#111827] focus:outline-none"
            />
            <span className="flex h-10 items-center px-2 text-xs font-semibold text-[#6b7280]">
              %
            </span>
            <button
              type="button"
              onClick={() => handleBatteryStep(1)}
              className="flex h-10 w-11 items-center justify-center rounded-r-xl text-base font-bold text-[#6b7280] hover:bg-[#f9fafb] active:bg-[#f3f4f6]"
              aria-label="Increase battery health"
            >
              +
            </button>
          </div>
        </div>
      </section>

      {/* 4. Accessories Check (Watch Band) */}
      <section
        id="condition-watchBand"
        tabIndex={-1}
        className={`rounded-2xl border p-4 sm:p-5 transition ${
          isBandMissing
            ? "border-red-300 bg-red-50/20 shadow-xs"
            : "border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-[13.5px] font-bold text-[#111827]">
            Accessories Check (Watch Band) <span className="text-red-500">*</span>
          </h3>
          {isBandMissing && (
            <span className="text-[11px] font-medium text-red-500">Required</span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2">
          {[
            { id: "none", label: "အပွန်းအစင်း မရှိပါ (Flawless)" },
            { id: "minor", label: "အပွန်းအစင်း အနည်းငယ်ရှိသည် (Minor wear)" },
            { id: "damaged", label: "ပျက်စီးနေသည် (Damaged / Missing)" },
          ].map((opt) => {
            const isSelected = answers.watchBand === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectCondition("watchBand", opt.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-[13px] transition ${
                  isSelected
                    ? "border-[#7c3aed] bg-[#faf5ff] text-[#4c1d95] font-semibold ring-1 ring-[#7c3aed]"
                    : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#c084fc] hover:bg-[#faf5ff]/40"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-[#7c3aed]" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Original Cable */}
      <section
        id="condition-originalCable"
        tabIndex={-1}
        className={`rounded-2xl border p-4 sm:p-5 transition ${
          isCableMissing
            ? "border-red-300 bg-red-50/20 shadow-xs"
            : "border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-[13.5px] font-bold text-[#111827]">
            Original Cable <span className="text-red-500">*</span>
          </h3>
          {isCableMissing && (
            <span className="text-[11px] font-medium text-red-500">Required</span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {[
            { id: "yes", label: "ပါရှိသည် (Yes)" },
            { id: "no", label: "မပါရှိပါ (No)" },
          ].map((opt) => {
            const isSelected = answers.originalCable === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectCondition("originalCable", opt.id)}
                className={`flex items-center justify-center rounded-xl border py-2.5 px-3 text-center text-xs sm:text-[13px] transition ${
                  isSelected
                    ? "border-[#7c3aed] bg-[#faf5ff] text-[#4c1d95] font-semibold ring-1 ring-[#7c3aed]"
                    : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#c084fc] hover:bg-[#faf5ff]/40"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 6. Original Box */}
      <section
        id="condition-originalBox"
        tabIndex={-1}
        className={`rounded-2xl border p-4 sm:p-5 transition ${
          isBoxMissing
            ? "border-red-300 bg-red-50/20 shadow-xs"
            : "border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-[13.5px] font-bold text-[#111827]">
            Original Box <span className="text-red-500">*</span>
          </h3>
          {isBoxMissing && (
            <span className="text-[11px] font-medium text-red-500">Required</span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {[
            { id: "yes", label: "ပါရှိသည် (Yes)" },
            { id: "no", label: "မပါရှိပါ (No)" },
          ].map((opt) => {
            const isSelected = answers.originalBox === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectCondition("originalBox", opt.id)}
                className={`flex items-center justify-center rounded-xl border py-2.5 px-3 text-center text-xs sm:text-[13px] transition ${
                  isSelected
                    ? "border-[#7c3aed] bg-[#faf5ff] text-[#4c1d95] font-semibold ring-1 ring-[#7c3aed]"
                    : "border-[#e5e7eb] bg-white text-[#374151] hover:border-[#c084fc] hover:bg-[#faf5ff]/40"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
