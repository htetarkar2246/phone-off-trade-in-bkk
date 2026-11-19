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
  family: "M1" | "M2" | "M3" | "M4" | "M5" | "Intel" | "Other";
  tier?: "Base" | "Pro" | "Max" | "Ultra";
  glow?: string;
  isSpecial?: "intel" | "other";
}

const CHIPSET_TILES: ChipsetItem[] = [
  // Row 1: M1 Family
  { id: "M1", label: "M1", family: "M1", tier: "Base" },
  { id: "M1 Pro", label: "M1 Pro", family: "M1", tier: "Pro" },
  { id: "M1 Max", label: "M1 Max", family: "M1", tier: "Max" },
  { id: "M1 Ultra", label: "M1 Ultra", family: "M1", tier: "Ultra" },

  // Row 2: M2 Family
  { id: "M2", label: "M2", family: "M2", tier: "Base" },
  { id: "M2 Pro", label: "M2 Pro", family: "M2", tier: "Pro" },
  { id: "M2 Max", label: "M2 Max", family: "M2", tier: "Max" },
  { id: "M2 Ultra", label: "M2 Ultra", family: "M2", tier: "Ultra" },

  // Row 3: M3 Family
  { id: "M3", label: "M3", family: "M3", tier: "Base" },
  { id: "M3 Pro", label: "M3 Pro", family: "M3", tier: "Pro" },
  { id: "M3 Max", label: "M3 Max", family: "M3", tier: "Max" },
  { id: "M3 Ultra", label: "M3 Ultra", family: "M3", tier: "Ultra" },

  // Row 4: M4 Family & M5
  { id: "M4", label: "M4", family: "M4", tier: "Base", glow: "from-teal-500/30" },
  { id: "M4 Pro", label: "M4 Pro", family: "M4", tier: "Pro", glow: "from-cyan-500/35" },
  { id: "M4 Max", label: "M4 Max", family: "M4", tier: "Max", glow: "from-fuchsia-500/30" },
  { id: "M5", label: "M5", family: "M5", tier: "Base", glow: "from-emerald-400/35" },

  // Row 5: Intel & Other
  { id: "Intel", label: "Intel", family: "Intel", isSpecial: "intel" },
  { id: "Other", label: "Other", family: "Other", isSpecial: "other" },
];

function AppleLogoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className || "h-3.5 w-3.5 fill-current"}
      viewBox="0 0 170 170"
      aria-hidden="true"
    >
      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.58-7.71-11.64-14.01-6.1-9.47-10.9-20.09-14.42-31.84-3.52-11.75-5.28-23.01-5.28-33.79 0-14.15 3.4-25.96 10.2-35.43 6.8-9.47 15.44-14.3 25.9-14.49 4.8 0 10.15 1.25 16.05 3.75 5.9 2.5 9.77 3.84 11.6 4.02 1.43-.18 5.48-1.55 12.15-4.11 6.67-2.56 12.06-3.72 16.18-3.48 12.8.61 22.95 5.49 30.45 14.63-11.19 6.81-16.67 16.14-16.44 28 0 9.87 3.73 18.23 11.19 25.07 7.46 6.84 16.48 10.74 27.06 11.7-2.3 7.08-5.11 14.28-8.44 21.61zM119.22 31.84c0-7.31 2.66-14.4 7.98-21.27 5.32-6.87 11.95-11.2 19.89-13 1.06 7.44-.99 14.38-6.15 20.82-5.16 6.44-11.83 10.71-20.01 12.8-.23-.92-.47-1.87-.71-2.85-.67-2.17-1-4.34-1-6.5z" />
    </svg>
  );
}

function IntelLogoIcon() {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#93c5fd] bg-white text-[#0071c5] shadow-xs">
      <svg className="h-7 w-7" viewBox="0 0 100 60" fill="currentColor">
        <path d="M43.7 32.3c-.3 0-.5.2-.5.5v13.6c0 .3.2.5.5.5s.5-.2.5-.5V32.8c0-.3-.2-.5-.5-.5zm-8.8 4.7c-2 0-3.3 1.3-3.3 3.4 0 2.2 1.3 3.5 3.3 3.5 1.9 0 3.2-1.3 3.2-3.5 0-2.1-1.3-3.4-3.2-3.4zm0 5.9c-1.4 0-2.2-1-2.2-2.5 0-1.4.8-2.4 2.2-2.4s2.2 1 2.2 2.4c0 1.5-.8 2.5-2.2 2.5zm-15.6-5.9c-1.9 0-3.3 1.3-3.3 3.4 0 2.2 1.4 3.5 3.3 3.5 1.2 0 2.3-.6 2.8-1.7v1.4c0 .3.2.5.5.5s.5-.2.5-.5V32.8c0-.3-.2-.5-.5-.5s-.5.2-.5.5v4.5c-.5-1-1.6-1.6-2.8-1.6zm.3 5.9c-1.4 0-2.2-1-2.2-2.5 0-1.4.8-2.4 2.2-2.4s2.2 1 2.2 2.4c0 1.5-.8 2.5-2.2 2.5zM7.2 32.8c0-.3-.2-.5-.5-.5s-.5.2-.5.5v13.6c0 .3.2.5.5.5s.5-.2.5-.5V32.8zm-.5-3.3c.4 0 .7-.3.7-.7s-.3-.7-.7-.7-.7.3-.7.7.3.7.7.7zm48.8 7.5v-2.3c0-.3-.2-.5-.5-.5s-.5.2-.5.5v11.7c0 .3.2.5.5.5s.5-.2.5-.5v-4.5c.5 1 1.6 1.6 2.8 1.6 1.9 0 3.3-1.3 3.3-3.4 0-2.2-1.4-3.5-3.3-3.5-1.2 0-2.3.6-2.8 1.6zm2.3 5.3c-1.4 0-2.2-1-2.2-2.4 0-1.5.8-2.5 2.2-2.5s2.2 1 2.2 2.5c0 1.4-.8 2.4-2.2 2.4zm-13.6-8.7c.4 0 .7-.3.7-.7s-.3-.7-.7-.7-.7.3-.7.7.3.7.7.7z" />
        <path d="M50 5C22.4 5 0 16.2 0 30s22.4 25 50 25c13.2 0 25.2-2.6 34.3-6.9.3-.1.4-.4.3-.7-.1-.3-.4-.4-.7-.3C75 51.3 63.3 53.8 50 53.8 23 53.8 1.2 43.1 1.2 30S23 6.2 50 6.2c26.2 0 47.6 10.1 48.7 23 .1.3.3.5.6.5.3 0 .5-.2.5-.5C98.7 15.6 76.8 5 50 5z" />
      </svg>
    </div>
  );
}

function ChipsetBadge({ item }: { item: ChipsetItem }) {
  if (item.isSpecial === "intel") {
    return <IntelLogoIcon />;
  }

  if (item.isSpecial === "other") {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e2e8f0] bg-[#f8fafc] text-[#64748b] shadow-xs">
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
    );
  }

  return (
    <div
      className={`relative flex h-12 w-12 sm:h-13 sm:w-13 flex-col items-center justify-center rounded-xl bg-black text-white shadow-sm overflow-hidden ${
        item.glow ? `bg-gradient-to-t ${item.glow} to-black` : ""
      }`}
    >
      <div className="flex items-center gap-0.5">
        <AppleLogoIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-white" />
        <span className="font-sans text-[11px] sm:text-xs font-black tracking-tight leading-none text-white">
          {item.family}
        </span>
      </div>

      {item.tier && item.tier !== "Base" && (
        <span
          className={`mt-0.5 text-[7px] sm:text-[7.5px] font-black uppercase tracking-wider leading-none ${
            item.tier === "Pro"
              ? "text-[#38bdf8]"
              : item.tier === "Max"
              ? "text-[#c084fc]"
              : "text-[#fbbf24]"
          }`}
        >
          {item.tier}
        </span>
      )}
    </div>
  );
}

export function MacChipsetSelector({
  selectedChipset,
  isLoading,
  apiError,
  onRetry,
  onSelectChipset,
}: MacChipsetSelectorProps) {
  const tiles = useMemo(() => CHIPSET_TILES, []);

  return (
    <div className="w-full">
      <div className="text-center">
        <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-[#111827]">
          Select Chipset
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#6b7280]">
          Choose your MacBook&apos;s processor to see available models
        </p>
      </div>

      {/* Loading state */}
      {isLoading ? (
        <div className="py-16 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#7c3aed] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="mt-4 text-sm font-medium text-[#6b7280]">
            Connecting to API and loading models...
          </p>
        </div>
      ) : apiError ? (
        /* Disconnected / No API / Empty state */
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50/60 p-6 text-center sm:p-8">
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
        /* Grid of Chipset Tiles - exactly matching design */
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
          {tiles.map((item) => {
            const isSelected = selectedChipset === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectChipset(item.id)}
                className={`group flex min-h-[136px] sm:min-h-[148px] flex-col items-center justify-center rounded-2xl p-4 text-center transition cursor-pointer bg-white ${
                  item.isSpecial === "other"
                    ? isSelected
                      ? "border-2 border-[#64748b] shadow-sm"
                      : "border border-dashed border-[#d1d5db] hover:border-[#94a3b8]"
                    : isSelected
                    ? "border-2 border-[#64748b] shadow-sm"
                    : "border border-[#e5e7eb] shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-[#94a3b8]"
                }`}
              >
                {/* Chipset Icon Badge */}
                <div className="transition group-hover:scale-105">
                  <ChipsetBadge item={item} />
                </div>

                {/* Label */}
                <span className="mt-3 text-sm font-bold text-[#111827]">
                  {item.label}
                </span>

                {/* Subtitle for Other */}
                {item.isSpecial === "other" && (
                  <span className="mt-0.5 text-[11px] text-[#9ca3af]">
                    Can&apos;t find yours?
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
