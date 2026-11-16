"use client";

import { useId, useMemo, useRef } from "react";
import type { WatchModel } from "@/lib/watch-data";

interface WatchModelSelectorProps {
  models: WatchModel[];
  selectedModelId: string | null;
  onSelectModel: (model: WatchModel) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function WatchModelSelector({
  models,
  selectedModelId,
  onSelectModel,
  searchQuery,
  onSearchChange,
}: WatchModelSelectorProps) {
  const searchInputId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const filteredModels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return models;
    return models.filter((m) => {
      return (
        m.name.toLowerCase().includes(q) ||
        m.caseSize.toLowerCase().includes(q) ||
        m.connectivity.toLowerCase().includes(q) ||
        m.series.toLowerCase().includes(q)
      );
    });
  }, [models, searchQuery]);

  return (
    <div>
      <h2 className="font-display text-center text-[18px] font-bold text-[#111827] sm:text-[20px]">
        Select Apple Watch Model
      </h2>
      <p className="mt-1 text-center text-xs text-[#6b7280] sm:text-[13.5px]">
        Choose your Apple Watch model to get an accurate trade-in estimate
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
          placeholder="Search Apple Watch models..."
          aria-label="Search Apple Watch models"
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

      {/* Counter */}
      <div className="mt-3 flex items-center justify-between text-xs text-[#6b7280]">
        <span>
          Showing {filteredModels.length} of {models.length} models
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

      {/* Model Grid */}
      {filteredModels.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#e5e7eb] px-6 py-10 text-center">
          <p className="text-sm font-medium text-[#4b5563]">
            No Apple Watch models found matching &ldquo;{searchQuery}&rdquo;.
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
          aria-label="Apple Watch models"
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {filteredModels.map((model) => {
            const isSelected = model.id === selectedModelId;
            return (
              <button
                key={model.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => onSelectModel(model)}
                className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? "border-[#3b0764] bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.28)]"
                    : "border-[#e5e7eb] bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#7c3aed]/40 hover:bg-[#faf5ff]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs sm:text-[13.5px]">
                    {model.name}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[#faf5ff] text-[#6d28d9] border border-[#e9d5ff]"
                    }`}
                  >
                    {model.connectivity}
                  </span>
                </div>
                <div
                  className={`mt-1 text-xs ${
                    isSelected ? "text-white/80" : "text-[#6b7280]"
                  }`}
                >
                  Case size: {model.caseSize}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
