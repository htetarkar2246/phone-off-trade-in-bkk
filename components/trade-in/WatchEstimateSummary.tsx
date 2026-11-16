"use client";

import { useState } from "react";
import type { WatchEstimate } from "@/lib/watch-data";
import { formatMmk } from "@/lib/trade-in";
import { WatchTermsAndConditions } from "./WatchTermsAndConditions";

interface WatchEstimateSummaryProps {
  estimate: WatchEstimate;
}

const WHY_CHOOSE_US_WATCH = [
  {
    title: "No Hidden Fees",
    description: "No hidden fees or surprise deductions",
    icon: (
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
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Instant Assessment",
    description: "Immediate valuation based on device condition",
    icon: (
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
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: "Professional Support",
    description: "Dedicated customer service and evaluation team",
    icon: (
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
        <circle cx="12" cy="12" r="10" />
        <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
        <line x1="9" x2="9.01" y1="9" y2="9" />
        <line x1="15" x2="15.01" y1="9" y2="9" />
      </svg>
    ),
  },
  {
    title: "Transparent Pricing",
    description: "Transparent rates aligned with official price lists",
    icon: (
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
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export function WatchEstimateSummary({ estimate }: WatchEstimateSummaryProps) {
  const [rejectModalOpen, setRejectModalOpen] = useState(false);

  return (
    <div className="space-y-4">
      {/* Learn Trade-In Reject Conditions Banner */}
      <button
        type="button"
        onClick={() => setRejectModalOpen(true)}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] px-4 py-3 text-xs font-bold text-white shadow-xs transition hover:opacity-95 sm:text-sm"
      >
        <svg
          className="h-4 w-4 text-amber-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <span>Learn Trade-In Reject Conditions</span>
      </button>

      {/* Selected Watch Box */}
      <div className="flex items-center gap-3.5 rounded-2xl border border-[#e5e7eb] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#faf5ff] text-[#4c1d95] border border-[#e9d5ff]">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="12" height="14" x="6" y="5" rx="3" />
            <path d="M9 5V2h6v3" />
            <path d="M9 19v3h6v-3" />
          </svg>
        </div>
        <div>
          <span className="text-[11px] font-medium text-[#6b7280]">
            Selected Apple Watch
          </span>
          <p className="font-display text-sm font-bold text-[#111827]">
            {estimate.model.name}
          </p>
          <span className="text-xs text-[#6b7280]">
            {estimate.model.caseSize} · {estimate.model.connectivity}
          </span>
        </div>
      </div>

      {/* Main Trade-in Estimate Card */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-8">
        <div className="text-center">
          <h2 className="text-base font-bold text-[#111827]">
            Your Trade-in Estimate
          </h2>
          <p className="mt-1 text-xs text-[#6b7280]">
            Instant evaluation based on provided device condition
          </p>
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
          <>
            {/* Offer Value Card */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#e9d5ff] bg-gradient-to-b from-[#faf5ff] to-white p-6 text-center">
              <span className="text-xs font-semibold text-[#7c3aed] uppercase tracking-wider">
                Estimated Trade-in Value
              </span>
              <p className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#4c1d95] sm:text-4xl">
                {formatMmk(estimate.estimatedValue)}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-[#6b7280]">
                <span>
                  Base Value: <strong>{formatMmk(estimate.basePrice)}</strong>
                </span>
                <span>•</span>
                <span>
                  Total Deductions:{" "}
                  <strong className="text-red-500">
                    -{formatMmk(estimate.cappedDeductions)}
                  </strong>
                </span>
                {estimate.isCapped && (
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800">
                    Max Deduction Capped
                  </span>
                )}
              </div>
            </div>

            {/* Breakdown List */}
            <div className="mt-6 space-y-2.5">
              <h4 className="text-xs font-bold text-[#374151] uppercase tracking-wider">
                Condition Breakdown
              </h4>
              <div className="rounded-xl border border-[#e5e7eb] divide-y divide-[#f3f4f6] overflow-hidden bg-white text-xs">
                {estimate.breakdown.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-4 py-2.5"
                  >
                    <span className="text-[#4b5563]">{item.label}</span>
                    <span
                      className={`font-semibold ${
                        item.deduction > 0 ? "text-red-500" : "text-[#10b981]"
                      }`}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Why Choose Us */}
        <div className="mt-8">
          <h4 className="text-center text-xs font-bold text-[#6b7280] uppercase tracking-wider">
            Why Choose Us
          </h4>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WHY_CHOOSE_US_WATCH.map((card, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-[#e5e7eb] bg-[#f9fafb]/60 p-3.5"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#faf5ff] border border-[#e9d5ff]">
                  {card.icon}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-[#111827]">
                    {card.title}
                  </h5>
                  <p className="mt-0.5 text-[11px] text-[#6b7280]">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <WatchTermsAndConditions
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        showTriggerButton={false}
      />
    </div>
  );
}
