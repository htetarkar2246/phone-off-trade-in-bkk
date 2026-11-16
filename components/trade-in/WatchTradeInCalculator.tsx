"use client";

import Image from "next/image";
import { useState } from "react";
import {
  calculateWatchEstimate,
  getFirstMissingWatchConditionId,
  isWatchConditionComplete,
  WATCH_MODELS,
  type WatchConditionAnswers,
  type WatchConditionQuestionId,
  type WatchEstimate,
  type WatchModel,
} from "@/lib/watch-data";
import { CategoryNav } from "./CategoryNav";
import { Stepper } from "./Stepper";
import { WatchConditionAssessor } from "./WatchConditionAssessor";
import { WatchEstimateSummary } from "./WatchEstimateSummary";
import { WatchModelSelector } from "./WatchModelSelector";
import { WatchTermsAndConditions } from "./WatchTermsAndConditions";

export function WatchTradeInCalculator() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedModel, setSelectedModel] = useState<WatchModel | null>(null);
  const [conditionAnswers, setConditionAnswers] =
    useState<WatchConditionAnswers>({ batteryHealth: 100 });
  const [showValidationErrors, setShowValidationErrors] = useState(false);

  const canProceedFromStep1 = selectedModel !== null;
  const canProceedFromStep2 = isWatchConditionComplete(conditionAnswers);

  function handleSelectCondition(
    questionId: WatchConditionQuestionId,
    value: string
  ) {
    setConditionAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  }

  function handleChangeBattery(batteryHealth: number) {
    setConditionAnswers((prev) => ({
      ...prev,
      batteryHealth,
    }));
  }

  function handleBack() {
    setShowValidationErrors(false);
    if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(2);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleNext() {
    if (step === 1 && canProceedFromStep1) {
      setShowValidationErrors(false);
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (step === 2) {
      if (canProceedFromStep2) {
        setShowValidationErrors(false);
        setStep(3);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setShowValidationErrors(true);
        const firstMissing = getFirstMissingWatchConditionId(conditionAnswers);
        if (firstMissing) {
          const el = document.getElementById(`condition-${firstMissing}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            const button = el.querySelector<HTMLElement>(
              "button, input, [tabindex]:not([tabindex='-1'])"
            );
            button?.focus({ preventScroll: true });
          }
        }
      }
    } else if (step === 3) {
      handleStartOver();
    }
  }

  function handleStartOver() {
    setStep(1);
    setSelectedModel(null);
    setConditionAnswers({ batteryHealth: 100 });
    setShowValidationErrors(false);
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const estimate: WatchEstimate | null =
    step === 3 && selectedModel
      ? calculateWatchEstimate(selectedModel, conditionAnswers)
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="mx-auto flex w-full max-w-[900px] flex-1 flex-col items-center px-5 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-10">
        {/* Header & Logo */}
        <header className="flex flex-col items-center text-center">
          <Image
            src="/xtrasure-isure-logo.png"
            alt="XtraSure | iSure"
            width={1000}
            height={325}
            priority
            className="h-7 w-auto sm:h-9"
          />
          <h1 className="font-display mt-4 text-[22px] font-bold tracking-tight text-[#111827] sm:mt-5 sm:text-[32px]">
            Apple Watch Trade-in Calculator
          </h1>
          <p className="mt-1.5 text-[13px] text-[#6b7280] sm:mt-2 sm:text-[15px]">
            Get an instant estimate for your Apple Watch trade-in value
          </p>

          <div className="mt-5">
            <CategoryNav />
          </div>
        </header>

        {/* Stepper with progress bar */}
        <div className="mt-6 w-full sm:mt-7">
          <Stepper currentStep={step} onStepSelect={setStep} />
        </div>

        {/* Terms and Conditions Pill */}
        <div className="mt-4 w-full sm:mt-5">
          <WatchTermsAndConditions />
        </div>

        {/* Step 1: Model Selection */}
        {step === 1 && (
          <section
            aria-label="Select Apple Watch model"
            className="mt-4 w-full rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:mt-5 sm:px-8 sm:py-7"
          >
            <WatchModelSelector
              models={WATCH_MODELS}
              selectedModelId={selectedModel?.id ?? null}
              onSelectModel={(model) => setSelectedModel(model)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </section>
        )}

        {/* Step 2: Condition Assessor */}
        {step === 2 && selectedModel && (
          <section
            aria-label="Assess Apple Watch condition"
            className="mt-4 w-full rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:mt-5 sm:px-8 sm:py-7"
          >
            <WatchConditionAssessor
              selectedModel={selectedModel}
              answers={conditionAnswers}
              onSelectCondition={handleSelectCondition}
              onChangeBattery={handleChangeBattery}
              showValidationErrors={showValidationErrors}
            />
          </section>
        )}

        {/* Step 3: Estimate Summary */}
        {step === 3 && estimate && (
          <section
            aria-label="Apple Watch trade-in estimate summary"
            className="mt-4 w-full sm:mt-5"
          >
            <WatchEstimateSummary estimate={estimate} />
          </section>
        )}
      </main>

      {/* Sticky Bottom Actions Bar */}
      <footer className="sticky bottom-0 z-20 border-t border-[#f1f5f9] bg-white/95 px-5 py-3.5 backdrop-blur-md sm:px-8">
        <div className="mx-auto flex w-full max-w-[900px] items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className={`inline-flex items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2 text-xs font-semibold sm:text-sm transition ${
              step === 1
                ? "cursor-not-allowed opacity-40 text-[#9ca3af]"
                : "cursor-pointer text-[#374151] hover:bg-[#f9fafb] hover:border-[#d1d5db]"
            }`}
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
            <span>Back</span>
          </button>

          {step === 3 ? (
            <button
              type="button"
              onClick={handleStartOver}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4c1d95] to-[#7c3aed] px-5 py-2 text-xs font-semibold text-white shadow-xs transition hover:from-[#3b0764] hover:to-[#6d28d9] sm:text-sm"
            >
              <span>Start Over</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M15.312 11.424a5.5 5.5 0 01-9.201 2.466l-.312-.311h2.433a.75.75 0 000-1.5H3.75a.75.75 0 00-.75.75v4.482a.75.75 0 001.5 0v-2.186l.487.487a7 7 0 0011.83-3.151.75.75 0 00-1.505-.337zM4.688 8.576a5.5 5.5 0 019.201-2.466l.312.311h-2.433a.75.75 0 000 1.5h4.482a.75.75 0 00.75-.75V2.689a.75.75 0 00-1.5 0v2.186l-.487-.487A7 7 0 003.183 7.54a.75.75 0 001.505.337z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              disabled={step === 1 && !canProceedFromStep1}
              className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-semibold text-white shadow-xs transition sm:text-sm ${
                step === 1 && !canProceedFromStep1
                  ? "cursor-not-allowed bg-[#9ca3af] opacity-50"
                  : "cursor-pointer bg-gradient-to-r from-[#4c1d95] to-[#7c3aed] hover:from-[#3b0764] hover:to-[#6d28d9]"
              }`}
            >
              <span>{step === 2 ? "Continue" : "Next"}</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}

