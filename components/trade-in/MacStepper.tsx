"use client";

export type MacStep = 1 | 2 | 3 | 4;

interface MacStepperProps {
  currentStep: MacStep;
  onStepSelect: (step: MacStep) => void;
}

const STEPS: Array<{ step: MacStep; label: string }> = [
  { step: 1, label: "Select Chipset" },
  { step: 2, label: "Select Model" },
  { step: 3, label: "Condition" },
  { step: 4, label: "Get Estimate" },
];

export function MacStepper({ currentStep, onStepSelect }: MacStepperProps) {
  return (
    <nav
      aria-label="Mac trade-in progress"
      className="w-full rounded-2xl border border-[#e5e7eb] bg-white px-5 py-4 sm:px-8 sm:py-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
    >
      <ol className="flex items-center justify-between">
        {STEPS.map(({ step, label }, index) => {
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;
          const canNavigate = isCompleted;

          return (
            <li
              key={step}
              className={`flex items-center ${
                index < STEPS.length - 1 ? "flex-1" : ""
              }`}
            >
              <button
                type="button"
                disabled={!canNavigate}
                onClick={() => canNavigate && onStepSelect(step)}
                className={`group flex items-center gap-2 sm:gap-2.5 ${
                  canNavigate ? "cursor-pointer" : "cursor-default"
                }`}
                aria-current={isActive ? "step" : undefined}
              >
                <span
                  className={`flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full text-xs sm:text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#7c3aed] text-white shadow-[0_2px_6px_rgba(124,58,237,0.35)]"
                      : isCompleted
                      ? "bg-[#7c3aed] text-white"
                      : "bg-[#f1f5f9] text-[#64748b] border border-[#e2e8f0]"
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414L8.75 11.836l6.54-6.546a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step
                  )}
                </span>
                <span
                  className={`hidden sm:inline text-xs sm:text-[13.5px] whitespace-nowrap ${
                    isActive
                      ? "font-semibold text-[#7c3aed]"
                      : isCompleted
                      ? "font-medium text-[#374151] group-hover:text-[#111827]"
                      : "font-normal text-[#64748b]"
                  }`}
                >
                  {label}
                </span>
              </button>

              {index < STEPS.length - 1 && (
                <div
                  className={`mx-2 sm:mx-4 h-[2px] flex-1 transition-colors ${
                    step < currentStep ? "bg-[#7c3aed]" : "bg-[#e2e8f0]"
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile step label */}
      <div className="mt-2 text-center sm:hidden text-xs font-semibold text-[#7c3aed]">
        {STEPS.find((s) => s.step === currentStep)?.label}
      </div>
    </nav>
  );
}
