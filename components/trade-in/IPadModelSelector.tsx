"use client";

import { useMemo } from "react";
import type { IPadModel } from "@/lib/ipad-data";

interface IPadModelSelectorProps {
  models: IPadModel[];
  searchQuery: string;
  selectedModelId: string | null;
  onSearchChange: (query: string) => void;
  onSelectModel: (model: IPadModel) => void;
  onResetSearch: () => void;
}

export function IPadModelSelector({
  models,
  searchQuery,
  selectedModelId,
  onSearchChange,
  onSelectModel,
  onResetSearch,
}: IPadModelSelectorProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredModels = useMemo(() => {
    if (!normalizedQuery) return models;
    return models.filter((m) =>
      m.label.toLowerCase().includes(normalizedQuery)
    );
  }, [models, normalizedQuery]);

  return (
    <div className="rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:px-8 sm:py-8">
      {/* Icon & Title */}
      <div className="flex flex-col items-center text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-xs">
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
            <rect width="18" height="20" x="3" y="2" rx="2" />
            <line x1="12" x2="12.01" y1="18" y2="18" />
          </svg>
        </div>

        <h2 className="font-display mt-3.5 text-lg font-bold text-[#111827] sm:text-xl">
          Select Your iPad Model
        </h2>
        <p className="mt-1 text-xs text-[#6b7280] sm:text-[13.5px]">
          Choose your iPad model to get an accurate trade-in estimate
        </p>
      </div>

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
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search iPad models..."
          aria-label="Search iPad models"
          className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-10 text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:border-[#5b21b6] focus:outline-none focus:ring-2 focus:ring-[#5b21b6]/15"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={onResetSearch}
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
          Showing {filteredModels.length} of {models.length} iPad models
        </span>
        <button
          type="button"
          onClick={onResetSearch}
          className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#5b21b6] hover:underline"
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
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
            <path d="M16 16h5v5" />
          </svg>
          <span>Refresh</span>
        </button>
      </div>

      {/* Model Grid */}
      {filteredModels.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#e5e7eb] px-6 py-10 text-center">
          <p className="text-sm font-medium text-[#4b5563]">
            No iPad models found matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={onResetSearch}
            className="mt-3 text-sm font-semibold text-[#5b21b6] hover:underline"
          >
            Reset search
          </button>
        </div>
      ) : (
        <div
          role="listbox"
          aria-label="iPad models"
          className="mt-4 grid max-h-[460px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2 sm:gap-3 md:grid-cols-3"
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
                className={`flex cursor-pointer items-center justify-center rounded-xl border px-3.5 py-3.5 text-center text-xs font-bold transition sm:text-[13px] ${
                  isSelected
                    ? "border-[#3b0764] bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.28)]"
                    : "border-[#e5e7eb] bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#7c3aed]/40 hover:bg-[#faf5ff]"
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

