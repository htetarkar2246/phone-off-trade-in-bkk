"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  calculateMacEstimate,
  getFirstMissingMacConditionId,
  isMacConditionComplete,
  type ChipsetCategory,
  type MacConditionAnswers,
  type MacEstimate,
  type MacModel,
} from "@/lib/mac-data";
import { fetchMacModels, submitEstimate, type EstimateResult } from "@/lib/api";
import { CategoryNav } from "./CategoryNav";
import { MacChipsetSelector } from "./MacChipsetSelector";
import { MacConditionAssessor } from "./MacConditionAssessor";
import { MacEstimateSummary } from "./MacEstimateSummary";
import { MacModelSelector } from "./MacModelSelector";
import { MacStepper } from "./MacStepper";
import { MacTermsAndConditions } from "./MacTermsAndConditions";

export function MacTradeInCalculator() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedChipset, setSelectedChipset] = useState<ChipsetCategory>("M1");
  const [models, setModels] = useState<MacModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<MacModel | null>(null);
  const [apiEstimate, setApiEstimate] = useState<EstimateResult | null>(null);
  const [conditionAnswers, setConditionAnswers] = useState<MacConditionAnswers>({
    batteryCycles: 200,
  });
  const [showValidationErrors, setShowValidationErrors] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (step === 4 && selectedModel) {
      submitEstimate("mac", selectedModel.id, conditionAnswers).then((res) => {
        if (res.connected && res.data) {
          setApiEstimate(res.data);
        }
      });
    } else {
      setApiEstimate(null);
    }
  }, [step, selectedModel, conditionAnswers]);

  const loadModels = useCallback(async () => {
    setIsLoading(true);
    setApiError(null);
    const response = await fetchMacModels();
    if (!response.connected || response.error) {
      setModels([]);
      setApiError(
        response.error || "No API connected. Unable to retrieve Mac models."
      );
    } else {
      setModels(response.results);
      setApiError(null);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadModels();
  }, [loadModels]);

  const canProceedFromStep1 = selectedChipset !== null && models.length > 0;
  const canProceedFromStep2 = selectedModel !== null;
  const canProceedFromStep3 = isMacConditionComplete(conditionAnswers);

  function handleSelectCondition<K extends keyof MacConditionAnswers>(
    key: K,
    val: MacConditionAnswers[K]
  ) {
    setConditionAnswers((prev) => ({
      ...prev,
      [key]: val,
    }));
  }

  function handleBack() {
    setShowValidationErrors(false);
    if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(2);
    } else if (step === 4) {
      setStep(3);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleNext() {
    if (step === 1 && canProceedFromStep1) {
      setShowValidationErrors(false);
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (step === 2 && canProceedFromStep2) {
      setShowValidationErrors(false);
      setStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (step === 3) {
      if (canProceedFromStep3) {
        setShowValidationErrors(false);
        setStep(4);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setShowValidationErrors(true);
        const firstMissing = getFirstMissingMacConditionId(conditionAnswers);
        if (firstMissing) {
          const el = document.getElementById(firstMissing);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            const btn = el.querySelector<HTMLElement>("button, input");
            btn?.focus({ preventScroll: true });
          }
        }
      }
    } else if (step === 4) {
      handleStartOver();
    }
  }

  function handleStartOver() {
    setStep(1);
    setSelectedChipset("M1");
    setSelectedModel(null);
    setConditionAnswers({ batteryCycles: 200 });
    setShowValidationErrors(false);
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const estimate: MacEstimate | null = useMemo(() => {
    if (step !== 4 || !selectedModel) return null;
    const local = calculateMacEstimate(selectedModel, conditionAnswers);
    if (apiEstimate?.final_amount) {
      const finalNum = Math.round(Number(apiEstimate.final_amount));
      return {
        ...local,
        basePrice: local.basePrice || finalNum,
        finalOffer: finalNum,
      };
    }
    return local;
  }, [step, selectedModel, conditionAnswers, apiEstimate]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="mx-auto flex w-full max-w-[900px] flex-1 flex-col items-center px-5 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-10">
        {/* Header */}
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
            Mac Trade-in Calculator
          </h1>
          <p className="mt-1.5 text-[13px] text-[#6b7280] sm:mt-2 sm:text-[15px]">
            Get an instant estimate for your Mac trade-in value
          </p>

          <div className="mt-5">
            <CategoryNav />
          </div>
        </header>

        {/* 4-step Stepper matching iPhone style */}
        <div className="mt-6 w-full max-w-[900px]">
          <MacStepper currentStep={step} onStepSelect={setStep} />
        </div>

        {/* Terms and Conditions Pill */}
        <div className="mt-4 w-full sm:mt-5">
          <MacTermsAndConditions />
        </div>

        {/* Step 1: Select Chipset */}
        {step === 1 && (
          <section
            aria-label="Select processor chipset"
            className="mt-6 w-full max-w-[900px] rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-10 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
          >
            <MacChipsetSelector
              selectedChipset={selectedChipset}
              isLoading={isLoading}
              apiError={apiError}
              onRetry={loadModels}
              onSelectChipset={(chipset) => {
                setSelectedChipset(chipset);
                setShowValidationErrors(false);
                setStep(2);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </section>
        )}

        {/* Step 2: Select Model */}
        {step === 2 && (
          <section
            aria-label="Select Mac model"
            className="mt-6 w-full max-w-[900px] rounded-2xl border border-[#e5e7eb] bg-white p-6 sm:p-10 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
          >
            <MacModelSelector
              models={models}
              isLoading={isLoading}
              apiError={apiError}
              onRetry={loadModels}
              selectedChipset={selectedChipset}
              selectedModelId={selectedModel?.id ?? null}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectModel={(model) => {
                setSelectedModel(model);
                setShowValidationErrors(false);
                setStep(3);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onBackToChipsets={() => {
                setStep(1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </section>
        )}

        {/* Step 3: Condition */}
        {step === 3 && selectedModel && (
          <section
            aria-label="Assess Mac condition"
            className="mt-6 w-full max-w-[900px]"
          >
            <MacConditionAssessor
              selectedModel={selectedModel}
              answers={conditionAnswers}
              showValidationErrors={showValidationErrors}
              onSelectAnswer={handleSelectCondition}
            />
          </section>
        )}

        {/* Step 4: Get Estimate */}
        {step === 4 && estimate && (
          <section
            aria-label="Mac trade-in estimate summary"
            className="mt-6 w-full max-w-[900px]"
          >
            <MacEstimateSummary
              estimate={estimate}
              answers={conditionAnswers}
              onBackToCondition={() => {
                setStep(3);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onStartOver={handleStartOver}
            />
          </section>
        )}
      </main>

      {/* Sticky Bottom Bar */}
      <footer className="sticky bottom-0 z-20 border-t border-[#f3f4f6] bg-white/95 backdrop-blur-xs shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <div className="mx-auto flex w-full max-w-[900px] items-center justify-between px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-5 py-2.5 text-sm font-medium text-[#4b5563] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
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
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Back
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={
              (step === 1 && !canProceedFromStep1) ||
              (step === 2 && !canProceedFromStep2)
            }
            className={
              step === 4
                ? "inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:bg-gray-50"
                : "inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45"
            }
          >
            {step === 3
              ? "Get Estimate"
              : step === 4
              ? "Start Over"
              : "Next"}
            {step !== 4 && (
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
