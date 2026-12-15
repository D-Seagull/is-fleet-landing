import type { ReactNode } from "react";
import { FitObserver } from "./FitObserver";

/** Width the app window is laid out at — wide enough for every part of the real screen
 *  (rail, truck list, every tab and trip action, as in DashboardMockup.module.css). */
export const DESIGN_WIDTH = 1000;

// Runs while the HTML is parsed, before the first paint: zooms the window to its column right away.
// Done later (after hydration) the window first showed at full height and then shrank — the hero lost
// ~100px and the title jumped just as the intro started. 0 = hidden (the phone toggle): FitObserver
// zooms it once it shows.
const FIT_NOW = `(function(s){var o=s.parentNode,w=o.clientWidth;if(w)o.firstElementChild.style.zoom=w/${DESIGN_WIDTH}})(document.currentScript)`;

/**
 * Shows the app window as one picture: always laid out at full size, then zoomed to the width it
 * gets, so a phone or tablet sees the same screen as a desktop, just smaller.
 */
export function MockupFit({ children }: { children: ReactNode }) {
  return (
    <div>
      {/* The inline script adds `zoom` before React hydrates */}
      <div style={{ width: DESIGN_WIDTH }} suppressHydrationWarning>
        {children}
      </div>
      <script dangerouslySetInnerHTML={{ __html: FIT_NOW }} />
      <FitObserver designWidth={DESIGN_WIDTH} />
    </div>
  );
}
