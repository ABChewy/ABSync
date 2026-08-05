"use client";

import { ABSyncLogo } from "@/components/branding/ABSyncLogo";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";

  return "Good Evening";
}

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[var(--header-height)] max-w-lg items-center justify-between px-5">

        <div className="flex items-center gap-3">
          <ABSyncLogo size={40} />

          <div>
            <h1 className="text-lg font-semibold leading-none">
              ABSync
            </h1>

            <p className="mt-1 text-xs text-muted">
              {getGreeting()}
            </p>
          </div>
        </div>

        <div className="text-right">
          <button
            className="rounded-xl border border-white/10 bg-[#1c1f26] px-3 py-2 text-lg transition hover:border-[#4A9EFF]"
          >
            🔔
          </button>

          <p className="mt-1 text-[10px] text-muted">
            Updated just now
          </p>
        </div>

      </div>
    </header>
  );
}