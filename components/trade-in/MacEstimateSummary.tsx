"use client";

import type { MacConditionAnswers, MacEstimate } from "@/lib/mac-data";

interface MacEstimateSummaryProps {
  estimate: MacEstimate;
  answers: MacConditionAnswers;
  onBackToCondition?: () => void;
  onStartOver?: () => void;
}

const WHY_CHOOSE_US = [
  "No hidden fees or surprise deductions",
  "Immediate deduction price based on device condition",
  "Professional customer support",
  "Transparent pricing with detailed breakdown",
];

export function MacEstimateSummary({
  estimate,
  answers,
  onBackToCondition,
  onStartOver,
}: MacEstimateSummaryProps) {
  const { model } = estimate;
  const cycles = answers.batteryCycles ?? 100;
  const hasBox = answers.originalBox === "yes";
  const hasAdapter = answers.originalAdapter === "yes";
  const hasCable = answers.originalCable === "yes";

  const storageDisplay = [model.memory, model.ssd]
    .filter(Boolean)
    .join(" · ") || model.ssd || "8GB · 256GB";

  const formattedAmount = (estimate.finalOffer || estimate.estimatedValue).toLocaleString("en-US");

  return (
    <div className="w-full space-y-6">
      {/* Top success badge & title matching screenshot */}
      <div className="flex flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e9d5ff] bg-[#faf5ff] text-[#7c3aed]">
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h2 className="font-display mt-3 text-2xl sm:text-[26px] font-bold text-[#111827]">
          Your Estimate
        </h2>
      </div>

      {/* Main Card: Final Offer & Device Details */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs sm:text-sm font-semibold text-[#6b7280]">
            Final Offer
          </span>

          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#7c3aed]">
              {formattedAmount}
            </span>
            <span className="text-base sm:text-lg font-bold text-[#7c3aed]">
              MMK
            </span>
          </div>

          {/* Inner Card: Device Specs & Accessories */}
          <div className="mt-6 w-full max-w-[480px] rounded-xl border border-[#e5e7eb] bg-white p-5 text-left text-xs sm:text-[13px] space-y-3">
            {/* DEVICE */}
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider">
                <svg
                  className="h-3.5 w-3.5 text-[#9ca3af]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="12" x="3" y="4" rx="2" />
                  <line x1="2" x2="22" y1="20" y2="20" />
                </svg>
                <span>DEVICE</span>
              </div>
              <p className="mt-0.5 font-bold text-[#111827]">
                {model.deviceName}
              </p>
            </div>

            {/* CHIPSET */}
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider">
                <svg
                  className="h-3.5 w-3.5 text-[#9ca3af]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="16" height="16" x="4" y="4" rx="2" />
                  <rect width="6" height="6" x="9" y="9" rx="1" />
                </svg>
                <span>CHIPSET</span>
              </div>
              <p className="mt-0.5 text-[#374151]">
                {model.processor || `${model.chipset} chip`}
              </p>
            </div>

            {/* STORAGE */}
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider">
                <svg
                  className="h-3.5 w-3.5 text-[#9ca3af]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </svg>
                <span>STORAGE</span>
              </div>
              <p className="mt-0.5 text-[#374151]">
                {storageDisplay}
              </p>
            </div>

            {/* MODEL NO */}
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider">
                <span className="text-[#9ca3af] font-mono">#</span>
                <span>MODEL NO.</span>
              </div>
              <p className="mt-0.5 font-medium text-[#374151]">
                {model.modelNo || "A2337"}
              </p>
            </div>

            {/* BATTERY CYCLES */}
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider">
                <svg
                  className="h-3.5 w-3.5 text-[#9ca3af]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="16" height="10" x="2" y="7" rx="2" ry="2" />
                  <line x1="22" x2="22" y1="11" y2="13" />
                </svg>
                <span>BATTERY CYCLES</span>
              </div>
              <p className="mt-0.5 text-[#374151]">
                {cycles} cycles
              </p>
            </div>

            {/* ACCESSORIES */}
            <div className="pt-1">
              <div className="text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider">
                ACCESSORIES
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                    hasBox
                      ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border border-gray-200 bg-gray-50 text-gray-500 line-through"
                  }`}
                >
                  Box {hasBox ? "✓" : "✗"}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                    hasAdapter
                      ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border border-gray-200 bg-gray-50 text-gray-500 line-through"
                  }`}
                >
                  Adapter {hasAdapter ? "✓" : "✗"}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                    hasCable
                      ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border border-gray-200 bg-gray-50 text-gray-500 line-through"
                  }`}
                >
                  Cable {hasCable ? "✓" : "✗"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Why Customers Choose Us */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-8 text-center shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <h3 className="font-display text-sm sm:text-base font-bold text-[#111827]">
          ☆ Why Customers Choose Us ☆
        </h3>
        <p className="mt-1 text-xs text-[#6b7280]">
          Experience the most competitive and reliable MacBook trade-in service in Myanmar
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 text-left">
          {WHY_CHOOSE_US.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-xs text-[#374151]"
            >
              <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#7c3aed] text-white">
                <svg
                  className="h-2.5 w-2.5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414L8.75 11.836l6.54-6.546a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action buttons matching screenshot */}
      <div className="flex items-center justify-center gap-3 pt-2">
        {onBackToCondition && (
          <button
            type="button"
            onClick={onBackToCondition}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#374151] shadow-xs transition hover:bg-gray-50 active:scale-95"
          >
            <span>← Back to Condition</span>
          </button>
        )}
        {onStartOver && (
          <button
            type="button"
            onClick={onStartOver}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#7c3aed] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:bg-[#6d28d9] active:scale-95"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 21h5v-5" />
            </svg>
            <span>Start Over</span>
          </button>
        )}
      </div>
    </div>
  );
}
