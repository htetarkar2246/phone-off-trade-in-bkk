"use client";

import { useEffect, useState } from "react";
import { fetchTerms, type TermsData } from "@/lib/api";

interface MacTermsAndConditionsProps {
  isOpen?: boolean;
  onClose?: () => void;
  showTriggerButton?: boolean;
}

const MAC_REJECT_ITEMS = [
  "LCD Screen ကွဲနေခြင်း ၊ Important Display Message ပေါ်နေခြင်း ၊ အမဲစက် / လိုင်းကျနေခြင်း (Broken LCD or Display issues)。",
  "Body ကွေးနေခြင်း ၊ Body ကွဲနေခြင်း ၊ ချိုင့်နေခြင်း ၊ အက်ကွဲနေခြင်း (Bent chassis, cracks or severe dents)。",
  "Liquid Damage ရေဝင်ဖူးခြင်း ၊ စိုထိုင်းမှုကြောင့် သံချေးတက်နေခြင်း (Liquid contact detected)。",
  "Logic Board ပြဿနာရှိခြင်း ၊ Kernel Panic / Error ပေါ်နေခြင်း (Logic board or system errors)。",
  "Keyboard ခလုတ်မရိုက်နိုင်ခြင်း / ပျက်စီးနေခြင်း (Keycap or keyboard malfunction)。",
  "Trackpad ကွဲအက်နေခြင်း သို့မဟုတ် Click / Touch အလုပ်မလုပ်ခြင်း (Trackpad failure)。",
  "Charging Port / USB-C Port ပျက်စီးနေခြင်း ၊ အားမဝင်ခြင်း (Port malfunction)。",
  "ASSP မဟုတ်သည့် အခြား Third-party Service Center တွင် ပြုပြင်ဖူးထားခြင်း (Unauthorized repair)。",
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

export function MacTermsAndConditions({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  showTriggerButton = true,
}: MacTermsAndConditionsProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [apiTerms, setApiTerms] = useState<TermsData | null>(null);
  const isControlled = typeof controlledIsOpen === "boolean";
  const isOpen = isControlled ? controlledIsOpen : internalOpen;

  useEffect(() => {
    fetchTerms("mac").then((res) => {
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

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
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
          aria-labelledby="mac-terms-modal-title"
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-[560px] flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#f1f2f4] px-6 py-4">
              <div className="flex items-center gap-2 text-[#111827]">
                <svg
                  className="h-5 w-5 shrink-0 text-[#e11d48]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <h2
                  id="mac-terms-modal-title"
                  className="text-base font-bold text-[#111827]"
                >
                  {apiTerms?.title || "Learn Mac Trade-in Reject Conditions"}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="cursor-pointer rounded-lg p-1 text-[#9ca3af] transition hover:bg-gray-100 hover:text-[#111827]"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {apiTerms?.body ? (
                <div className="rounded-xl border border-[#e5e7eb] bg-white p-5 whitespace-pre-line text-[13px] leading-relaxed text-[#374151]">
                  {apiTerms.body}
                </div>
              ) : (
                <div className="rounded-xl border border-[#e5e7eb] bg-white p-5">
                  <p className="text-[13px] font-semibold leading-relaxed text-[#111827]">
                    Mac Trade-in လုပ်ဆောင်ရာတွင် အောက်ပါအချက်များဖြစ်ပေါ်နေပါက Reject
                    ဖြစ်ပေါ်နိုင်ပါသည်။
                  </p>

                  <ul className="mt-4 space-y-2.5 text-[12.5px] leading-relaxed text-[#374151]">
                    {MAC_REJECT_ITEMS.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7c3aed]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Remarks box */}
                  <div className="mt-5 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-3.5 text-xs text-[#374151]">
                    <strong className="font-semibold text-[#111827]">
                      Remarks:
                    </strong>{" "}
                    Device Condition ပေါ်မူတည်ပြီး Deduction Price များ
                    ထပ်ရှိနိုင်ပါသည်။
                  </div>
                </div>
              )}
            </div>

            {/* Footer button */}
            <div className="border-t border-[#f1f2f4] px-6 py-4">
              <button
                type="button"
                onClick={handleClose}
                className="flex w-full cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#6d28d9] py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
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

