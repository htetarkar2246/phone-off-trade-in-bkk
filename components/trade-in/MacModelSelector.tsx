"use client";

import { useMemo } from "react";
import type { ChipsetCategory, MacModel } from "@/lib/mac-data";

interface MacModelSelectorProps {
  models: MacModel[];
  selectedChipset: ChipsetCategory | null;
  selectedModelId: string | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectModel: (model: MacModel) => void;
  onBackToChipset: () => void;
}

export function MacModelSelector({
  models,
  selectedChipset,
  selectedModelId,
  searchQuery,
  onSearchChange,
  onSelectModel,
  onBackToChipset,
}: MacModelSelectorProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredModels = useMemo(() => {
    let result = models;
    if (selectedChipset && selectedChipset !== "Other") {
      result = result.filter(
        (m) => m.chipset.toLowerCase() === selectedChipset.toLowerCase()
      );
    }
    if (normalizedQuery) {
      result = result.filter(
        (m) =>
          m.deviceName.toLowerCase().includes(normalizedQuery) ||
          m.modelNo.toLowerCase().includes(normalizedQuery) ||
          m.processor.toLowerCase().includes(normalizedQuery) ||
          m.memory.toLowerCase().includes(normalizedQuery) ||
          m.ssd.toLowerCase().includes(normalizedQuery)
      );
    }
    return result;
  }, [models, selectedChipset, normalizedQuery]);

  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-8">
      {/* Back button */}
      <div>
        <button
          type="button"
          onClick={onBackToChipset}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#6b7280] transition hover:text-[#111827]"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Back</span>
        </button>
      </div>

      <div className="mt-2 text-center">
        <h2 className="font-display text-xl font-bold text-[#111827] sm:text-2xl">
          Select Model
        </h2>
        <p className="mt-1 text-xs text-[#6b7280] sm:text-sm">
          Choose your exact MacBook model
        </p>

        {selectedChipset && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#e9d5ff] bg-[#faf5ff] px-3 py-1 text-xs font-bold text-[#6d28d9]">
            <svg
              className="h-3.5 w-3.5 text-[#7c3aed]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M9 3v18" />
              <path d="M15 3v18" />
              <path d="M3 9h18" />
              <path d="M3 15h18" />
            </svg>
            <span>{selectedChipset} Chip Selected</span>
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative mt-5 sm:mt-6">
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
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by model number or specifications..."
          aria-label="Search by model number or specifications"
          className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-10 text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:border-[#5b21b6] focus:outline-none focus:ring-2 focus:ring-[#5b21b6]/15"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute inset-y-0 right-3 flex items-center text-xs font-semibold text-[#6b7280] hover:text-[#111827]"
          >
            ✕
          </button>
        )}
      </div>

      {/* Models Grid */}
      {filteredModels.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#e5e7eb] px-6 py-10 text-center">
          <p className="text-sm font-medium text-[#4b5563]">
            No MacBook models found matching &ldquo;{searchQuery}&rdquo;.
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
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {filteredModels.map((item) => {
            const isSelected = item.id === selectedModelId;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectModel(item)}
                className={`flex flex-col rounded-xl border p-4 text-left transition cursor-pointer ${
                  isSelected
                    ? "border-[#4c1d95] bg-[#faf5ff] ring-2 ring-[#4c1d95]/20 shadow-md"
                    : "border-[#e5e7eb] bg-white hover:border-[#7c3aed]/40 hover:bg-gray-50/70 shadow-xs"
                }`}
              >
                {/* Device name */}
                <div className="flex items-start gap-2">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7c3aed]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="14" x="2" y="3" rx="2" />
                    <line x1="8" x2="16" y1="21" y2="21" />
                    <line x1="12" x2="12" y1="17" y2="21" />
                  </svg>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                      DEVICE
                    </span>
                    <h3 className="text-xs font-bold text-[#111827] sm:text-[13px]">
                      {item.deviceName}
                    </h3>
                  </div>
                </div>

                {/* Chipset */}
                <div className="mt-2.5 flex items-start gap-2 text-xs text-[#4b5563]">
                  <svg
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9ca3af]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M9 3v18" />
                    <path d="M15 3v18" />
                  </svg>
                  <div>
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#9ca3af]">
                      CHIPSET
                    </span>
                    <p className="font-medium text-[#111827]">{item.processor}</p>
                  </div>
                </div>

                {/* Storage & Model No row */}
                <div className="mt-2.5 flex items-center justify-between border-t border-[#f3f4f6] pt-2.5 text-xs">
                  <div className="flex items-center gap-1.5">
                    <svg
                      className="h-3.5 w-3.5 text-[#9ca3af]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                    </svg>
                    <div>
                      <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#9ca3af]">
                        STORAGE
                      </span>
                      <p className="font-bold text-[#111827]">
                        {item.memory} · {item.ssd}
                      </p>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#9ca3af]">
                      MODEL NO.
                    </span>
                    <p className="font-bold text-[#4c1d95]">{item.modelNo}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

