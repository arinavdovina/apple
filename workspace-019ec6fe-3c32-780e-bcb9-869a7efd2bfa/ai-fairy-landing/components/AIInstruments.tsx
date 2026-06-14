"use client";

import React, { useRef, useLayoutEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { aiInstruments, type AIInstrument } from "@/lib/data";

export default function AIInstruments() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<AIInstrument | null>(null);

  useLayoutEffect(() => {
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from(".instruments-heading", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.12,
      });

      // Bottles stagger in
      gsap.from(".potion-bottle", {
        scrollTrigger: {
          trigger: ".bottles-grid",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 80,
        scale: 0.7,
        rotate: (i: number) => (i % 2 === 0 ? -8 : 8),
        duration: 0.8,
        stagger: 0.12,
        ease: "back.out(1.4)",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
      id="instruments"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-swamp-900 via-night-900 to-night-800" />
      <div className="absolute inset-0 bg-radial-glow opacity-20" />

      {/* Wooden shelf aesthetic — subtle horizontal lines */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 2px, #c9a227 2px, #c9a227 3px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14 md:mb-20">
          <p className="instruments-heading font-accent text-gold-400 text-lg md:text-xl mb-2">
            Зелья мастерства
          </p>
          <h2 className="instruments-heading font-heading text-3xl md:text-5xl lg:text-6xl gold-text mb-4">
            Бутылочки с ИИ-зельями
          </h2>
          <p className="instruments-heading font-body text-parchment/60 text-sm md:text-base max-w-2xl mx-auto">
            Каждое зелье — волшебный инструмент. Наведись, чтобы разглядеть, нажми
            — чтобы узнать секрет его силы.
          </p>
        </div>

        {/* Bottles grid */}
        <div className="bottles-grid grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {aiInstruments.map((instrument, i) => (
            <BottleCard
              key={instrument.id}
              instrument={instrument}
              index={i}
              onClick={() => setSelected(instrument)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <InstrumentModal
            instrument={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

// === Single bottle card ===
function BottleCard({
  instrument,
  index,
  onClick,
}: {
  instrument: AIInstrument;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      className="potion-bottle group relative flex flex-col items-center cursor-pointer"
      onClick={onClick}
      whileHover={{ y: -12, scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      aria-label={`Открыть ${instrument.name}`}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-500"
        style={{ background: instrument.glowColor }}
      />

      {/* The bottle SVG */}
      <BottleSVG instrument={instrument} index={index} />

      {/* Label */}
      <div className="relative z-10 text-center mt-3 md:mt-4 transition-colors duration-300">
        <h3 className="font-heading text-lg md:text-xl font-bold text-parchment group-hover:text-gold-300 transition-colors">
          {instrument.name}
        </h3>
        <p className="font-accent text-xs md:text-sm text-gold-500/70 group-hover:text-gold-400 transition-colors">
          {instrument.tagline}
        </p>
      </div>

      {/* Hover hint */}
      <span className="text-gold-400/0 group-hover:text-gold-400/60 text-xs mt-1 font-body transition-all duration-300">
        нажми →
      </span>
    </motion.button>
  );
}

// === Bottle SVG component ===
function BottleSVG({ instrument, index }: { instrument: AIInstrument; index: number }) {
  const [c1, c2] = instrument.bottleColor;
  // Slight tilt variation for organic feel
  const tilt = index % 3 === 0 ? -2 : index % 3 === 1 ? 1.5 : -1;

  return (
    <motion.div
      className="relative w-[clamp(90px,18vw,140px)] h-[clamp(140px,26vw,210px)]"
      animate={{ rotate: [tilt, tilt + 0.5, tilt] }}
      transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        viewBox="0 0 120 200"
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.5))" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`liquid-${instrument.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
          <linearGradient id={`glass-${instrument.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
            <stop offset="30%" stopColor="rgba(255,255,255,0.05)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
          </linearGradient>
          <radialGradient id={`bubble-${instrument.id}`}>
            <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <clipPath id={`bottleClip-${instrument.id}`}>
            <path d="M 48,60 Q 48,55 52,52 L 52,40 Q 50,38 50,35 L 50,28 Q 50,24 55,24 L 65,24 Q 70,24 70,28 L 70,35 Q 70,38 68,40 L 68,52 Q 72,55 72,60 L 80,75 Q 88,90 88,115 L 88,165 Q 88,182 72,184 L 48,184 Q 32,182 32,165 L 32,115 Q 32,90 40,75 Z" />
          </clipPath>
        </defs>

        {/* Liquid fill (clipped to bottle shape) */}
        <g clipPath={`url(#bottleClip-${instrument.id})`}>
          <rect x="20" y="90" width="80" height="100" fill={`url(#liquid-${instrument.id})`} />
          {/* Liquid surface wave */}
          <path
            d="M20,92 Q40,86 60,92 Q80,98 100,92 L100,100 L20,100 Z"
            fill="rgba(255,255,255,0.1)"
          />
          {/* Bubbles */}
          <circle cx="50" cy="140" r="3" fill={`url(#bubble-${instrument.id})`} className="animate-float-slow" />
          <circle cx="65" cy="160" r="2" fill={`url(#bubble-${instrument.id})`} className="animate-float-slow" style={{ animationDelay: "1s" }} />
          <circle cx="55" cy="120" r="1.5" fill={`url(#bubble-${instrument.id})`} className="animate-float-slow" style={{ animationDelay: "2s" }} />
        </g>

        {/* Bottle glass outline */}
        <path
          d="M 48,60 Q 48,55 52,52 L 52,40 Q 50,38 50,35 L 50,28 Q 50,24 55,24 L 65,24 Q 70,24 70,28 L 70,35 Q 70,38 68,40 L 68,52 Q 72,55 72,60 L 80,75 Q 88,90 88,115 L 88,165 Q 88,182 72,184 L 48,184 Q 32,182 32,165 L 32,115 Q 32,90 40,75 Z"
          fill={`url(#glass-${instrument.id})`}
          stroke="rgba(201,162,39,0.3)"
          strokeWidth="1.5"
        />

        {/* Glass shine highlight */}
        <path
          d="M 42,90 Q 38,100 38,120 L 38,160"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Cork / stopper */}
        <rect x="50" y="16" width="20" height="10" rx="2" fill="#6b4f2a" />
        <rect x="50" y="16" width="20" height="3" rx="1" fill="#8a6a3a" />
        {/* Wax seal on cork */}
        <circle cx="60" cy="18" r="4" fill={c1} opacity="0.6" />

        {/* Label on bottle */}
        <rect x="42" y="115" width="36" height="36" rx="3" fill="rgba(232,220,192,0.85)" />
        <text
          x="60"
          y="132"
          textAnchor="middle"
          fontSize="14"
          fill={c2}
        >
          {instrument.icon}
        </text>
        <text
          x="60"
          y="146"
          textAnchor="middle"
          fontSize="6"
          fill="#3a2a15"
          fontFamily="serif"
          fontWeight="bold"
        >
          {instrument.name.slice(0, 8)}
        </text>
      </svg>
    </motion.div>
  );
}

// === Instrument modal ===
function InstrumentModal({
  instrument,
  onClose,
}: {
  instrument: AIInstrument;
  onClose: () => void;
}) {
  const [c1, c2] = instrument.bottleColor;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center modal-backdrop bg-night-900/85 p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.7, opacity: 0, y: 30 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-2xl overflow-hidden border border-gold-700/30"
        style={{
          background: `linear-gradient(160deg, ${nightTint()}, ${swampTint()} 60%, ${nightTint()})`,
          boxShadow: `0 0 50px ${instrument.glowColor}, 0 20px 60px rgba(0,0,0,0.6)`,
        }}
      >
        {/* Top glow strip */}
        <div
          className="h-1.5 w-full"
          style={{ background: `linear-gradient(90deg, ${c2}, ${c1}, ${c2})` }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-night-800/80 border border-gold-700/40 text-gold-300 hover:bg-gold-700/30 transition-colors flex items-center justify-center"
          aria-label="Закрыть"
        >
          ✕
        </button>

        <div className="p-8 md:p-12">
          {/* Header with icon */}
          <div className="flex items-center gap-4 md:gap-6 mb-6">
            <div
              className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl flex-shrink-0 text-3xl md:text-4xl"
              style={{
                background: `linear-gradient(135deg, ${c1}, ${c2})`,
                boxShadow: `0 0 25px ${instrument.glowColor}`,
              }}
            >
              {instrument.icon}
            </div>
            <div>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-parchment">
                {instrument.name}
              </h3>
              <p className="font-accent text-gold-400 text-base md:text-lg">
                {instrument.tagline}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-700/40 to-transparent mb-6" />

          {/* Description */}
          <p className="font-body text-parchment/80 text-sm md:text-base leading-relaxed mb-6">
            {instrument.description}
          </p>

          {/* Features list */}
          <div className="space-y-3">
            <h4 className="font-heading text-gold-300 text-sm md:text-base uppercase tracking-wider mb-3">
              Что даёт это зелье:
            </h4>
            {instrument.features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <span
                  className="flex-shrink-0 mt-0.5 text-lg"
                  style={{ color: c1 }}
                >
                  ❧
                </span>
                <span className="font-body text-parchment/70 text-sm md:text-base">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Decorative footer */}
          <div className="flex items-center justify-center gap-3 mt-8 opacity-40">
            <span className="text-gold-600">✦</span>
            <span className="text-gold-600 text-xs font-accent">
              из арсенала наставника
            </span>
            <span className="text-gold-600">✦</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function nightTint() {
  return "#0d1320";
}
function swampTint() {
  return "#1a2417";
}
