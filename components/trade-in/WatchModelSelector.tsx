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
    <div className="flex flex-col">
      <div className="text-center">
        <h2 className="font-display text-base font-bold tracking-widest text-[#111827] uppercase sm:text-lg">
          Which Apple Watch are you trading in?
        </h2>
        <p className="mt-1 text-xs text-[#6b7280] sm:text-sm">
          Select a model to get an accurate trade-in estimate
        </p>
      </div>

      {/* Search Input */}
      <div className="relative mt-5 w-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#9ca3af]">
          <svg
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <input
          ref={searchInputRef}
          id={searchInputId}
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search models..."
          className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-9 text-xs sm:text-sm text-[#111827] placeholder-[#9ca3af] transition focus:border-[#7c3aed] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]/20"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#9ca3af] hover:text-[#4b5563]"
            aria-label="Clear search"
          >
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Model Grid */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        {filteredModels.length === 0 ? (
          <div className="col-span-full py-10 text-center text-xs sm:text-sm text-[#6b7280]">
            No Apple Watch models found matching &quot;{searchQuery}&quot;
          </div>
        ) : (
          filteredModels.map((model) => {
            const isSelected = model.id === selectedModelId;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => onSelectModel(model)}
                className={`flex flex-col items-start justify-center rounded-xl border p-3.5 sm:p-4 text-left transition ${
                  isSelected
                    ? "border-[#7c3aed] bg-[#faf5ff] ring-2 ring-[#7c3aed]/30 shadow-xs"
                    : "border-[#e5e7eb] bg-white hover:border-[#c084fc] hover:bg-[#faf5ff]/40 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                }`}
              >
                <span className="font-semibold text-xs sm:text-[13.5px] text-[#111827]">
                  {model.name}
                </span>
                <span className="mt-1 text-[11px] sm:text-xs text-[#6b7280]">
                  {model.caseSize} · {model.connectivity}
                </span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
