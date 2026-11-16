"use client";

import { useEffect } from "react";

interface IPadRejectConditionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const REJECT_CONDITIONS = [
  {
    title: "Display & Screen Issues (မျက်နှာပြင် ပြဿနာများ)",
    items: [
      "LCD ပျက်စီးနေခြင်း / မျက်နှာပြင် အစင်းကျခြင်း (Broken or line-damaged LCD)",
      "Touch Screen အလုပ်မလုပ်ခြင်း သို့မဟုတ် ထစ်ငေါ့နေခြင်း (Touch malfunction or ghost touch)",
      "Screen ပေါ်တွင် အမဲကွက်/မီးကွက်များ ရှိနေခြင်း (Black spots or backlight bleeding)",
      "Important Display Message ပေါ်နေခြင်း သို့မဟုတ် မူရင်းမဟုတ်သော Screen ဖြစ်နေခြင်း (Non-genuine display message)",
    ],
  },
  {
    title: "Body & Structural Damage (ကိုယ်ထည် ပျက်စီးမှုများ)",
    items: [
      "Body ဘေးဘောင် အကွေးအကောက်ဖြစ်နေခြင်း (Severely bent chassis)",
      "Body ဆေးကွာခြင်း၊ အက်ကွဲခြင်း၊ ပိန်ချိုင့်ခြင်း (Cracks, dents, or severe peeling)",
      "Back Glass သို့မဟုတ် Camera မှန် ကွဲအက်နေခြင်း (Cracked back glass or camera lenses)",
      "Volume, Power, Mute Button များ အလုပ်မလုပ်ခြင်း (Broken physical buttons)",
      "Charging Port သို့မဟုတ် Speaker ပေါက် ပိတ်ဆို့ပျက်စီးနေခြင်း (Damaged/blocked ports)",
    ],
  },
  {
    title: "Camera & Sensor Malfunction (ကင်မရာ ချို့ယွင်းချက်များ)",
    items: [
      "Camera Function တစ်ခုခု အလုပ်မလုပ်ခြင်း (Front / Back camera failures)",
      "ဓါတ်ပုံရိုက်ရာတွင် အစက်အပြောက် သို့မဟုတ် Laser Spot ပါရှိခြင်း (Laser spots or sensor stains)",
      "Flashlight သို့မဟုတ် Autofocus အလုပ်မလုပ်ခြင်း (Flash or focus malfunction)",
    ],
  },
  {
    title: "Liquid Contact & Water Damage (ရေဝင်ထားဖူးခြင်း)",
    items: [
      "Liquid Contact Indicator (LCI) နီရောင်/ပန်းရောင် ပြောင်းနေခြင်း (LCI is Red or Pink)",
      "ရေစို သို့မဟုတ် စိုထိုင်းမှုကြောင့် အစိတ်အပိုင်းများ ချွတ်ယွင်းနေခြင်း (Corrosion from moisture)",
    ],
  },
  {
    title: "Unauthorized Modifications (ခွင့်ပြုချက်မရှိဘဲ စက်ဖွင့်ပြင်ဆင်ထားခြင်း)",
    items: [
      "Apple Authorized Service Provider မဟုတ်သော ဆိုင်များတွင် စက်ဖွင့်ပြင်ဆင်ထားခြင်း",
      "မူရင်းမဟုတ်သော အပိုပစ္စည်းများ လဲလှယ်တပ်ဆင်ထားခြင်း (Third-party replacement parts)",
    ],
  },
];

export function IPadRejectConditionsModal({
  isOpen,
  onClose,
}: IPadRejectConditionsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reject-conditions-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative flex max-h-[88vh] w-full max-w-[620px] flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#f3f4f6] px-6 py-4">
          <div className="flex items-center gap-2 text-amber-600">
            <svg
              className="h-5 w-5 shrink-0"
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
              id="reject-conditions-title"
              className="text-base font-bold text-[#111827]"
            >
              iPad Trade-In Reject Conditions (လက်မခံနိုင်သော အခြေအနေများ)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1.5 text-[#6b7280] hover:bg-gray-100 hover:text-[#111827]"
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

        <div className="flex-1 space-y-5 overflow-y-auto p-6 text-xs text-[#374151] sm:text-[13px]">
          <p className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 text-xs text-rose-800">
            အောက်ပါ အခြေအနေများအနက် တစ်ခုခုနှင့် ကိုက်ညီပါက စက်အား Trade-In
            အစီအစဉ်အတွက် လက်ခံဆောင်ရွက်ပေးနိုင်မည် မဟုတ်ပါ။
          </p>

          {REJECT_CONDITIONS.map((section, idx) => (
            <div key={idx} className="rounded-xl border border-[#e5e7eb] p-4">
              <h3 className="font-bold text-[#111827]">{section.title}</h3>
              <ul className="mt-2.5 space-y-1.5 text-[#4b5563]">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#f3f4f6] px-6 py-3.5 text-right">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-gradient-to-r from-[#240a47] via-[#4c1d95] to-[#2e1065] px-6 py-2 text-xs font-semibold text-white shadow-xs hover:opacity-95"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
