"use client";

import { useEffect, useState } from "react";
import InteractiveDots from "./interactive-dots";

const SESSION_KEY = "portfolio-view-counted";
let pending: Promise<number> | null = null;

function loadViews() {
  if (!pending) {
    let counted = false;
    try { counted = sessionStorage.getItem(SESSION_KEY) === "1"; } catch { /* storage may be unavailable */ }
    pending = fetch("/api/views", { method: counted ? "GET" : "POST", cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          const failure = await response.json().catch(() => null) as { code?: string } | null;
          throw new Error(`View count unavailable (${failure?.code ?? response.status})`);
        }
        const data = await response.json();
        if (!Number.isSafeInteger(data.views) || data.views < 0) throw new Error("Invalid view count");
        if (!counted) {
          try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* storage may be unavailable */ }
        }
        return data.views as number;
      })
      .finally(() => { pending = null; });
  }
  return pending;
}

export default function ViewCounter() {
  const [views, setViews] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    loadViews().then((value) => { if (active) setViews(value); })
      .catch((error) => {
        console.error("View counter:", error);
        if (active) setFailed(true);
      });
    return () => { active = false; };
  }, []);

  return (
    <div>
      <span className="sr-only" aria-live="polite">
        {failed ? "Views unavailable" : views === null ? "Loading views…" : `${views.toLocaleString()} views`}
      </span>
      <InteractiveDots count={`VISITOR ${views === null ? "-" : views}`} className="h-20 w-full overflow-hidden rounded-sm" />
    </div>
  );
}
