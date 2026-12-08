"use client";

import { useEffect, useState } from "react";

/** Live clock in Yano's time zone, so visitors can tell whether it's a good time to reach out. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(id);
  }, []);

  const time = now
    ? new Intl.DateTimeFormat("en-SG", { timeZone, hour: "numeric", minute: "2-digit", hour12: true }).format(now)
    : "--:--";
  const hour = now ? Number(new Intl.DateTimeFormat("en-GB", { timeZone, hour: "numeric", hour12: false }).format(now)) : 12;
  const awake = hour >= 8 && hour < 23;

  return (
    <>
      <span className="clock" suppressHydrationWarning>{time}</span>
      <span className="clock-note">{now ? (awake ? "Probably awake" : "Probably asleep, but email anyway") : " "}</span>
    </>
  );
}
