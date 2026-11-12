"use client";

import {
  BODY_QUESTION,
  CAMERA_TEST_QUESTION,
  CEIR_QUESTION,
  DEVICE_FUNCTION_CHECKS,
  DEVICE_FUNCTION_QUESTION,
  LCD_QUESTION,
  ORIGINAL_BOX_QUESTION,
  ORIGINAL_CABLE_QUESTION,
  REPAIR_QUESTION,
  WATER_DAMAGE_QUESTION,
  type ConditionAnswers,
  type ConditionQuestion,
  type ConditionQuestionId,
  type IPhoneModel,
} from "@/lib/trade-in";

interface ConditionAssessorProps {
  selectedModel: IPhoneModel;
  answers: ConditionAnswers;
  showValidationErrors?: boolean;
  onSelectAnswer: (questionId: ConditionQuestionId, value: string) => void;
  onChangeBattery: (batteryHealth: number) => void;
}

function QuestionCard({
  question,
  selectedValue,
  hasError,
  onSelect,
  children,
}: {
  question: ConditionQuestion;
  selectedValue?: string;
  hasError?: boolean;
  onSelect: (value: string) => void;
  children?: React.ReactNode;
}) {
  return (
    <fieldset
      id={`condition-${question.id}`}
      className={`rounded-2xl border p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition sm:p-6 ${
        hasError
          ? "border-rose-400 bg-rose-50/30 ring-2 ring-rose-500/15"
          : "border-[#e5e7eb] bg-white"
      }`}
    >
      <legend className="sr-only">{question.title}</legend>
      <div>
        <h3 className="text-[14.5px] font-bold text-[#111827]">
          {question.title} <span className="text-rose-500">*</span>
        </h3>
        <p className="mt-0.5 text-xs text-[#6b7280]">
          {question.subtitle}{" "}
          {question.link && (
            <a
              href={question.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#2563eb] underline hover:text-[#1d4ed8]"
            >
              {question.link.label}
            </a>
          )}
        </p>
        {hasError && (
          <p role="alert" className="mt-2 text-xs font-semibold text-rose-600">
            Please select an option to continue.
          </p>
        )}
      </div>

      {children}

      <div className="mt-4 space-y-2.5">
        {question.options.map((option) => {
          const isSelected = selectedValue === option.value;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.value)}
              className={`w-full cursor-pointer rounded-xl border px-4 py-3 text-left transition ${
                isSelected
                  ? "border-[#3b0764] bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.24)]"
                  : "border-[#e5e7eb] bg-white text-[#111827] hover:border-[#7c3aed]/40 hover:bg-[#faf5ff]"
              }`}
            >
              <div className="text-[13px] font-bold">{option.label}</div>
              <p
                className={`mt-0.5 text-[11.5px] leading-relaxed ${
                  isSelected ? "text-white/80" : "text-[#6b7280]"
                }`}
              >
                {option.description}
              </p>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function ConditionAssessor({
  selectedModel,
  answers,
  showValidationErrors = false,
  onSelectAnswer,
  onChangeBattery,
}: ConditionAssessorProps) {
  const battery = answers.batteryHealth ?? 100;
  const batteryValid =
    typeof answers.batteryHealth === "number" &&
    answers.batteryHealth >= 1 &&
    answers.batteryHealth <= 100;
  const batteryError = showValidationErrors && !batteryValid;
  const batteryGood = battery >= 85;
  const batteryStatusLabel =
    battery >= 85 ? "Good" : battery >= 80 ? "Normal" : "Service";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e5e7eb] bg-white px-5 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div>
          <span className="text-xs font-medium text-[#6b7280]">
            Selected Device
          </span>
          <p className="font-display text-sm font-bold text-[#111827]">
            {selectedModel.label}
          </p>
        </div>
        <span className="rounded-full bg-[#faf5ff] px-3 py-1 text-xs font-semibold text-[#5b21b6] border border-[#e9d5ff]">
          Step 2 of 3
        </span>
      </div>

      <QuestionCard
        question={CEIR_QUESTION}
        selectedValue={answers.ceirStatus}
        hasError={showValidationErrors && !answers.ceirStatus}
        onSelect={(val) => onSelectAnswer("ceirStatus", val)}
      />

      <QuestionCard
        question={LCD_QUESTION}
        selectedValue={answers.lcdCondition}
        hasError={showValidationErrors && !answers.lcdCondition}
        onSelect={(val) => onSelectAnswer("lcdCondition", val)}
      />

      <QuestionCard
        question={BODY_QUESTION}
        selectedValue={answers.bodyCondition}
        hasError={showValidationErrors && !answers.bodyCondition}
        onSelect={(val) => onSelectAnswer("bodyCondition", val)}
      />

      <div
        id="condition-batteryHealth"
        className={`rounded-2xl border p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition sm:p-6 ${
          batteryError
            ? "border-rose-400 bg-rose-50/30 ring-2 ring-rose-500/15"
            : "border-[#e5e7eb] bg-white"
        }`}
      >
        <h3 className="text-[14.5px] font-bold text-[#111827]">
          Battery Health % <span className="text-rose-500">*</span>
        </h3>
        {batteryError && (
          <p role="alert" className="mt-1.5 text-xs font-semibold text-rose-600">
            Please enter a battery health percentage between 1 and 100.
          </p>
        )}

        <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-[#e5e7eb] bg-[#fafafa] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <svg
              className="h-5 w-5 text-emerald-500"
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
              onChange={(event) => {
                const parsed = Number(event.target.value);
                if (!Number.isNaN(parsed)) {
                  onChangeBattery(Math.max(1, Math.min(100, parsed)));
                }
              }}
              aria-label="Battery Health percentage"
              className="w-16 rounded-lg border border-[#e5e7eb] bg-white px-2.5 py-1 text-sm font-bold text-[#111827] focus:border-[#5b21b6] focus:outline-none"
            />
          </div>
          <span className="text-sm font-semibold text-[#6b7280]">%</span>
        </div>

        <input
          type="range"
          min={50}
          max={100}
          value={Math.max(50, battery)}
          onChange={(event) => onChangeBattery(Number(event.target.value))}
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
          Settings → Battery → Battery Health &amp; Charging
        </p>
      </div>

      <QuestionCard
        question={CAMERA_TEST_QUESTION}
        selectedValue={answers.cameraTest}
        hasError={showValidationErrors && !answers.cameraTest}
        onSelect={(val) => onSelectAnswer("cameraTest", val)}
      />

      <QuestionCard
        question={WATER_DAMAGE_QUESTION}
        selectedValue={answers.waterDamage}
        hasError={showValidationErrors && !answers.waterDamage}
        onSelect={(val) => onSelectAnswer("waterDamage", val)}
      />

      <QuestionCard
        question={ORIGINAL_BOX_QUESTION}
        selectedValue={answers.originalBox}
        hasError={showValidationErrors && !answers.originalBox}
        onSelect={(val) => onSelectAnswer("originalBox", val)}
      />

      <QuestionCard
        question={ORIGINAL_CABLE_QUESTION}
        selectedValue={answers.originalCable}
        hasError={showValidationErrors && !answers.originalCable}
        onSelect={(val) => onSelectAnswer("originalCable", val)}
      />

      <QuestionCard
        question={REPAIR_QUESTION}
        selectedValue={answers.unauthorizedRepair}
        hasError={showValidationErrors && !answers.unauthorizedRepair}
        onSelect={(val) => onSelectAnswer("unauthorizedRepair", val)}
      />

      <QuestionCard
        question={DEVICE_FUNCTION_QUESTION}
        selectedValue={answers.deviceFunction}
        hasError={showValidationErrors && !answers.deviceFunction}
        onSelect={(val) => onSelectAnswer("deviceFunction", val)}
      >
        <div className="mt-3.5 rounded-xl border border-[#f1f2f4] bg-[#fafafa] p-3.5">
          <p className="text-[11.5px] font-semibold text-[#374151]">
            Please verify all device functions:
          </p>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 text-[11.5px] text-[#6b7280] sm:grid-cols-2">
            {DEVICE_FUNCTION_CHECKS.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#7c3aed]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </QuestionCard>
    </div>
  );
}
