"use client";

import { useId, useMemo, useRef } from "react";
import type { ChipsetCategory, MacModel } from "@/lib/mac-data";

interface MacModelSelectorProps {
  models: MacModel[];
  selectedChipset: ChipsetCategory;
  selectedModelId: string | null;
  onSelectModel: (model: MacModel) => void;
  onBackToChipsets: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function MacModelSelector({
  models,
  selectedChipset,
  selectedModelId,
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

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e9d5ff] bg-[#faf5ff] px-3 py-1 text-xs font-semibold text-[#6d28d9]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7c3aed]" />
          <span>{selectedChipset} Chip</span>
        </span>
      </div>

      <h2 className="font-display mt-3 text-center text-[18px] font-bold text-[#111827] sm:text-[20px]">
        Select MacBook Model
      </h2>
      <p className="mt-1 text-center text-xs text-[#6b7280] sm:text-[13.5px]">
        Choose your exact MacBook model to get an accurate trade-in estimate
      </p>

      {/* Search Input */}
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
          ref={searchInputRef}
          id={searchInputId}
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by model number (e.g. A2337) or specs..."
          aria-label="Search by model number or specifications"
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
        <div
          role="listbox"
          aria-label="MacBook models"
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
                {/* Device name */}
                <div className="flex items-start justify-between">
                  <div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isSelected ? "text-white/70" : "text-[#9ca3af]"
                      }`}
                    >
                      DEVICE
                    </span>
                    <h3 className="text-xs font-bold sm:text-[13.5px]">
                      {item.deviceName}
                    </h3>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[#faf5ff] text-[#6d28d9] border border-[#e9d5ff]"
                    }`}
                  >
                    {item.modelNo}
                  </span>
                </div>

                {/* Specs */}
                <div
                  className={`mt-2.5 space-y-1 text-xs ${
                    isSelected ? "text-white/80" : "text-[#4b5563]"
                  }`}
                >
                  <p className="line-clamp-1">
                    <strong>Processor:</strong> {item.processor}
                  </p>
                  <p>
                    <strong>Memory &amp; Storage:</strong> {item.memory} · {item.ssd}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
