"use client";

import React, { useRef, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import {
  ensureGsapRegistered,
  gsap,
  ScrollTrigger,
} from "@/lib/gsap";
import { MagicAppleSaucer } from "@/components/svgs/MagicAppleSaucer";
import {
  ParallaxLayer,
  SkyLayer,
  MountainsLayer,
  FarTreesLayer,
  NearTreesLayer,
  GrassLayer,
  CandleGroup,
} from "@/components/svgs/ParallaxBackground";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const appleSvgRef = useRef<SVGSVGElement>(null);
  const appleGroupRef = useRef<SVGGElement | null>(null);
  const contentRevealRef = useRef<SVGGElement | null>(null);

  useLayoutEffect(() => {
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      const svg = appleSvgRef.current!;

      // Find inner groups by className
      const appleEl = svg.querySelector(".magic-apple") as SVGGElement | null;
      const revealEl = svg.querySelector(
        ".saucer-content-reveal"
      ) as SVGGElement | null;
      const glowEl = svg.querySelector(
        ".apple-ambient-glow"
      ) as SVGCircleElement | null;
      appleGroupRef.current = appleEl;
      contentRevealRef.current = revealEl;

      // === Master timeline tied to scroll through the hero section ===
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });

      // Phase 1 (0%–60%): Apple orbits around the saucer
      // Build orbit: motionPath around center 300,305 with r=155
      if (appleEl) {
        tl.fromTo(
          appleEl,
          {
            // start at top of orbit (12 o'clock)
            x: 0,
            y: 0,
          },
          {
            motionPath: {
              path: [
                { x: 0, y: 0 },          // top (300,150)
                { x: 135, y: 60 },        // right side
                { x: 155, y: 155 },       // bottom right (3 o'clock area)
                { x: 135, y: 280 },       // lower right
                { x: 0, y: 310 },         // bottom (6 o'clock)
                { x: -135, y: 280 },      // lower left
                { x: -155, y: 155 },      // left (9 o'clock)
                { x: -135, y: 60 },       // upper left
                { x: 0, y: 0 },           // back to top
              ],
              curviness: 1.2,
            },
            ease: "none",
            duration: 0.6,
          },
          0
        );
      }

      // Phase 2 (40%–100%): Content reveals inside saucer as apple passes
      if (revealEl) {
        tl.to(
          revealEl,
          {
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          },
          0.2
        );
      }

      // Glow pulse as apple orbits
      if (glowEl) {
        tl.to(
          glowEl,
          {
            attr: { r: 260 },
            opacity: 1,
            duration: 0.3,
            ease: "power2.inOut",
          },
          0.1
        );
        tl.to(
          glowEl,
          {
            attr: { r: 230 },
            opacity: 0.8,
            duration: 0.2,
          },
          0.5
        );
      }

      // Title fade out near end of pin
      tl.to(
        ".hero-title",
        { opacity: 0.15, y: -30, duration: 0.3 },
        0.3
      );
      tl.to(
        ".hero-subtitle",
        { opacity: 0, duration: 0.2 },
        0.3
      );

      // === Parallax layers ===
      const layers = section.querySelectorAll("[data-parallax-speed]");
      layers.forEach((layer) => {
        const speed = parseFloat(
          layer.getAttribute("data-parallax-speed") || "0"
        );
        gsap.to(layer, {
          yPercent: -speed * 100,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden vignette noise-overlay"
      id="hero"
    >
      {/* === Parallax background layers === */}
      <ParallaxLayer speed={0.05}>
        <SkyLayer />
      </ParallaxLayer>

      <ParallaxLayer speed={0.15}>
        <MountainsLayer />
      </ParallaxLayer>

      <ParallaxLayer speed={0.3}>
        <FarTreesLayer />
      </ParallaxLayer>

      <ParallaxLayer speed={0.5}>
        <NearTreesLayer />
      </ParallaxLayer>

      {/* === Centerpiece: Apple on saucer === */}
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div className="relative">
          <MagicAppleSaucer
            ref={appleSvgRef}
            className="w-[min(90vw,560px)] h-[min(90vw,560px)] drop-shadow-2xl"
          />
        </div>
      </div>

      {/* === Title overlay === */}
      <div className="absolute top-[8%] left-0 right-0 z-30 text-center px-6 pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="hero-subtitle font-accent text-gold-300 text-xl md:text-2xl mb-2"
        >
          Катайся-катайся…
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="hero-title font-heading text-4xl md:text-6xl lg:text-7xl font-bold gold-text leading-tight"
        >
          Яблочко Наливное
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="hero-subtitle mt-3 text-base md:text-lg text-parchment/70 font-body max-w-xl mx-auto"
        >
          Сказочный курс по внедрению ИИ в работу репетитора
        </motion.p>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="hero-subtitle absolute bottom-[6%] left-1/2 -translate-x-1/2 z-30 text-center pointer-events-none"
      >
        <p className="text-gold-400 text-sm font-body tracking-widest uppercase mb-2">
          Покатай яблочко — листай вниз
        </p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="text-gold-300 text-2xl"
        >
          ↓
        </motion.div>
      </motion.div>

      {/* === Foreground decorations === */}
      <ParallaxLayer speed={0.8}>
        <GrassLayer />
      </ParallaxLayer>

      {/* Candles - left and right foreground */}
      <div className="absolute bottom-[5%] left-[3%] md:left-[8%] z-40 hidden sm:block">
        <CandleGroup />
      </div>
      <div className="absolute bottom-[8%] right-[3%] md:right-[8%] z-40 hidden sm:block">
        <CandleGroup flip />
      </div>
    </section>
  );
}
