import { track } from "@vercel/analytics";

// Konverzió-események a Vercel Analyticsben (Events fül). Hiba esetén csendben kihagyja.
export function trackEvent(name, data) {
  try {
    track(name, data);
  } catch {}
}
