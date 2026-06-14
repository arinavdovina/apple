"use client";

import React, { useRef, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";

interface StoryPanel {
  id: string;
  rune: string;
  title: string;
  text: string;
  bgClass: string;
}

const panels: StoryPanel[] = [
  {
    id: "call",
    rune: "❦",
    title: "Зов странствия",
    text: "Всякий наставник однажды чувствует: рутины слишком много, а волшебства — слишком мало. Так начинается путь за ИИ-помощниками.",
    bgClass: "from-night-800 via-night-900 to-swamp-900",
  },
  {
    id: "forest",
    rune: "✦",
    title: "Тёмный лес рутины",
    text: "Конспекты, проверка тетрадей, расписания... Учитель тонет в болоте повседневных дел, не доходя до настоящего — живого урока.",
    bgClass: "from-swamp-900 via-night-900 to-night-800",
  },
  {
    id: "gift",
    rune: "☀",
    title: "Дар блюдечка",
    text: "Покатилось яблочко по наливному блюдечку — и открылись все тайны: инструменты, что берут рутину на себя и дарят время для творчества.",
    bgClass: "from-night-800 via-night-700 to-night-900",
  },
  {
    id: "transform",
    rune: "✧",
    title: "Преображение",
    text: "Репетитор становится творцом уроков, а не чернорабочим. ИИ готовит черновики — вы добавляете душу. Ученики видят разницу.",
    bgClass: "from-swamp-700 via-night-800 to-night-900",
  },
];

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const section = sectionRef.current!;

      const totalScroll = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${totalScroll}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      id="story"
    >
      {/* Section heading */}
      <div className="absolute top-0 left-0 right-0 z-30 text-center pt-8 md:pt-12 pointer-events-none">
        <p className="font-accent text-gold-400 text-lg md:text-xl mb-1">
          Предание гласит…
        </p>
        <h2 className="font-heading text-2xl md:text-4xl gold-text px-4">
          Путь репетитора через тёмный лес
        </h2>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="flex h-screen will-change-transform"
        style={{ width: "fit-content" }}
      >
        {panels.map((panel, i) => (
          <Panel key={panel.id} panel={panel} index={i} />
        ))}
      </div>
    </section>
  );
}

function Panel({ panel, index }: { panel: StoryPanel; index: number }) {
  return (
    <div
      className={`relative h-screen flex items-center justify-center bg-gradient-to-b ${panel.bgClass}`}
      style={{ width: "100vw" }}
    >
      {/* Decorative radial glow */}
      <div className="absolute inset-0 bg-radial-glow opacity-40" />

      {/* Giant faded rune in background */}
      <span className="absolute font-heading text-[40vw] md:text-[28vw] text-gold-500/[0.04] select-none pointer-events-none leading-none">
        {panel.rune}
      </span>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl px-8 md:px-16 text-center"
      >
        {/* Rune badge */}
        <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 mb-6 rounded-full border-2 border-gold-700/40 glow-gold">
          <span className="text-3xl md:text-4xl text-gold-300">{panel.rune}</span>
        </div>

        <span className="block text-gold-500 font-accent text-sm md:text-base tracking-widest uppercase mb-3">
          Глава {index + 1}
        </span>

        <h3 className="font-heading text-3xl md:text-5xl font-bold text-parchment mb-5 text-glow-gold">
          {panel.title}
        </h3>

        <p className="font-body text-base md:text-xl text-parchment/70 leading-relaxed">
          {panel.text}
        </p>
      </motion.div>

      {/* Panel progress dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {panels.map((_, di) => (
          <span
            key={di}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              di === index ? "bg-gold-400 w-6" : "bg-parchment/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
