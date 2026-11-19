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
        return m.chipset.toLowerCase().includes("intel") || m.chipset === "Other";
      }
      return m.chipset === selectedChipset;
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
    <div>
      {/* Top back navigation + Chipset badge */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToChipsets}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#5b21b6] hover:text-[#4c1d95] hover:underline"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z"
              clipRule="evenodd"
            />
          </svg>
          <span>Change Chipset</span>
        </button>

        <span className="inline-flex items-center rounded-full border border-[#e9d5ff] bg-[#faf5ff] px-2.5 py-0.5 text-xs font-bold text-[#6d28d9]">
          {selectedChipset}
        </span>
      </div>

      <h2 className="font-display mt-4 text-center text-[18px] font-bold text-[#111827] sm:text-[20px]">
        Select Your Mac Model
      </h2>
      <p className="mt-1 text-center text-xs text-[#6b7280] sm:text-[13.5px]">
        Choose your exact Mac configuration to calculate the trade-in value
      </p>

      {/* Loading state */}
      {isLoading ? (
        <div className="py-12 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#5b21b6] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="mt-4 text-sm font-medium text-[#6b7280]">
            Connecting to API and loading models...
          </p>
        </div>
      ) : apiError || models.length === 0 ? (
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
        <>
          {/* Search box */}
          <div className="relative mt-5 sm:mt-6">
            <label htmlFor={searchInputId} className="sr-only">
              Search Mac models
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
              placeholder="Search by model name, RAM, storage..."
              className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-10 text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:border-[#5b21b6] focus:outline-none focus:ring-2 focus:ring-[#5b21b6]/15"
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

          {/* Model Counter row */}
          <div className="mt-3 flex items-center justify-between text-xs text-[#6b7280]">
            <span>
              Showing {filteredModels.length} models for {selectedChipset}
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="font-semibold text-[#5b21b6] hover:underline"
              >
                Reset search
              </button>
            )}
          </div>

          {/* Models Grid */}
          {filteredModels.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-[#e5e7eb] px-6 py-10 text-center">
              <p className="text-sm font-medium text-[#4b5563]">
                No Mac models found matching &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="mt-3 text-sm font-semibold text-[#5b21b6] hover:underline"
              >
                Reset search
              </button>
            </div>
          ) : (
            <div
              role="listbox"
              aria-label="Mac models"
              className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {filteredModels.map((item) => {
                const isSelected = item.id === selectedModelId;

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => onSelectModel(item)}
                    className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-[#3b0764] bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.28)]"
                        : "border-[#e5e7eb] bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#7c3aed]/40 hover:bg-[#faf5ff]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-bold truncate ${
                            isSelected ? "text-white" : "text-[#111827]"
                          }`}
                        >
                          {item.deviceName}
                        </p>
                        <p
                          className={`mt-1 text-xs truncate ${
                            isSelected ? "text-purple-200" : "text-[#6b7280]"
                          }`}
                        >
                          {item.processor || item.chipset}
                        </p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          isSelected
                            ? "bg-white/20 text-white"
                            : "bg-[#f3f4f6] text-[#4b5563]"
                        }`}
                      >
                        {item.ssd || item.memory || item.chipset}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t pt-2.5 text-[11px]">
                      <span
                        className={
                          isSelected ? "text-purple-200" : "text-[#9ca3af]"
                        }
                      >
                        {item.modelNo ? `Model: ${item.modelNo}` : item.label}
                      </span>
                      <span
                        className={`font-semibold ${
                          isSelected ? "text-white" : "text-[#5b21b6]"
                        }`}
                      >
                        Select →
                      </span>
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
