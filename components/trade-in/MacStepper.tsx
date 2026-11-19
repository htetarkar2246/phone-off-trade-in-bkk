"use client";

export type MacStep = 1 | 2 | 3 | 4;

interface MacStepperProps {
  currentStep: MacStep;
  onStepSelect: (step: MacStep) => void;
}

const STEPS: Array<{ step: MacStep; label: string }> = [
  { step: 1, label: "Select Chipset" },
  { step: 2, label: "Select Model" },
  { step: 3, label: "Assess Condition" },
  { step: 4, label: "Get Estimate" },
];

const PROGRESS_WIDTH: Record<MacStep, string> = {
  1: "w-0",
  2: "w-1/3",
  3: "w-2/3",
  4: "w-full",
};

export function MacStepper({ currentStep, onStepSelect }: MacStepperProps) {
  return (
    <nav
      aria-label="Mac trade-in progress"
      className="w-full rounded-2xl border border-[#e5e7eb] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-7 sm:py-5"
    >
      <ol className="grid grid-cols-4 items-start gap-1 sm:flex sm:items-center sm:justify-between sm:gap-3">
        {STEPS.map(({ step, label }) => {
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;
          const canNavigate = isCompleted;

          return (
            <li
              key={step}
              className="flex flex-col items-center sm:flex-row sm:items-center"
            >
              <button
                type="button"
                disabled={!canNavigate}
                onClick={() => canNavigate && onStepSelect(step)}
                className={`group flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5 ${
                  canNavigate ? "cursor-pointer" : "cursor-default"
                }`}
                aria-current={isActive ? "step" : undefined}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition sm:h-7.5 sm:w-7.5 ${
                    isActive
                      ? "bg-gradient-to-br from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white ring-3 ring-[#c084fc]/45"
                      : isCompleted
                      ? "bg-gradient-to-br from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white"
                      : "bg-[#e5e7eb] text-[#6b7280]"
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      className="h-3.5 w-3.5"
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
                  className={`text-center text-[10.5px] leading-tight sm:whitespace-nowrap sm:text-left sm:text-[13px] ${
                    isActive
                      ? "font-bold text-[#111827]"
                      : isCompleted
                      ? "font-semibold text-[#374151] group-hover:text-[#111827]"
                      : "font-medium text-[#6b7280]"
                  }`}
                >
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#e5e7eb]">
        <div
          className={`h-full rounded-full bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#5b21b6] transition-all duration-300 ${PROGRESS_WIDTH[currentStep]}`}
        />
      </div>
    </nav>
  );
}
