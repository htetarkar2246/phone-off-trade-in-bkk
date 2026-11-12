"use client";

import type { IPhoneModel } from "@/lib/trade-in";

export const MOBILE_INITIAL_MODEL_COUNT = 10;

interface ModelSelectorProps {
  models: IPhoneModel[];
  searchQuery: string;
  selectedModelId: string | null;
  showAllMobile: boolean;
  onSearchChange: (query: string) => void;
  onSelectModel: (model: IPhoneModel) => void;
  onToggleShowAllMobile: () => void;
}

export function ModelSelector({
  models,
  searchQuery,
  selectedModelId,
  showAllMobile,
  onSearchChange,
  onSelectModel,
  onToggleShowAllMobile,
}: ModelSelectorProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredModels = normalizedQuery
    ? models.filter((model) =>
        model.label.toLowerCase().includes(normalizedQuery)
      )
    : models;
  const remainingMobileCount =
    filteredModels.length - MOBILE_INITIAL_MODEL_COUNT;
  const showMobileToggle = !normalizedQuery && remainingMobileCount > 0;

  return (
    <div>
      <h2 className="font-display text-center text-[18px] font-bold text-[#111827] sm:text-[20px]">
        Select iPhone Model
      </h2>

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
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search iPhone models..."
          aria-label="Search iPhone models"
          className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-10 text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:border-[#5b21b6] focus:outline-none focus:ring-2 focus:ring-[#5b21b6]/15"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute inset-y-0 right-3 flex items-center text-xs font-medium text-[#6b7280] hover:text-[#111827]"
          >
            Clear
          </button>
        )}
      </div>

      {filteredModels.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#e5e7eb] px-6 py-10 text-center">
          <p className="text-sm font-medium text-[#4b5563]">
            No iPhone models found matching &ldquo;{searchQuery}&rdquo;.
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
          aria-label="iPhone models"
          className="mt-5 grid grid-cols-1 gap-3 sm:mt-5 sm:max-h-[340px] sm:grid-cols-2 sm:gap-3 sm:overflow-y-auto sm:pr-1.5 md:grid-cols-3"
        >
          {filteredModels.map((model, index) => {
            const isSelected = model.id === selectedModelId;
            const hideOnMobile =
              !showAllMobile &&
              !normalizedQuery &&
              index >= MOBILE_INITIAL_MODEL_COUNT;

            return (
              <button
                key={model.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => onSelectModel(model)}
                className={`${hideOnMobile ? "hidden sm:block" : "block"} cursor-pointer rounded-xl border px-4 py-3 text-center text-[13px] font-bold transition ${
                  isSelected
                    ? "border-[#3b0764] bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] text-white shadow-[0_2px_8px_rgba(76,29,149,0.28)]"
                    : "border-[#e5e7eb] bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#7c3aed]/40 hover:bg-[#faf5ff]"
                }`}
              >
                {model.label}
              </button>
            );
          })}
        </div>
      )}

      {showMobileToggle && (
        <div className="mt-3 sm:hidden">
          <button
            type="button"
            onClick={onToggleShowAllMobile}
            aria-expanded={showAllMobile}
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#e9d5ff] bg-[#faf5ff] px-4 py-3 text-[13px] font-semibold text-[#5b21b6] transition hover:bg-[#f3e8ff] active:scale-[0.99]"
          >
            <span>
              {showAllMobile
                ? "Show Fewer Models"
                : `Show ${remainingMobileCount} More Models`}
            </span>
            <svg
              className={`h-4 w-4 transition-transform ${
                showAllMobile ? "rotate-180" : ""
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
      )}
    </div>
  );
}
