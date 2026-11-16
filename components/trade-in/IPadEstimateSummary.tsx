"use client";

import { useState } from "react";
import type { IPadEstimate } from "@/lib/ipad-data";
import { formatMmk } from "@/lib/trade-in";
import { IPadTermsAndConditions } from "./IPadTermsAndConditions";

interface IPadEstimateSummaryProps {
  estimate: IPadEstimate;
}

const WHY_CHOOSE_US_IPAD = [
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
    description: "Immediate deduction based on device condition",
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
    description: "Professional customer support team",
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
    description: "Transparent pricing with detailed breakdown",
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

export function IPadEstimateSummary({ estimate }: IPadEstimateSummaryProps) {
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

      {/* Selected iPad Model Box */}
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
            <rect width="18" height="20" x="3" y="2" rx="2" />
            <line x1="12" x2="12.01" y1="18" y2="18" />
          </svg>
        </div>
        <div>
          <span className="text-[11px] font-medium text-[#6b7280]">
            Selected iPad Model
          </span>
          <p className="font-display text-sm font-bold text-[#111827]">
            {estimate.model.label}
          </p>
        </div>
      </div>

      {/* Main Trade-in Estimate Card */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-8">
        <div className="text-center">
          <h2 className="text-base font-bold text-[#111827]">
            Your Trade-in Estimate
          </h2>

          {estimate.isRejected ? (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50/70 p-6 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-700 px-3.5 py-1 text-[10.5px] font-bold tracking-wider text-white uppercase">
                NOT ELIGIBLE FOR TRADE-IN
              </span>

              <h3 className="mt-3 text-lg font-bold text-rose-900">
                Device Rejected for Trade-In
              </h3>
              <p className="mt-1 text-xs text-rose-700">
                This device cannot be accepted under our trade-in program due to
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
            <div className="mt-5 rounded-xl border border-[#f1f2f4] bg-[#fafafa]/70 px-5 py-6 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] px-3.5 py-1 text-[10.5px] font-bold tracking-wider text-white uppercase shadow-xs">
                <svg
                  className="h-3 w-3 text-amber-300"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                ELIGIBLE FOR TRADE-IN
              </span>

              <p className="mt-4 text-xs font-medium text-[#6b7280]">
                Estimated Trade-in Value
              </p>
              <div className="font-display mt-1 text-3xl font-bold tracking-tight text-[#4c1d95] sm:text-[40px]">
                {formatMmk(estimate.estimatedValue)}
              </div>
              <p className="mt-1 text-xs font-medium text-[#4b5563]">
                Your device qualifies for our trade-in program
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#4b5563]">
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="h-3.5 w-3.5 text-emerald-600"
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
                  Device Accepted
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="h-3.5 w-3.5 text-emerald-600"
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
                  Ready for Assessment
                </span>
              </div>
            </div>
          )}

          {/* Burmese disclaimer note */}
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3.5 text-left text-[11.5px] leading-relaxed text-amber-900">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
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
            <p>
              ဖော်ပြပါ လျှော့စျေးနှုန်းသည် ခန့်မှန်းခြေ ဈေးနှုန်းသာဖြစ်ပါသည်။ သင့်
              Device အား Function ပိုင်းဆိုင်ရာ စစ်ဆေးချက်များနှင့် Physical
              Condition များ သေချာစွာ စစ်ဆေးပြီးလျှင် ဈေးနှုန်း အပြောင်းအလဲ
              ရှိနိုင်ပါသည်။
            </p>
          </div>
        </div>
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
            Experience the most competitive and reliable iPad trade-in service in
            Myanmar
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {WHY_CHOOSE_US_IPAD.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-[#f1f2f4] bg-[#fafafa]/70 p-4"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#faf5ff] border border-[#e9d5ff]">
                {item.icon}
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#111827] sm:text-[13px]">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-[11.5px] text-[#6b7280]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <IPadTermsAndConditions
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        showTriggerButton={false}
      />
    </div>
  );
}

