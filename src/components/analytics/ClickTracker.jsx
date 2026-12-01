"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// Egy közös kattintásfigyelő: minden tel: és mailto: linket mér, bárhol van az oldalon.
export default function ClickTracker() {
  useEffect(() => {
    function onClick(e) {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) trackEvent("Telefonhívás", { path: location.pathname });
      else if (href.startsWith("mailto:")) trackEvent("Email", { path: location.pathname });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
