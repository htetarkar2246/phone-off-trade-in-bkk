"use client";

import type { MacConditionAnswers, MacEstimate } from "@/lib/mac-data";
import { formatMmk } from "@/lib/trade-in";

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

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function LaptopIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <line x1="8" x2="16" y1="21" y2="21" />
      <line x1="12" x2="12" y1="17" y2="21" />
    </svg>
  );
}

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

  const storageDisplay =
    [model.memory, model.ssd].filter(Boolean).join(" · ") ||
    model.ssd ||
    "8GB · 256GB";

  const finalValue = estimate.finalOffer ?? estimate.estimatedValue;

  return (
    <div className="space-y-5">
      {/* Main Card: Trade-in Estimate */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-7">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] sm:text-sm">
            <LaptopIcon className="h-4 w-4 text-[#7c3aed]" />
            <span>Mac Trade-in Estimate</span>
          </div>

          <h2 className="font-display mt-3 text-lg font-bold text-[#111827] sm:text-xl">
            {model.deviceName}
          </h2>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="inline-flex items-center rounded-md border border-[#e9d5ff] bg-[#faf5ff] px-2.5 py-0.5 text-[11px] font-bold text-[#6d28d9]">
              {model.chipset}
            </span>
            <span className="inline-flex items-center rounded-md border border-[#e5e7eb] bg-[#f9fafb] px-2 py-0.5 text-[11px] font-semibold text-[#4b5563]">
              {storageDisplay}
            </span>
          </div>
        </div>

        {estimate.isRejected ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50/70 p-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <h3 className="mt-3 text-sm font-bold text-red-900">
              Trade-in Ineligible (လက်ခံ၍မရပါ)
            </h3>
            <p className="mt-1 text-xs text-red-700">
              စက်၏ အခြေအနေကြောင့် လက်ရှိ Trade-in သတ်မှတ်ချက်များနှင့် ကိုက်ညီမှုမရှိသေးပါ။
            </p>
            <div className="mt-3 space-y-1.5 text-left text-xs text-red-800">
              {estimate.rejectionReasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-1.5">
                  <span className="font-bold">•</span>
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-[#f1f2f4] bg-[#fafafa]/70 px-5 py-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] px-3.5 py-1 text-[10.5px] font-bold tracking-wider text-white uppercase">
              <svg
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              BEST OFFER
            </span>

            <div className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111827] sm:text-[36px]">
              {formatMmk(finalValue)}
            </div>
            <p className="mt-1 text-xs font-medium text-[#6b7280]">
              Instant Trade-in Value
            </p>

            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-4 text-[11.5px] text-[#4b5563]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircleIcon className="h-3.5 w-3.5 text-[#7c3aed]" />
                Competitive Price
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircleIcon className="h-3.5 w-3.5 text-[#7c3aed]" />
                Market Value
              </span>
            </div>

            {estimate.totalDeductions > 0 && (
              <div className="mt-3 border-t border-[#e5e7eb] pt-2.5 text-xs text-[#6b7280]">
                Base Value: {formatMmk(estimate.basePrice)} • Deductions:{" "}
                <span className="font-semibold text-rose-600">
                  −{formatMmk(estimate.totalDeductions)}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Specifications Details */}
        <div className="mt-6 rounded-xl border border-[#e5e7eb] bg-white p-5 text-left text-xs sm:text-[13px] space-y-3">
          <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-2">
            <span className="text-[11px] font-semibold text-[#6b7280] uppercase">
              Device
            </span>
            <span className="font-bold text-[#111827]">{model.deviceName}</span>
          </div>

          <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-2">
            <span className="text-[11px] font-semibold text-[#6b7280] uppercase">
              Processor / Chipset
            </span>
            <span className="font-medium text-[#374151]">
              {model.processor || `${model.chipset} chip`}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-2">
            <span className="text-[11px] font-semibold text-[#6b7280] uppercase">
              Memory & Storage
            </span>
            <span className="font-medium text-[#374151]">{storageDisplay}</span>
          </div>

          <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-2">
            <span className="text-[11px] font-semibold text-[#6b7280] uppercase">
              Model No.
            </span>
            <span className="font-medium text-[#374151]">{model.modelNo || "A2337"}</span>
          </div>

          <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-2">
            <span className="text-[11px] font-semibold text-[#6b7280] uppercase">
              Battery Cycles
            </span>
            <span className="font-medium text-[#374151]">{cycles} cycles</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] font-semibold text-[#6b7280] uppercase">
              Accessories
            </span>
            <div className="flex items-center gap-1.5">
              <span
                className={`rounded px-1.5 py-0.5 text-[10.5px] font-semibold ${
                  hasBox
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-gray-100 text-gray-500 line-through"
                }`}
              >
                Box {hasBox ? "✓" : "✗"}
              </span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10.5px] font-semibold ${
                  hasAdapter
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-gray-100 text-gray-500 line-through"
                }`}
              >
                Adapter {hasAdapter ? "✓" : "✗"}
              </span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10.5px] font-semibold ${
                  hasCable
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-gray-100 text-gray-500 line-through"
                }`}
              >
                Cable {hasCable ? "✓" : "✗"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Why Customers Choose Us */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-7">
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2">
            <svg
              className="h-5 w-5 text-[#7c3aed]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <h3 className="font-display text-lg font-bold text-[#111827] sm:text-xl">
              Why Customers Choose Us
            </h3>
          </div>
          <p className="mt-1.5 text-xs text-[#6b7280] sm:text-[13.5px]">
            Experience the most competitive and reliable MacBook trade-in service in Myanmar
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-[#f1f2f4] bg-[#fafafa]/70 p-5 sm:p-6">
          <ul className="grid grid-cols-1 gap-4 text-xs text-[#374151] sm:grid-cols-2 sm:text-[13px]">
            {WHY_CHOOSE_US.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5">
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#7c3aed]" />
                <span className="leading-relaxed">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
