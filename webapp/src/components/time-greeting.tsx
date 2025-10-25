"use client";

import { useEffect, useMemo, useState } from "react";

function getGreeting(date: Date) {
  const hour = date.getHours();
  if (hour < 5) return "Late night";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 21) return "Good evening";
  return "Slow down";
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function TimeGreeting() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  const message = useMemo(() => getGreeting(now), [now]);
  const displayTime = useMemo(() => formatTime(now), [now]);

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm text-slate-200/90">
      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-lime-300" aria-hidden />
      <span className="font-medium text-slate-100">{message}</span>
      <span aria-hidden className="text-slate-400">
        ·
      </span>
      <span>{displayTime}</span>
    </div>
  );
}
