import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CategoryNav } from "@/components/trade-in/CategoryNav";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Phone OFF",
  description: "This page could not be found.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="mx-auto flex w-full max-w-[900px] flex-1 flex-col items-center px-5 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-10">
        <header className="flex flex-col items-center text-center">
          <Link
            href="/"
            className="rounded-xl bg-[#0c0c0c] px-4 py-2 shadow-sm transition hover:opacity-95"
          >
            <Image
              src="/phone-off-logo.png"
              alt="Phone OFF - Buy, Sell, Trade, Repair"
              width={1024}
              height={331}
              priority
              className="h-8 w-auto sm:h-10"
            />
          </Link>
          <h1 className="font-display mt-4 text-[22px] font-bold tracking-tight text-[#111827] sm:mt-5 sm:text-[32px]">
            Page Not Found
          </h1>
          <p className="mt-1.5 text-[13px] text-[#6b7280] sm:mt-2 sm:text-[15px]">
            The page you&apos;re looking for doesn&apos;t exist or has been moved
          </p>

          <div className="mt-5">
            <CategoryNav />
          </div>
        </header>

        <section
          aria-label="404 Not Found"
          className="mt-6 w-full rounded-2xl border border-[#e5e7eb] bg-white px-5 py-12 text-center shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:mt-7 sm:px-8 sm:py-14"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              404
            </span>
            <span className="h-8 w-px bg-[#e5e7eb]" aria-hidden="true" />
            <p className="text-sm font-medium text-[#4b5563] sm:text-base">
              This page could not be found.
            </p>
          </div>

          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#b83700] via-[#fe4e00] to-[#d94200] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            Go Home
          </Link>
        </section>
      </main>
    </div>
  );
}
