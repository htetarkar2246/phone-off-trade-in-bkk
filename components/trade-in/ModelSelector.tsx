"use client";

import type { IPhoneModel } from "@/lib/trade-in";

export const MOBILE_INITIAL_MODEL_COUNT = 10;

interface ModelSelectorProps {
  models: IPhoneModel[];
  searchQuery: string;
  selectedModelId: string | null;
  showAllMobile?: boolean;
  isLoading?: boolean;
  apiError?: string | null;
  onRetry?: () => void;
  onSearchChange: (query: string) => void;
  onSelectModel: (model: IPhoneModel) => void;
  onToggleShowAllMobile?: () => void;
  onResetSearch?: () => void;
}

export function ModelSelector({
  models,
  searchQuery,
  selectedModelId,
  showAllMobile,
  isLoading,
  apiError,
  onRetry,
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

      {/* Loading state */}
      {isLoading ? (
        <div className="py-12 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#d94200] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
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
              className="w-full rounded-xl border border-[#e5e7eb] bg-white py-2.5 pl-10 pr-10 text-sm text-[#111827] placeholder:text-[#9ca3af] transition focus:border-[#d94200] focus:outline-none focus:ring-2 focus:ring-[#d94200]/15"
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
                className="mt-3 text-sm font-semibold text-[#d94200] hover:underline"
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
                        ? "border-[#c23800] bg-gradient-to-r from-[#b83700] via-[#fe4e00] to-[#d94200] text-white shadow-[0_2px_8px_rgba(254,78,0,0.28)]"
                        : "border-[#e5e7eb] bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[#fe4e00]/40 hover:bg-[#fff4ee]"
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
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#ffd6c2] bg-[#fff4ee] px-4 py-3 text-[13px] font-semibold text-[#d94200] transition hover:bg-[#ffe8dc] active:scale-[0.99]"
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
        </>
      )}
    </div>
  );
}
