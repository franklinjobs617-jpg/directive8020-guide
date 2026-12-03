"use client";

import { useEffect, useState } from "react";
import { Gift, X } from "lucide-react";

const dismissalKey = "enjoy4game-advent-banner-2026-dismissed";
const calendarUrl =
  "https://onedooraday.com/?utm_source=enjoy4game&utm_medium=referral&utm_campaign=advent_2026&utm_content=header_banner";

export function AdventCalendarBanner() {
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    try {
      setIsDismissed(window.localStorage.getItem(dismissalKey) === "1");
    } catch {
      // The banner can still be closed when storage is unavailable.
    }
  }, []);

  function dismiss() {
    setIsDismissed(true);
    try {
      window.localStorage.setItem(dismissalKey, "1");
    } catch {
      // The current page still honors the dismissal.
    }
  }

  if (isDismissed) return null;

  return (
    <aside
      aria-label="Holiday activity"
      className="border-b border-[#e7d4df] bg-[#faf0f5] text-[#44233c]"
    >
      <div className="site-shell flex min-h-11 items-center justify-center gap-3">
        <Gift aria-hidden="true" className="size-4 shrink-0" />
        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex min-h-11 min-w-0 items-center py-1.5 text-sm font-semibold leading-snug underline decoration-current/50 hover:decoration-current focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a3263]"
        >
          Make a free Advent calendar with your co-op crew
        </a>
        <button
          aria-label="Dismiss holiday banner"
          type="button"
          onClick={dismiss}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-[#eedce7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a3263]"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
    </aside>
  );
}
