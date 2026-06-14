"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

let isRegistered = false;

/**
 * Registers GSAP plugins once on the client.
 * Call from any component's useEffect (client-side only).
 */
export function ensureGsapRegistered() {
  if (isRegistered) return;
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
  isRegistered = true;
}

export { gsap, ScrollTrigger, MotionPathPlugin };
