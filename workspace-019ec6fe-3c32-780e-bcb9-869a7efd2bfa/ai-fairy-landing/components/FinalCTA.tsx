"use client";

import React, { useRef, useLayoutEffect, useState } from "react";
import { motion } from "framer-motion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { seededFloats, inRange } from "@/lib/random";

export default function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const appleRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  useLayoutEffect(() => {
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(".cta-heading", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
      });

      gsap.from(".cta-form", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
      });

      // Floating apple in final section
      gsap.to(appleRef.current, {
        y: -25,
        rotation: 8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 overflow-hidden"
      id="cta"
    >
      {/* Deep night background */}
      <div className="absolute inset-0 bg-gradient-to-b from-swamp-900 via-night-900 to-night-900" />

      {/* Stars in this section */}
      {seededFloats(5678, 30).map((rnd, i) => {
        const left = inRange(rnd, 0, 100);
        const top = inRange(seededFloats(5678 + i, 1)[0], 0, 60);
        const size = inRange(rnd, 1, 3);
        return (
          <span
            key={`cta-star-${i}`}
            className="absolute rounded-full bg-gold-300 animate-twinkle"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDelay: `${i * 0.15}s`,
            }}
          />
        );
      })}

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        {/* Floating apple emblem */}
        <div ref={appleRef} className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-gold-500/30 blur-3xl rounded-full" />
            <svg viewBox="0 0 100 100" className="relative w-20 h-20 md:w-24 md:h-24" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="ctaApple" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#ffe8a0" />
                  <stop offset="40%" stopColor="#e87a3a" />
                  <stop offset="100%" stopColor="#6b2010" />
                </radialGradient>
              </defs>
              <path
                d="M50,22 C38,20 28,28 26,42 C23,58 32,72 44,76 C48,77 52,77 56,76 C68,72 77,58 74,42 C72,28 62,20 50,22 Z"
                fill="url(#ctaApple)"
              />
              <ellipse cx="40" cy="36" rx="5" ry="9" fill="rgba(255,240,200,0.4)" />
              <path d="M50,22 Q51,14 50,8" stroke="#4a3015" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M53,12 Q66,6 72,12 Q64,18 54,16 Z" fill="#5a8f3d" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <p className="cta-heading font-accent text-gold-400 text-xl md:text-2xl mb-3">
          Яблочко покатилось…
        </p>
        <h2 className="cta-heading font-heading text-3xl md:text-5xl lg:text-6xl gold-text mb-5">
          Открой своё блюдечко
        </h2>
        <p className="cta-heading font-body text-parchment/70 text-base md:text-lg max-w-xl mx-auto mb-10">
          Оставь свой посадочный чертог (email), и мы пришлём первую главу курса
          «Яблочко Наливное» — сказку о том, как ИИ меняет работу репетитора.
        </p>

        {/* Form */}
        {!submitted ? (
          <motion.form
            onSubmit={handleSubmit}
            className="cta-form relative max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl border border-gold-700/30 bg-night-800/60 backdrop-blur-sm glow-gold">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="твой@email.черлог"
                className="flex-1 bg-transparent text-parchment placeholder:text-parchment/30 px-4 py-3 font-body text-sm md:text-base outline-none"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 text-night-900 font-heading font-bold text-sm md:text-base whitespace-nowrap shadow-lg"
              >
                Получить главу ✦
              </motion.button>
            </div>
            <p className="mt-4 text-xs text-parchment/40 font-body">
              Никакого спама. Только мудрость и советы по ИИ.
            </p>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="cta-form relative max-w-md mx-auto p-8 rounded-2xl border border-gold-500/40 bg-night-800/60 backdrop-blur-sm glow-gold"
          >
            <div className="text-4xl mb-3">🍎</div>
            <h3 className="font-heading text-xl md:text-2xl text-gold-300 mb-2">
              Яблочко получено!
            </h3>
            <p className="font-body text-parchment/70 text-sm md:text-base">
              Первая глава летит к тебе. Проверь посадочный чертог — мудрость уже
              в пути.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
