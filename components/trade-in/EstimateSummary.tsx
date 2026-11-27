"use client";

import { useEffect, useRef, useState } from "react";
import {
  formatMmk,
  type TradeInEstimate,
  type TradeUpModel,
} from "@/lib/trade-in";
import { fetchUpgradeModels } from "@/lib/api";

interface EstimateSummaryProps {
  estimate: TradeInEstimate;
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

function PhoneIcon({ className }: { className?: string }) {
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
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

export function EstimateSummary({ estimate }: EstimateSummaryProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [tradeUpQuery, setTradeUpQuery] = useState("");
  const [tradeUpModels, setTradeUpModels] = useState<TradeUpModel[]>([]);
  const [selectedTradeUp, setSelectedTradeUp] = useState<TradeUpModel | null>(
    null
  );

  useEffect(() => {
    fetchUpgradeModels().then((res) => {
      if (res.connected && Array.isArray(res.results)) {
        setTradeUpModels(res.results);
      } else {
        setTradeUpModels([]);
      }
    });
  }, []);

  const normalizedQuery = tradeUpQuery.trim().toLowerCase();
  const filteredTradeUpModels = normalizedQuery
    ? tradeUpModels.filter((model) =>
        model.label.toLowerCase().includes(normalizedQuery)
      )
    : tradeUpModels;

  const topUpDifference = selectedTradeUp
    ? Math.max(0, selectedTradeUp.priceMmk - estimate.estimatedValue)
    : null;

  return (
    <div className="space-y-5">
      {/* Card 1: Trade-in Estimate */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-7">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827] sm:text-sm">
            <PhoneIcon className="h-4 w-4 text-[#fe4e00]" />
            <span>Trade-in Estimate</span>
          </div>

          <h2 className="font-display mt-3 text-lg font-bold text-[#111827] sm:text-xl">
            {estimate.model.series}
          </h2>
          <span className="mt-1 inline-flex items-center rounded-md border border-[#ffd6c2] bg-[#fff4ee] px-2.5 py-0.5 text-[11px] font-bold text-[#ea4800]">
            {estimate.model.storage}
          </span>
        </div>

        <div className="mt-5 rounded-xl border border-[#f1f2f4] bg-[#fafafa]/70 px-5 py-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#b83700] via-[#fe4e00] to-[#d94200] px-3.5 py-1 text-[10.5px] font-bold tracking-wider text-white uppercase">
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
            {formatMmk(estimate.estimatedValue)}
          </div>
          <p className="mt-1 text-xs font-medium text-[#6b7280]">
            Instant Trade-in Value
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-4 text-[11.5px] text-[#4b5563]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircleIcon className="h-3.5 w-3.5 text-[#fe4e00]" />
              Competitive Price
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircleIcon className="h-3.5 w-3.5 text-[#fe4e00]" />
              Market Value
            </span>
          </div>
        </div>
      </div>

      {/* Card 2: New iPhone. Choosen By You. */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-7">
        <div className="flex items-center justify-center gap-1.5 text-center text-sm font-bold text-[#111827] sm:text-[15px]">
          <PhoneIcon className="h-4 w-4 text-[#fe4e00]" />
          <h3 className="font-display">New iPhone. Choosen By You.</h3>
        </div>

        <div className="mt-4">
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[#9ca3af]">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              ref={inputRef}
              type="text"
              value={tradeUpQuery}
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => setDropdownOpen(false)}
              onChange={(event) => {
                setTradeUpQuery(event.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Search and select iPhone model..."
              aria-label="Search and select new iPhone model"
              className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-10 text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:border-[#d94200] focus:outline-none focus:ring-2 focus:ring-[#d94200]/15"
            />
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                if (dropdownOpen) {
                  setDropdownOpen(false);
                  inputRef.current?.blur();
                } else {
                  inputRef.current?.focus();
                }
              }}
              aria-label="Toggle new iPhone list"
              className="absolute inset-y-0 right-3 flex cursor-pointer items-center text-[#6b7280] hover:text-[#111827]"
            >
              <svg
                className={`h-4 w-4 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>

          {dropdownOpen && (
            <div
              onMouseDown={(event) => event.preventDefault()}
              className="mt-2 max-h-[240px] overflow-y-auto rounded-xl border border-[#e5e7eb] bg-white shadow-lg"
            >
              {filteredTradeUpModels.length === 0 ? (
                <div className="px-4 py-4 text-center text-xs text-[#6b7280]">
                  {tradeUpModels.length === 0
                    ? "No upgrade models available (API disconnected)"
                    : `No models found matching "${tradeUpQuery}"`}
                </div>
              ) : (
                <ul role="listbox" aria-label="New iPhone models" className="divide-y divide-[#f3f4f6]">
                  {filteredTradeUpModels.map((item) => {
                    const isSelected = selectedTradeUp?.id === item.id;

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setSelectedTradeUp(item);
                            setTradeUpQuery(item.label);
                            setDropdownOpen(false);
                            inputRef.current?.blur();
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left text-xs sm:text-[13px] transition ${
                            isSelected
                              ? "bg-[#fff4ee] font-bold text-[#fe4e00]"
                              : "text-[#111827] hover:bg-gray-50"
                          }`}
                        >
                          <span className="font-semibold">{item.label}</span>
                          <span className="shrink-0 font-medium tabular-nums text-[#6b7280]">
                            {formatMmk(item.priceMmk)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>

        {selectedTradeUp && topUpDifference !== null && (
          <div className="mt-4 rounded-xl border border-[#ffd6c2] bg-[#fff4ee]/60 p-4 text-xs sm:text-[13px]">
            <div className="flex items-center justify-between gap-4 text-[#4b5563]">
              <span>Selected: {selectedTradeUp.label}</span>
              <span className="font-semibold text-[#111827]">
                {formatMmk(selectedTradeUp.priceMmk)}
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-4 text-[#4b5563]">
              <span>Your Trade-in Deduction</span>
              <span className="font-semibold text-emerald-600">
                − {formatMmk(estimate.estimatedValue)}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-4 border-t border-[#ffd6c2] pt-2.5 font-bold text-[#111827]">
              <span>Estimated Top-Up Amount</span>
              <span className="font-display text-base text-[#fe4e00]">
                {formatMmk(topUpDifference)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card 3: Why Customers Choose Us */}
      <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-7">
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-2">
            <svg
              className="h-5 w-5 text-[#fe4e00]"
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
            Experience the most competitive and reliable iPhone trade-in service
            in Myanmar
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-[#f1f2f4] bg-[#fafafa]/70 p-5 sm:p-6">
          <ul className="grid grid-cols-1 gap-4 text-xs text-[#374151] sm:grid-cols-2 sm:text-[13px]">
            {WHY_CHOOSE_US.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5">
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#fe4e00]" />
                <span className="leading-relaxed">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
