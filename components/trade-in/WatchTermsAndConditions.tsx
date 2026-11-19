"use client";

import { useEffect, useState } from "react";
import { fetchTerms, type TermsData } from "@/lib/api";

interface WatchTermsAndConditionsProps {
  isOpen?: boolean;
  onClose?: () => void;
  showTriggerButton?: boolean;
}

const WATCH_REJECT_ITEMS = [
  "LCD Screen ကွဲနေခြင်း ၊ Important Display Message ပေါ်နေခြင်း ၊ အမဲစက် / လိုင်းကျနေခြင်း သို့မဟုတ် Touch မရခြင်း (Broken screen or touch failure)。",
  "Body ကွဲအက်နေခြင်း ၊ ချိုင့်နေခြင်း ၊ ပဲ့နေခြင်း သို့မဟုတ် ပြင်းထန်စွာပျက်စီးနေခြင်း (Chassis cracks or severe damage)。",
  "Digital Crown သို့မဟုတ် Side Button အလုပ်မလုပ်ခြင်း (Crown or button failure)。",
  "Heart Rate Sensor / Back Sensor Glass ကွဲအက်နေခြင်း (Back sensor glass cracked)。",
  "ရေဝင်ဖူးခြင်း ၊ စိုထိုင်းမှုကြောင့် သံချေးတက်နေခြင်း (Liquid damage detected)。",
  "Battery ဖောင်းနေခြင်း သို့မဟုတ် အားလုံးဝမဝင်ခြင်း (Swollen battery or charging failure)。",
  "ASSP မဟုတ်သည့် အခြား Service Center တွင် ပြုပြင်ဖူးထားခြင်း (Unauthorized repair)。",
];

function ScrollIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11l5 5v9a2 2 0 0 1-2 2z" />
      <path d="M17 4v4h4" />
      <path d="M8 10h6" />
      <path d="M8 14h8" />
    </svg>
  );
}

export function WatchTermsAndConditions({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  showTriggerButton = true,
}: WatchTermsAndConditionsProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [apiTerms, setApiTerms] = useState<TermsData | null>(null);
  const isControlled = typeof controlledIsOpen === "boolean";
  const isOpen = isControlled ? controlledIsOpen : internalOpen;

  useEffect(() => {
    fetchTerms("watch").then((res) => {
      if (res.connected && res.data) {
        setApiTerms(res.data);
      }
    });
  }, []);

  function handleClose() {
    if (isControlled) {
      controlledOnClose?.();
    } else {
      setInternalOpen(false);
    }
  }

  function handleOpen() {
    setInternalOpen(true);
  }

  // Close on ESC key
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        handleClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  return (
    <>
      {showTriggerButton && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleOpen}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e9d5ff] bg-white px-5 py-2.5 text-sm font-semibold text-[#374151] shadow-[0_1px_4px_rgba(124,58,237,0.08)] transition hover:border-[#c084fc] hover:bg-[#faf5ff]/60"
          >
            <ScrollIcon className="h-4 w-4 text-[#8b5cf6]" />
            <span>Terms and Conditions</span>
          </button>
        </div>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="watch-terms-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div
            onClick={handleClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 animate-in fade-in-0 zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#f1f5f9] px-6 py-4 sm:py-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-600"
                  aria-hidden="true"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </span>
                <h3
                  id="watch-terms-modal-title"
                  className="font-display text-[17px] font-bold tracking-tight text-[#0f172a]"
                >
                  {apiTerms?.title || "Learn Trade-in Reject Conditions"}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg p-1.5 text-[#94a3b8] transition hover:bg-[#f1f5f9] hover:text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
                aria-label="Close dialog"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="max-h-[70vh] overflow-y-auto px-6 py-5 text-sm">
              {apiTerms?.body ? (
                <div className="whitespace-pre-line text-[13px] leading-relaxed text-[#475569]">
                  {apiTerms.body}
                </div>
              ) : (
                <>
                  <p className="font-semibold leading-relaxed text-[#1e293b]">
                    Apple Watch Trade-in ပြုလုပ်ရာတွင် အောက်ပါအချက်များဖြစ်ပေါ်နေပါက Reject ဖြစ်ပေါ်နိုင်ပါသည်။
                  </p>

                  <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-[#475569]">
                    {WATCH_REJECT_ITEMS.map((item, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c3aed]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-xl border border-[#fed7aa] bg-[#fffbeb] p-3 text-xs leading-relaxed text-[#9a3412]">
                    <strong className="font-semibold">Remarks:</strong> Device Condition အပေါ် မူတည်ပြီး
                    Deduction Price (နုတ်ယူတန်ဖိုး) များ ထပ်မံကွာခြားနိုင်ပါသည်။
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-[#f1f5f9] bg-[#fafafa] px-6 py-4">
              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-xl bg-gradient-to-r from-[#4c1d95] to-[#7c3aed] py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:from-[#3b0764] hover:to-[#6d28d9] focus:outline-none focus:ring-2 focus:ring-[#7c3aed] focus:ring-offset-2"
              >
                I Understand (နားလည်ပါပြီ)
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

