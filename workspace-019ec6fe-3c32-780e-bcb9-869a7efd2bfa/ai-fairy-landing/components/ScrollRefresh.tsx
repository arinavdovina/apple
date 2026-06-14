"use client";

import React, { useEffect } from "react";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";

/**
 * Refreshes ScrollTrigger after mount and on resize.
 * Wrap the whole app to ensure pin/scroll calcs are correct
 * once images/fonts settle.
 */
export default function ScrollRefresh({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    ensureGsapRegistered();

    // Refresh after fonts and layout settle
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 300);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000);
    const t3 = setTimeout(() => ScrollTrigger.refresh(), 2500);

    // Refresh on font load
    if (document.fonts) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <>{children}</>;
}
