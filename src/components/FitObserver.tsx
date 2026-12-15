"use client";

import { useEffect, useRef } from "react";

/**
 * Keeps MockupFit's window zoomed to its column as the column resizes (window resize, the phone
 * "See the app" toggle). Sits inside MockupFit's outer box; the zoomed window is that box's first child.
 * The zoom goes straight onto the element, so React never re-renders the mockup for it.
 */
export function FitObserver({ designWidth }: { designWidth: number }) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const outer = marker.current?.parentElement;
    const inner = outer?.firstElementChild as HTMLElement | null | undefined;
    if (!outer || !inner) return;
    const fit = (width: number) => {
      // 0 while hidden — keep the last value
      if (width > 0) inner.style.zoom = String(width / designWidth);
    };
    fit(outer.clientWidth);
    const ro = new ResizeObserver(([entry]) => fit(entry.contentRect.width));
    ro.observe(outer);
    return () => ro.disconnect();
  }, [designWidth]);

  return <span ref={marker} hidden />;
}
