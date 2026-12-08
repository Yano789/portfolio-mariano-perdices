"use client";

import { useEffect, useState } from "react";

/** Today's date in Singapore, set like a newspaper dateline. */
export function NewsDate({ timeZone }: { timeZone: string }) {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    setText(
      new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date()),
    );
  }, [timeZone]);
  return <span suppressHydrationWarning>{text ?? " "}</span>;
}
