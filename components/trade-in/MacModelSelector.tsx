"use client";

import { useId, useMemo, useRef } from "react";
import type { ChipsetCategory, MacModel } from "@/lib/mac-data";

interface MacModelSelectorProps {
  models: MacModel[];
  selectedChipset: ChipsetCategory;
  selectedModelId: string | null;
  isLoading?: boolean;
  apiError?: string | null;
  onRetry?: () => void;
  onSelectModel: (model: MacModel) => void;
  onBackToChipsets: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function MacModelSelector({
  models,
  selectedChipset,
  selectedModelId,
  isLoading,
  apiError,
  onRetry,
  onSelectModel,
  onBackToChipsets,
  searchQuery,
  onSearchChange,
}: MacModelSelectorProps) {
  const searchInputId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredModels = useMemo(() => {
    // 1. Filter by selected chipset
    const byChipset = models.filter((m) => {
      if (selectedChipset === "Other") {
        return (
          m.chipset.toLowerCase().includes("intel") ||
          m.chipset === "Other" ||
          !m.chipset
        );
      }
      return m.chipset.toLowerCase() === selectedChipset.toLowerCase();
    });

    // 2. Filter by search query
    const q = searchQuery.trim().toLowerCase();
    if (!q) return byChipset;

    return byChipset.filter((m) => {
      return (
        m.modelNo.toLowerCase().includes(q) ||
        m.deviceName.toLowerCase().includes(q) ||
        m.label.toLowerCase().includes(q) ||
        m.processor.toLowerCase().includes(q) ||
        m.memory.toLowerCase().includes(q) ||
        m.ssd.toLowerCase().includes(q)
      );
    });
  }, [models, selectedChipset, searchQuery]);

  return (
    <div className="w-full">
      {/* Back button */}
      <div className="flex items-center">
        <button
          type="button"
          onClick={onBackToChipsets}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#111827] hover:text-[#7c3aed] transition"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Back</span>
        </button>
      </div>

      {/* Header */}
      <div className="text-center">
        <h2 className="font-display text-[22px] sm:text-[26px] font-bold text-[#111827]">
          Select Model
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#6b7280]">
          Choose your exact MacBook model
        </p>

        {/* Selected Chipset Pill */}
        <div className="mt-3 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e9d5ff] bg-[#faf5ff] px-3 py-1 text-xs font-semibold text-[#7c3aed] shadow-xs">
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="16" height="16" x="4" y="4" rx="2" />
              <rect width="6" height="6" x="9" y="9" rx="1" />
              <path d="M15 2v2" />
              <path d="M15 20v2" />
              <path d="M2 15h2" />
              <path d="M2 9h2" />
              <path d="M20 15h2" />
              <path d="M20 9h2" />
              <path d="M9 2v2" />
              <path d="M9 20v2" />
            </svg>
            <span>{selectedChipset} Chip Selected</span>
          </span>
        </div>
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
        <>
          {/* Search box matching screenshot */}
          <div className="relative mt-6">
            <label htmlFor={searchInputId} className="sr-only">
              Search by model number or specifications
            </label>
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
              id={searchInputId}
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by model number or specifications..."
              className="w-full rounded-xl border border-[#e5e7eb] bg-white py-3 pl-10 pr-10 text-xs sm:text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:border-[#7c3aed] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-[#6b7280] hover:text-[#111827]"
              >
                ✕
              </button>
            )}
          </div>

          {/* Models Grid - 2 columns exactly matching screenshot */}
          {filteredModels.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-[#e5e7eb] px-6 py-12 text-center">
              <p className="text-sm font-medium text-[#4b5563]">
                No MacBook models found matching &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="mt-3 text-xs sm:text-sm font-semibold text-[#7c3aed] hover:underline cursor-pointer"
              >
                Reset search
              </button>
            </div>
          ) : (
            <div
              role="listbox"
              aria-label="Mac models"
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 max-h-[560px] overflow-y-auto pr-1"
            >
              {filteredModels.map((item) => {
                const isSelected = item.id === selectedModelId;

                const storageDisplay = [item.memory, item.ssd]
                  .filter(Boolean)
                  .join(" · ") || item.ssd || "8GB · 256GB";

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => onSelectModel(item)}
                    className={`cursor-pointer rounded-2xl border p-5 text-left transition bg-white ${
                      isSelected
                        ? "border-2 border-[#64748b] shadow-md ring-1 ring-[#64748b]"
                        : "border-[#e5e7eb] shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-[#7c3aed]/60 hover:shadow-xs"
                    }`}
                  >
                    {/* DEVICE */}
                    <div>
                      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#6b7280] uppercase tracking-wider">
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
                      <p className="mt-1 text-sm sm:text-[14.5px] font-bold text-[#111827]">
                        {item.deviceName}
                      </p>
                    </div>

                    {/* CHIPSET */}
                    <div className="mt-3">
                      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#6b7280] uppercase tracking-wider">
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
                      <p className="mt-0.5 text-xs text-[#374151]">
                        {item.processor || `${item.chipset} chip`}
                      </p>
                    </div>

                    {/* STORAGE */}
                    <div className="mt-3">
                      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#6b7280] uppercase tracking-wider">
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
                      <p className="mt-0.5 text-xs text-[#374151]">
                        {storageDisplay}
                      </p>
                    </div>

                    {/* MODEL NO. */}
                    <div className="mt-3">
                      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#6b7280] uppercase tracking-wider">
                        <span className="text-[#9ca3af] font-mono">#</span>
                        <span>MODEL NO.</span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-[#374151]">
                        {item.modelNo || "A2337"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
