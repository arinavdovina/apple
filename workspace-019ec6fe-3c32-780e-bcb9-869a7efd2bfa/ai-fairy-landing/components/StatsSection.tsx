"use client";

import React, { useRef, useLayoutEffect } from "react";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { stats } from "@/lib/data";

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(".stat-card", {
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 50,
        scale: 0.85,
        duration: 0.7,
        stagger: 0.15,
        ease: "back.out(1.5)",
      });

      gsap.from(".stats-heading", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.1,
      });

      // Animated counters
      const valueEls = sectionRef.current!.querySelectorAll(".stat-value");
      valueEls.forEach((el) => {
        const text = el.textContent || "";
        const numeric = parseInt(text.replace(/\D/g, ""), 10);
        if (!isNaN(numeric) && text.includes("%")) {
          const counter = { val: 0 };
          gsap.to(counter, {
            val: numeric,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.val)}%`;
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 md:py-28 overflow-hidden"
      id="stats"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-night-800 via-night-900 to-swamp-900" />
      <div className="absolute inset-0 bg-radial-glow opacity-25" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="stats-heading font-accent text-gold-400 text-lg md:text-xl mb-1">
            Плоды труда
          </p>
          <h2 className="stats-heading font-heading text-2xl md:text-4xl gold-text">
            Что даст тебе этот путь
          </h2>
        </div>

        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-card group relative text-center p-6 md:p-8 rounded-2xl border border-gold-700/20 bg-night-800/40 backdrop-blur-sm hover:border-gold-500/40 hover:bg-night-800/60 transition-all duration-500"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-gold-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold gold-text mb-2 stat-value">
                  {stat.value}
                </div>
                <p className="font-body text-parchment/60 text-xs md:text-sm leading-snug">
                  {stat.label}
                </p>
              </div>

              {/* Corner accents */}
              <span className="absolute top-2 left-2 w-3 h-3 border-l border-t border-gold-600/30" />
              <span className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-gold-600/30" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
