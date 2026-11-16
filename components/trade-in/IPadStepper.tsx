"use client";

interface IPadStepperProps {
  currentStep: 1 | 2 | 3;
  onStepSelect?: (step: 1 | 2 | 3) => void;
}

const STEPS = [
  { step: 1 as const, label: "Select Model" },
  { step: 2 as const, label: "Assess Condition" },
  { step: 3 as const, label: "Get Estimate" },
];

export function IPadStepper({ currentStep, onStepSelect }: IPadStepperProps) {
  const percentage = currentStep === 1 ? 0 : currentStep === 2 ? 50 : 100;

  return (
    <div className="w-full rounded-2xl border border-[#e5e7eb] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-6">
      <div className="flex items-center justify-between">
        {STEPS.map((item, idx) => {
          const isCurrent = currentStep === item.step;
          const isDone = currentStep > item.step;
          const isClickable = Boolean(onStepSelect && item.step < currentStep);

          return (
            <div key={item.step} className="flex flex-1 items-center">
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => isClickable && onStepSelect?.(item.step)}
                className={`group flex items-center gap-2.5 sm:gap-3 ${
                  isClickable ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition sm:h-9 sm:w-9 sm:text-sm ${
                    isDone
                      ? "bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-xs"
                      : isCurrent
                      ? "bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.3)] ring-4 ring-[#4c1d95]/15"
                      : "border border-[#e5e7eb] bg-[#f9fafb] text-[#9ca3af]"
                  }`}
                >
                  {isDone ? (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : (
                    item.step
                  )}
                </span>
                <span
                  className={`text-xs font-bold transition sm:text-sm ${
                    isCurrent || isDone ? "text-[#111827]" : "text-[#9ca3af]"
                  }`}
                >
                  {item.label}
                </span>
              </button>

              {idx < STEPS.length - 1 && (
                <div className="mx-3 hidden flex-1 h-[2px] bg-[#f1f2f4] sm:block">
                  <div
                    className={`h-full bg-gradient-to-r from-[#4c1d95] to-[#7c3aed] transition-all duration-300 ${
                      currentStep > item.step ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress label & bar */}
      <div className="mt-5 border-t border-[#f3f4f6] pt-3.5">
        <div className="flex items-center justify-between text-xs font-bold text-[#6b7280]">
          <span>Progress</span>
          <span className="text-[#4c1d95]">{percentage}%</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#f3f4f6]">
          <div
            className="h-full bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#7c3aed] transition-all duration-300 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}

