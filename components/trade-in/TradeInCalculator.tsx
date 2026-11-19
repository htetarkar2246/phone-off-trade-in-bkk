"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  calculateEstimate,
  isConditionComplete,
  type CalculatorStep,
  type ConditionAnswers,
  type ConditionQuestionId,
  type IPhoneModel,
} from "@/lib/trade-in";
import { fetchIPhoneModels, submitEstimate, type EstimateResult } from "@/lib/api";
import { CategoryNav } from "./CategoryNav";
import { ConditionAssessor } from "./ConditionAssessor";
import { EstimateSummary } from "./EstimateSummary";
import { ModelSelector } from "./ModelSelector";
import { Stepper } from "./Stepper";
import { TermsAndConditions } from "./TermsAndConditions";

export function TradeInCalculator() {
  const [step, setStep] = useState<CalculatorStep>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllMobileModels, setShowAllMobileModels] = useState(false);
  const [models, setModels] = useState<IPhoneModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<IPhoneModel | null>(null);
  const [apiEstimate, setApiEstimate] = useState<EstimateResult | null>(null);
  const [conditionAnswers, setConditionAnswers] = useState<ConditionAnswers>({
    batteryHealth: 100,
  });
  const [showValidationErrors, setShowValidationErrors] = useState(false);

  useEffect(() => {
    if (step === 3 && selectedModel) {
      submitEstimate("iphone", selectedModel.id, conditionAnswers).then((res) => {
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
    const response = await fetchIPhoneModels();
    if (!response.connected || response.error) {
      setModels([]);
      setApiError(
        response.error || "No API connected. Unable to retrieve iPhone models."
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

  const canProceedFromStep1 = selectedModel !== null;
  const canProceedFromStep2 = isConditionComplete(conditionAnswers);

  function handleSelectCondition(
    questionId: ConditionQuestionId,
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

  function getFirstMissingConditionId(): string | null {
    const orderedFields: Array<ConditionQuestionId | "batteryHealth"> = [
      "ceirStatus",
      "lcdCondition",
      "bodyCondition",
      "batteryHealth",
      "cameraTest",
      "waterDamage",
      "originalBox",
      "originalCable",
      "unauthorizedRepair",
      "deviceFunction",
    ];

    for (const field of orderedFields) {
      if (field === "batteryHealth") {
        const battery = conditionAnswers.batteryHealth;
        if (typeof battery !== "number" || battery < 1 || battery > 100) {
          return "batteryHealth";
        }
      } else if (!conditionAnswers[field]) {
        return field;
      }
    }

    return null;
  }

  function handleBack() {
    setShowValidationErrors(false);
    if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(2);
    }
  }

  function handleNext() {
    if (step === 1 && canProceedFromStep1) {
      setShowValidationErrors(false);
      setStep(2);
    } else if (step === 2) {
      if (canProceedFromStep2) {
        setShowValidationErrors(false);
        setStep(3);
      } else {
        setShowValidationErrors(true);
        const firstMissingId = getFirstMissingConditionId();
        if (firstMissingId) {
          const element = document.getElementById(`condition-${firstMissingId}`);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
            const focusTarget = element.querySelector<HTMLElement>(
              "button, input, [tabindex]:not([tabindex='-1'])"
            );
            focusTarget?.focus({ preventScroll: true });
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
    setShowAllMobileModels(false);
  }

  const estimate = useMemo(() => {
    if (step !== 3 || !selectedModel) return null;
    const local = calculateEstimate(selectedModel, conditionAnswers);
    if (apiEstimate?.final_amount) {
      const finalAmountNum = Math.round(Number(apiEstimate.final_amount));
      return {
        ...local,
        estimatedValue: finalAmountNum,
        minEstimate: finalAmountNum,
        maxEstimate: finalAmountNum,
      };
    }
    return local;
  }, [step, selectedModel, conditionAnswers, apiEstimate]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="mx-auto flex w-full max-w-[900px] flex-1 flex-col items-center px-5 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-10">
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
            iPhone Trade-in Calculator
          </h1>
          <p className="mt-1.5 text-[13px] text-[#6b7280] sm:mt-2 sm:text-[15px]">
            Get an instant estimate for your iPhone trade-in value
          </p>

          <div className="mt-5">
            <CategoryNav />
          </div>
        </header>

        <div className="mt-6 w-full sm:mt-7">
          <Stepper currentStep={step} onStepSelect={setStep} />
        </div>

        <div className="mt-4 w-full sm:mt-5">
          <TermsAndConditions />
        </div>

        {step === 1 && (
          <section
            aria-label="Select iPhone model"
            className="mt-4 w-full rounded-2xl border border-[#e5e7eb] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:mt-5 sm:px-8 sm:py-7"
          >
            <ModelSelector
              models={models}
              isLoading={isLoading}
              apiError={apiError}
              onRetry={loadModels}
              searchQuery={searchQuery}
              selectedModelId={selectedModel?.id ?? null}
              showAllMobile={showAllMobileModels}
              onSearchChange={setSearchQuery}
              onSelectModel={setSelectedModel}
              onToggleShowAllMobile={() =>
                setShowAllMobileModels((prev) => !prev)
              }
            />
          </section>
        )}

        {step === 2 && selectedModel && (
          <section aria-label="Assess device condition" className="mt-4 w-full sm:mt-5">
            <ConditionAssessor
              selectedModel={selectedModel}
              answers={conditionAnswers}
              showValidationErrors={showValidationErrors}
              onSelectAnswer={handleSelectCondition}
              onChangeBattery={handleChangeBattery}
            />
          </section>
        )}

        {step === 3 && estimate && (
          <section aria-label="Trade-in estimate summary" className="mt-4 w-full sm:mt-5">
            <EstimateSummary estimate={estimate} />
          </section>
        )}
      </main>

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
            disabled={step === 1 && !canProceedFromStep1}
            className={
              step === 3
                ? "inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:bg-gray-50"
                : "inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45"
            }
          >
            {step === 2
              ? "Get Estimate"
              : step === 3
                ? "Start Over"
                : "Next"}
            {step !== 3 && (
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
