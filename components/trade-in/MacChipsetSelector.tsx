"use client";

import { useMemo } from "react";
import type { ChipsetCategory } from "@/lib/mac-data";

interface MacChipsetSelectorProps {
  selectedChipset: ChipsetCategory | null;
  isLoading?: boolean;
  apiError?: string | null;
  onRetry?: () => void;
  onSelectChipset: (chipset: ChipsetCategory) => void;
}

interface ChipsetItem {
  id: ChipsetCategory;
  label: string;
  badgeLabel: string;
  gradient: string;
  isSpecial?: "intel" | "other";
}

const CHIPSET_TILES: ChipsetItem[] = [
  // M1 Family
  { id: "M1", label: "M1", badgeLabel: "M1", gradient: "from-zinc-900 to-black" },
  { id: "M1 Pro", label: "M1 Pro", badgeLabel: "M1 PRO", gradient: "from-blue-900 via-indigo-900 to-black" },
  { id: "M1 Max", label: "M1 Max", badgeLabel: "M1 MAX", gradient: "from-purple-900 via-violet-900 to-black" },
  { id: "M1 Ultra", label: "M1 Ultra", badgeLabel: "M1 ULTRA", gradient: "from-orange-950 via-amber-900 to-black" },

  // M2 Family
  { id: "M2", label: "M2", badgeLabel: "M2", gradient: "from-zinc-900 to-black" },
  { id: "M2 Pro", label: "M2 Pro", badgeLabel: "M2 PRO", gradient: "from-blue-900 via-indigo-900 to-black" },
  { id: "M2 Max", label: "M2 Max", badgeLabel: "M2 MAX", gradient: "from-purple-900 via-violet-900 to-black" },
  { id: "M2 Ultra", label: "M2 Ultra", badgeLabel: "M2 ULTRA", gradient: "from-orange-950 via-amber-900 to-black" },

  // M3 Family
  { id: "M3", label: "M3", badgeLabel: "M3", gradient: "from-zinc-900 via-cyan-950 to-black" },
  { id: "M3 Pro", label: "M3 Pro", badgeLabel: "M3 PRO", gradient: "from-blue-900 via-sky-950 to-black" },
  { id: "M3 Max", label: "M3 Max", badgeLabel: "M3 MAX", gradient: "from-purple-900 via-fuchsia-950 to-black" },
  { id: "M3 Ultra", label: "M3 Ultra", badgeLabel: "M3 ULTRA", gradient: "from-indigo-950 via-purple-950 to-black" },

  // M4 Family
  { id: "M4", label: "M4", badgeLabel: "M4", gradient: "from-teal-950 via-emerald-950 to-black" },
  { id: "M4 Pro", label: "M4 Pro", badgeLabel: "M4 PRO", gradient: "from-cyan-950 via-blue-950 to-black" },
  { id: "M4 Max", label: "M4 Max", badgeLabel: "M4 MAX", gradient: "from-purple-950 via-violet-950 to-black" },

  // Intel & Other
  { id: "Intel", label: "Intel", badgeLabel: "Intel", gradient: "from-blue-600 to-blue-800", isSpecial: "intel" },
  { id: "Other", label: "Other", badgeLabel: "?", gradient: "from-zinc-500 to-zinc-700", isSpecial: "other" },
];

export function MacChipsetSelector({
  selectedChipset,
  isLoading,
  apiError,
  onRetry,
  onSelectChipset,
}: MacChipsetSelectorProps) {
  const tiles = useMemo(() => CHIPSET_TILES, []);

  return (
    <div>
      <h2 className="font-display text-center text-[18px] font-bold text-[#111827] sm:text-[20px]">
        Select Processor Chipset
      </h2>
      <p className="mt-1 text-center text-xs text-[#6b7280] sm:text-[13.5px]">
        Choose your MacBook&apos;s processor to see available models
      </p>

      {/* Loading state */}
      {isLoading ? (
        <div className="py-12 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#5b21b6] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="mt-4 text-sm font-medium text-[#6b7280]">
            Connecting to API and loading models...
          </p>
        </div>
      ) : apiError ? (
        /* Disconnected / No API / Empty state */
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50/60 p-6 text-center sm:p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h3 className="mt-3 text-base font-bold text-red-950 sm:text-lg">
            No API Connected
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs text-red-700 sm:text-sm">
            {apiError ||
              "No device models found because the backend API is disconnected or unreachable."}
          </p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-95"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
              <span>Retry Connection</span>
            </button>
          )}
        </div>
      ) : (
        /* Grid of Chipset Tiles */
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3.5">
          {tiles.map((item) => {
            const isSelected = selectedChipset === item.id;

            if (item.isSpecial === "other") {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectChipset(item.id)}
                  className={`flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition cursor-pointer ${
                    isSelected
                      ? "border-[#3b0764] bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.28)]"
                      : "border-dashed border-[#d1d5db] bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#7c3aed]/40 hover:bg-[#faf5ff]"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isSelected
                        ? "border-white/20 bg-white/10 text-white"
                        : "border-[#e5e7eb] bg-[#f9fafb] text-[#6b7280]"
                    }`}
                  >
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
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  </div>
                  <span className="mt-2.5 text-xs font-bold sm:text-sm">Other</span>
                  <span
                    className={`mt-0.5 text-[10px] ${
                      isSelected ? "text-purple-200" : "text-[#9ca3af]"
                    }`}
                  >
                    Can&apos;t find yours?
                  </span>
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectChipset(item.id)}
                className={`group flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition cursor-pointer ${
                  isSelected
                    ? "border-[#3b0764] bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.28)] ring-2 ring-[#7c3aed]/40"
                    : "border-[#e5e7eb] bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#7c3aed]/40 hover:bg-[#faf5ff]"
                }`}
              >
                {/* Chipset Icon / Logo */}
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-sm transition group-hover:scale-105`}
                >
                  {item.isSpecial === "intel" ? (
                    <span className="font-mono text-xs font-black tracking-tight">
                      intel
                    </span>
                  ) : (
                    <div className="flex flex-col items-center">
                      <svg
                        className="h-3 w-3 fill-current"
                        viewBox="0 0 170 170"
                        aria-hidden="true"
                      >
                        <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.58-7.71-11.64-14.01-6.1-9.47-10.9-20.09-14.42-31.84-3.52-11.75-5.28-23.01-5.28-33.79 0-14.15 3.4-25.96 10.2-35.43 6.8-9.47 15.44-14.3 25.9-14.49 4.8 0 10.15 1.25 16.05 3.75 5.9 2.5 9.77 3.84 11.6 4.02 1.43-.18 5.48-1.55 12.15-4.11 6.67-2.56 12.06-3.72 16.18-3.48 12.8.61 22.95 5.49 30.45 14.63-11.19 6.81-16.67 16.14-16.44 28 0 9.87 3.73 18.23 11.19 25.07 7.46 6.84 16.48 10.74 27.06 11.7-2.3 7.08-5.11 14.28-8.44 21.61zM119.22 31.84c0-7.31 2.66-14.4 7.98-21.27 5.32-6.87 11.95-11.2 19.89-13 1.06 7.44-.99 14.38-6.15 20.82-5.16 6.44-11.83 10.71-20.01 12.8-.23-.92-.47-1.87-.71-2.85-.67-2.17-1-4.34-1-6.5z" />
                      </svg>
                      <span className="text-[7px] font-black uppercase tracking-wider leading-none">
                        {item.badgeLabel}
                      </span>
                    </div>
                  )}
                </div>

                <span className="mt-2.5 text-xs font-bold sm:text-sm">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
