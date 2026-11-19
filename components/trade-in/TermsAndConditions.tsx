"use client";

import { useEffect, useState } from "react";
import { fetchTerms, type TermsData } from "@/lib/api";

const TERMS_ITEMS = [
  "Trade-in Service များကို iPhone 11 Series မှ စပြီး လုပ်ဆောင်လို့ရနိုင်ပါသည်။ (iPhone 16e, iPhone 17e and iPhone Air မပါဝင်ပါ။)",
  "iPhone 11 Series မှ iPhone 17 Series အထိ လက်ခံပြီး Trade-Up (အဟောင်းပေး အသစ်ယူ) သာ ပြုလုပ်နိုင်ပါသည်။ iPhone to iPhone Categories တူညီရာသာ Trade-in ဆောင်ရွက်ပေးပါသည်။",
  "IMEI သည် CEIR စနစ်တွင် အခွန်ဆောင်ရန် ကျန်ရှိပါက သတ်မှတ် Trade-in တန်ဖိုးအတိုင်း တိုးမြှင့် Trade-in ဆောင်ရွက်ပေးမည်ဖြစ်သည်။",
  "Apple Official Genuine Part ဖြင့် ပြုပြင်ထားသော Device များကို Trade-in လုပ်ဆောင်နိုင်ပါသည်။",
  "Battery Service ပြနေသော Device များအား Trade-in လက်ခံ ဆောင်ရွက်ပေးပါမည်။",
  "Camera တွင် အစက်အပျောက် (Spot)၊ ဖုန်မှုန့် (Dust) နှင့် အရောင်ပြောင်းလဲမှုများ ပါရှိသော Device များအား Conditions အပေါ်မူတည်၍ Trade-in လက်ခံဆောင်ရွက်ပါမည်။",
  "Refurbished Device များနှင့် Unknown Part ပြနေသော Device များ Trade-in လက်မခံပါ။",
];

const EXCLUDED_REGIONS = [
  "iPhone 15 Pro/Pro Max နှင့် iPhone 16 Series, iPhone 17 Series (CH/A) (Ai Support မပြုလုပ်နိုင်ပါသဖြင့်)",
  "AE (Dubai/UAE) Region များ (Face Time Support မပြုလုပ်နိုင်ပါသဖြင့်)",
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

export function TermsAndConditions() {
  const [isOpen, setIsOpen] = useState(false);
  const [apiTerms, setApiTerms] = useState<TermsData | null>(null);

  useEffect(() => {
    fetchTerms("iphone").then((res) => {
      if (res.connected && res.data) {
        setApiTerms(res.data);
      }
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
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
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e9d5ff] bg-white px-5 py-2.5 text-sm font-semibold text-[#374151] shadow-[0_1px_4px_rgba(124,58,237,0.08)] transition hover:border-[#c084fc] hover:bg-[#faf5ff]/60"
        >
          <ScrollIcon className="h-4 w-4 text-[#8b5cf6]" />
          <span>Terms and Conditions</span>
        </button>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-[540px] flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#f1f2f4] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4c1d95] to-[#1e1b4b] text-white">
                  <ScrollIcon className="h-4 w-4" />
                </span>
                <h2
                  id="terms-modal-title"
                  className="text-base font-bold text-[#111827]"
                >
                  {apiTerms?.title || "Terms and Conditions"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Terms and Conditions"
                className="cursor-pointer rounded-lg p-1.5 text-[#9ca3af] transition hover:bg-gray-100 hover:text-[#111827]"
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
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-5 sm:px-6">
              {apiTerms?.body ? (
                <div className="whitespace-pre-line text-[13.5px] leading-[1.7] text-[#1f2937]">
                  {apiTerms.body}
                </div>
              ) : (
                <ol className="space-y-3.5 text-[13.5px] leading-[1.7] text-[#1f2937]">
                  {TERMS_ITEMS.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-4 shrink-0 font-semibold text-[#7c3aed]">
                        {index + 1}.
                      </span>
                      <span className="flex-1">{item}</span>
                    </li>
                  ))}
                </ol>
              )}

              <div className="mt-5 rounded-xl border border-[#fecaca] bg-[#fff5f5] p-4">
                <p className="text-[13.5px] font-bold text-[#991b1b]">
                  အောက်ပါ Region များအား Trade-in လက်ခံမည်မဟုတ်ပါ
                </p>
                <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[13px] leading-[1.65] text-[#991b1b]">
                  {EXCLUDED_REGIONS.map((region) => (
                    <li key={region}>{region}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer button */}
            <div className="border-t border-[#f1f2f4] px-6 py-4">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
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

