"use client";

import type { MacConditionAnswers, MacEstimate } from "@/lib/mac-data";
import { formatMmk } from "@/lib/trade-in";

interface MacEstimateSummaryProps {
  estimate: MacEstimate;
  answers: MacConditionAnswers;
}

const WHY_CHOOSE_US_MAC = [
  "No hidden fees or surprise deductions",
  "Immediate deduction price based on device condition",
  "Professional customer support",
  "Transparent pricing with detailed breakdown",
];

export function MacEstimateSummary({
  estimate,
  answers,
}: MacEstimateSummaryProps) {
  const { model } = estimate;
  const cycles = answers.batteryCycles ?? 100;
  const hasBox = answers.originalBox === "yes";
  const hasAdapter = answers.originalAdapter === "yes";
  const hasCable = answers.originalCable === "yes";

  return (
    <div className="space-y-5">
      {/* Top Card: Your Estimate */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-8">
        <div className="flex flex-col items-center text-center">
          {/* Circular purple check badge */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#faf5ff] text-[#7c3aed] border border-[#e9d5ff]">
            <svg
              className="h-6 w-6"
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
          </div>

          <h2 className="font-display mt-3 text-lg font-bold text-[#111827] sm:text-2xl">
            Your Estimate
          </h2>
        </div>

        {estimate.isRejected ? (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50/70 p-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-700 px-3.5 py-1 text-[10.5px] font-bold tracking-wider text-white uppercase">
              NOT ELIGIBLE FOR TRADE-IN
            </span>

            <h3 className="mt-3 text-lg font-bold text-rose-900">
              Device Rejected for Trade-In
            </h3>
            <p className="mt-1 text-xs text-rose-700">
              This MacBook cannot be accepted under our trade-in program due to
              the following condition issues:
            </p>

            <ul className="mx-auto mt-4 max-w-md space-y-1.5 text-left text-xs font-semibold text-rose-800">
              {estimate.rejectionReasons.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#f1f2f4] bg-[#faf5ff]/40 p-6 sm:p-7">
            <div className="text-center">
              <span className="text-xs font-semibold text-[#6b7280]">
                Final Offer
              </span>
              <div className="font-display mt-1 text-3xl font-bold tracking-tight text-[#4c1d95] sm:text-[42px]">
                {formatMmk(estimate.estimatedValue)}
              </div>
            </div>

            {/* Spec breakdown box matching screenshot */}
            <div className="mx-auto mt-6 max-w-lg rounded-xl border border-[#e5e7eb] bg-white p-5 text-xs">
              <div className="space-y-3">
                {/* Device */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                    DEVICE
                  </span>
                  <p className="font-bold text-[#111827] sm:text-[13px]">
                    {model.deviceName}
                  </p>
                </div>

                {/* Chipset */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                    CHIPSET
                  </span>
                  <p className="font-medium text-[#374151]">{model.processor}</p>
                </div>

                {/* Storage */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                    STORAGE
                  </span>
                  <p className="font-bold text-[#111827]">
                    {model.memory} · {model.ssd}
                  </p>
                </div>

                {/* Model No */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                    MODEL NO.
                  </span>
                  <p className="font-bold text-[#4c1d95]">{model.modelNo}</p>
                </div>

                {/* Battery Cycles */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                    BATTERY CYCLES
                  </span>
                  <p className="font-bold text-[#111827]">{cycles} cycles</p>
                </div>

                {/* Accessories */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                    ACCESSORIES
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        hasBox
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-gray-100 text-gray-500 line-through"
                      }`}
                    >
                      Box {hasBox ? "✓" : "✗"}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        hasAdapter
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-gray-100 text-gray-500 line-through"
                      }`}
                    >
                      Adapter {hasAdapter ? "✓" : "✗"}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        hasCable
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-gray-100 text-gray-500 line-through"
                      }`}
                    >
                      Cable {hasCable ? "✓" : "✗"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Why Customers Choose Us Card */}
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
            Experience the most competitive and reliable MacBook trade-in service
            in Myanmar
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-[#f1f2f4] bg-[#fafafa]/70 p-5 sm:p-6">
          <ul className="grid grid-cols-1 gap-4 text-xs text-[#374151] sm:grid-cols-2 sm:text-[13px]">
            {WHY_CHOOSE_US_MAC.map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#7c3aed]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="leading-relaxed">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

