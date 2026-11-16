"use client";

import { useState } from "react";
import type { MacConditionAnswers, MacEstimate } from "@/lib/mac-data";
import { formatMmk } from "@/lib/trade-in";
import { MacTermsAndConditions } from "./MacTermsAndConditions";

interface MacEstimateSummaryProps {
  estimate: MacEstimate;
  answers: MacConditionAnswers;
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
}: MacEstimateSummaryProps) {
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const { model } = estimate;
  const cycles = answers.batteryCycles ?? 200;
  const hasBox = answers.originalBox === "yes";
  const hasAdapter = answers.originalAdapter === "yes";
  const hasCable = answers.originalCable === "yes";

  return (
    <div className="space-y-5">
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

      {/* Main Card: Trade-in Estimate */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-7">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] sm:text-sm">
            <LaptopIcon className="h-4 w-4 text-[#7c3aed]" />
            <span>MacBook Trade-in Estimate</span>
          </div>

          <h2 className="font-display mt-3 text-lg font-bold text-[#111827] sm:text-xl">
            {model.deviceName}
          </h2>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-1.5">
            <span className="inline-flex items-center rounded-md border border-[#e9d5ff] bg-[#faf5ff] px-2.5 py-0.5 text-[11px] font-bold text-[#6d28d9]">
              {model.chipset}
            </span>
            <span className="inline-flex items-center rounded-md border border-[#e5e7eb] bg-[#f9fafb] px-2 py-0.5 text-[11px] font-semibold text-[#4b5563]">
              {model.ssd}
            </span>
            <span className="inline-flex items-center rounded-md border border-[#e5e7eb] bg-[#f9fafb] px-2 py-0.5 text-[11px] font-semibold text-[#4b5563]">
              {model.modelNo}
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
          <>
            {/* Valuation Box */}
            <div className="mt-5 rounded-xl border border-[#f1f2f4] bg-[#fafafa]/70 px-5 py-6 text-center">
              <p className="text-xs font-semibold text-[#6b7280]">
                Estimated Trade-in Value
              </p>
              <p className="font-display mt-1 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
                {formatMmk(estimate.estimatedValue)}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6b7280]">
                <span>Base Value: {formatMmk(estimate.basePrice)}</span>
                <span>•</span>
                <span>
                  Total Deductions:{" "}
                  <strong className="text-rose-600">
                    -{formatMmk(estimate.totalDeductions)}
                  </strong>
                </span>
                {estimate.totalDeductions >= model.maxDeduction && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    Capped
                  </span>
                )}
              </div>
            </div>

            {/* Spec and Assessment Breakdown */}
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#374151]">
                Device Details &amp; Assessment
              </h3>
              <div className="mt-2 overflow-hidden rounded-xl border border-[#e5e7eb] bg-white divide-y divide-[#f3f4f6] text-xs">
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#4b5563]">Processor</span>
                  <span className="font-semibold text-[#111827]">{model.processor}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#4b5563]">Memory &amp; Storage</span>
                  <span className="font-semibold text-[#111827]">
                    {model.memory} · {model.ssd}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#4b5563]">Model Number</span>
                  <span className="font-semibold text-[#4c1d95]">{model.modelNo}</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#4b5563]">Battery Cycles</span>
                  <span className="font-semibold text-[#111827]">{cycles} cycles</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#4b5563]">Original Box</span>
                  <span
                    className={`font-semibold ${
                      hasBox ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {hasBox ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#4b5563]">Original Adapter</span>
                  <span
                    className={`font-semibold ${
                      hasAdapter ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {hasAdapter ? "Yes" : "No"}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-[#4b5563]">Original Cable</span>
                  <span
                    className={`font-semibold ${
                      hasCable ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {hasCable ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Card 2: Why Choose Us */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-7">
        <h3 className="font-display text-sm font-bold text-[#111827] sm:text-base">
          Why Trade-in with Us?
        </h3>
        <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {WHY_CHOOSE_US.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs text-[#4b5563]"
            >
              <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#7c3aed]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <MacTermsAndConditions
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        showTriggerButton={false}
      />
    </div>
  );
}
