import { cache } from "react";
import { API_URL } from "./site";

// Holiday look: follows the platform-wide logo theme an admin picks in the web app
// (GET {API_URL}/app-settings). It swaps the logo, the hero and demo backgrounds and the
// favicon for the New Year versions in public/NY.
//
// Pages are static and re-rendered at most every REVALIDATE_SECONDS, or right away when the
// backend calls POST /api/revalidate after the admin changes the theme.

export type LogoTheme = "standard" | "christmas";

/** Fallback refresh, in seconds, if the backend's revalidate call never arrives. */
export const REVALIDATE_SECONDS = 600;

/** Never let a slow or missing backend hold up (or break) a page render. */
const FETCH_TIMEOUT_MS = 3000;

/** The current logo theme; any failure means the usual look. Deduped per render. */
export const getLogoTheme = cache(async (): Promise<LogoTheme> => {
  try {
    const res = await fetch(`${API_URL}/app-settings`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return "standard";
    const body = (await res.json()) as { logoTheme?: unknown };
    return body.logoTheme === "christmas" ? "christmas" : "standard";
  } catch {
    return "standard";
  }
});

export function iconsFor(theme: LogoTheme) {
  return theme === "christmas"
    ? { favicon: "/NY/is-fleet-new-year-favicon.ico", icon: "/NY/is-fleet-new-year-icon.png", apple: "/NY/apple-icon-NY.png" }
    : { favicon: "/favicon.ico", icon: "/icon.png", apple: "/apple-icon.png" };
}
