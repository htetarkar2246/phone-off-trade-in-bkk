"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function CategoryNav() {
  const pathname = usePathname();
  const isIpad = pathname.includes("ipad");
  const isMac = pathname.includes("mac");
  const isWatch = pathname.includes("watch");
  const isIphone = !isIpad && !isMac && !isWatch;

  return (
    <div className="flex justify-center">
      <nav
        aria-label="Device categories"
        className="inline-flex rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-1 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
      >
        <Link
          href="/iphone-trade-in"
          className={`flex items-center gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-[13px] font-bold transition ${
            isIphone
              ? "bg-white text-[#4c1d95] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
              : "text-[#6b7280] hover:text-[#111827]"
          }`}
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
            <rect width="14" height="20" x="5" y="2" rx="2" />
            <path d="M12 18h.01" />
          </svg>
          <span>iPhone</span>
        </Link>

        <Link
          href="/ipad-trade-in"
          className={`flex items-center gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-[13px] font-bold transition ${
            isIpad
              ? "bg-white text-[#4c1d95] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
              : "text-[#6b7280] hover:text-[#111827]"
          }`}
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
            <rect width="18" height="20" x="3" y="2" rx="2" />
            <line x1="12" x2="12.01" y1="18" y2="18" />
          </svg>
          <span>iPad</span>
        </Link>

        <Link
          href="/mac-trade-in"
          className={`flex items-center gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-[13px] font-bold transition ${
            isMac
              ? "bg-white text-[#4c1d95] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
              : "text-[#6b7280] hover:text-[#111827]"
          }`}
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
            <rect width="20" height="14" x="2" y="3" rx="2" />
            <line x1="8" x2="16" y1="21" y2="21" />
            <line x1="12" x2="12" y1="17" y2="21" />
          </svg>
          <span>Mac</span>
        </Link>

        <Link
          href="/watch-trade-in"
          className={`flex items-center gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-[13px] font-bold transition ${
            isWatch
              ? "bg-white text-[#4c1d95] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
              : "text-[#6b7280] hover:text-[#111827]"
          }`}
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
            <rect width="12" height="14" x="6" y="5" rx="3" />
            <path d="M9 5V2h6v3" />
            <path d="M9 19v3h6v-3" />
          </svg>
          <span>Watch</span>
        </Link>
      </nav>
    </div>
  );
}
