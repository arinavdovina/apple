"use client";

import React, { useRef, useLayoutEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";
import { bookPages } from "@/lib/data";
import { seededFloats, inRange } from "@/lib/random";

export default function BookOfKnowledge() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  useLayoutEffect(() => {
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      // Book entrance animation
      gsap.from(bookRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 60,
        scale: 0.9,
        duration: 1,
        ease: "power3.out",
      });

      // Heading reveal
      gsap.from(".book-heading", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openBook = useCallback(() => {
    setCurrentPage(0);
    setIsOpen(true);
  }, []);

  const closeBook = useCallback(() => {
    setIsOpen(false);
  }, []);

  const nextPage = useCallback(() => {
    setCurrentPage((p) => Math.min(p + 1, bookPages.length - 1));
  }, []);

  const prevPage = useCallback(() => {
    setCurrentPage((p) => Math.max(p - 1, 0));
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen py-24 md:py-32 overflow-hidden"
      id="book"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-night-900 via-night-800 to-swamp-900" />
      <div className="absolute inset-0 bg-radial-glow opacity-30" />

      {/* Floating particles */}
      {seededFloats(1234, 15).map((rnd, i) => {
        const left = inRange(rnd, 0, 100);
        const top = inRange(seededFloats(1234 + i, 1)[0], 0, 100);
        const duration = inRange(rnd, 4, 8);
        const delay = inRange(rnd, 0, 3);
        return (
          <motion.span
            key={`particle-${i}`}
            className="absolute w-1 h-1 rounded-full bg-gold-400/40"
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration, repeat: Infinity, delay }}
          />
        );
      })}

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <p className="book-heading font-accent text-gold-400 text-lg md:text-xl mb-2">
            Открой фолиант
          </p>
          <h2 className="book-heading font-heading text-3xl md:text-5xl lg:text-6xl gold-text mb-3">
            Книга Знаний
          </h2>
          <p className="book-heading font-body text-parchment/60 text-sm md:text-base max-w-xl mx-auto">
            Наведись на книгу, чтобы почувствовать её силу. Нажми — и перелистни
            страницы мудрости.
          </p>
        </div>

        {/* Closed book display */}
        <div className="flex justify-center">
          <motion.button
            ref={bookRef}
            onClick={openBook}
            whileHover={{
              y: -16,
              rotateX: -8,
              scale: 1.03,
              transition: { duration: 0.4 },
            }}
            whileTap={{ scale: 0.98 }}
            className="relative cursor-pointer"
            style={{ transformStyle: "preserve-3d", perspective: "1200px" }}
            aria-label="Открыть книгу знаний"
          >
            <ClosedBook />
          </motion.button>
        </div>

        {/* Hover hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-8 text-gold-500/60 font-accent text-base md:text-lg"
        >
          ✦ Нажми, чтобы раскрыть ✦
        </motion.p>
      </div>

      {/* Fullscreen Book Modal */}
      <AnimatePresence>
        {isOpen && (
          <BookModal
            currentPage={currentPage}
            onClose={closeBook}
            onNext={nextPage}
            onPrev={prevPage}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

// === Closed book SVG ===
function ClosedBook() {
  return (
    <div className="relative" style={{ width: "min(80vw, 340px)", height: "min(100vw, 440px)" }}>
      {/* Glow */}
      <div className="absolute inset-0 bg-gold-500/20 blur-3xl rounded-full" />

      <svg
        viewBox="0 0 340 440"
        className="relative w-full h-full drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bookCover" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3d2415" />
            <stop offset="50%" stopColor="#2a1810" />
            <stop offset="100%" stopColor="#1a0e08" />
          </linearGradient>
          <linearGradient id="bookSpine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c9a227" />
            <stop offset="100%" stopColor="#6b4f12" />
          </linearGradient>
        </defs>

        {/* Book cover */}
        <rect x="20" y="20" width="300" height="400" rx="6" fill="url(#bookCover)" />

        {/* Spine shadow */}
        <rect x="20" y="20" width="12" height="400" rx="6" fill="rgba(0,0,0,0.4)" />

        {/* Gold ornamental border */}
        <rect
          x="38"
          y="38"
          width="268"
          height="364"
          rx="3"
          fill="none"
          stroke="#c9a227"
          strokeWidth="2"
          opacity="0.6"
        />
        <rect
          x="46"
          y="46"
          width="252"
          height="348"
          rx="2"
          fill="none"
          stroke="#9a7210"
          strokeWidth="1"
          opacity="0.4"
        />

        {/* Corner ornaments */}
        {[
          { x: 44, y: 44 },
          { x: 280, y: 44 },
          { x: 44, y: 372 },
          { x: 280, y: 372 },
        ].map((c, i) => (
          <g key={`corner-${i}`} transform={`translate(${c.x},${c.y})`}>
            <path d="M0,0 L12,0 M0,0 L0,12" stroke="#c9a227" strokeWidth="1.5" opacity="0.7" />
          </g>
        ))}

        {/* Central emblem */}
        <g transform="translate(170, 180)">
          <circle r="55" fill="none" stroke="#c9a227" strokeWidth="1.5" opacity="0.4" />
          <circle r="45" fill="none" stroke="#9a7210" strokeWidth="1" opacity="0.3" />
          {/* Apple emblem */}
          <circle cx="0" cy="0" r="22" fill="#9a7210" opacity="0.3" />
          <path
            d="M0,-15 C-12,-16 -20,-8 -20,5 C-20,18 -10,25 0,25 C10,25 20,18 20,5 C20,-8 12,-16 0,-15 Z"
            fill="#c9a227"
            opacity="0.8"
          />
          <rect x="-2" y="-22" width="4" height="8" rx="1" fill="#c9a227" />
          <path d="M2,-20 Q12,-26 16,-22 Q10,-16 2,-20" fill="#5a8f3d" opacity="0.7" />
        </g>

        {/* Title on cover */}
        <text
          x="170"
          y="280"
          textAnchor="middle"
          fill="#e0bf5e"
          fontFamily="Georgia, serif"
          fontSize="22"
          fontWeight="bold"
          letterSpacing="3"
        >
          КНИГА
        </text>
        <text
          x="170"
          y="312"
          textAnchor="middle"
          fill="#9a7210"
          fontFamily="Georgia, serif"
          fontSize="18"
          letterSpacing="5"
        >
          ЗНАНИЙ
        </text>

        {/* Decorative line */}
        <line x1="120" y1="332" x2="220" y2="332" stroke="#c9a227" strokeWidth="0.8" opacity="0.5" />
      </svg>

      {/* Pages peeking at bottom */}
      <div className="absolute bottom-1 left-3 right-3 h-2 bg-parchment/30 rounded-b-md" />
      <div className="absolute bottom-3 left-3 right-3 h-1 bg-parchment/20 rounded-b-md" />
    </div>
  );
}

// === Fullscreen open book modal ===
function BookModal({
  currentPage,
  onClose,
  onNext,
  onPrev,
}: {
  currentPage: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const page = bookPages[currentPage];
  const isLast = currentPage === bookPages.length - 1;
  const isFirst = currentPage === 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[100] flex items-center justify-center modal-backdrop bg-night-900/85 p-4 md:p-8"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-5 right-5 md:top-8 md:right-8 z-50 w-11 h-11 rounded-full border border-gold-700/50 bg-night-800/80 text-gold-300 hover:bg-gold-700/30 hover:text-gold-200 transition-colors flex items-center justify-center text-xl"
        aria-label="Закрыть книгу"
      >
        ✕
      </button>

      {/* Book spread */}
      <motion.div
        initial={{ scale: 0.6, rotateY: -40, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        exit={{ scale: 0.6, rotateY: 40, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-5xl"
        style={{ perspective: "2000px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative grid grid-cols-1 md:grid-cols-2 rounded-lg overflow-hidden shadow-2xl"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #f0e6cc 0%, #e8dcc0 50%, #d9c9a3 100%)",
            minHeight: "60vh",
            boxShadow:
              "0 0 60px rgba(201,162,39,0.2), 0 20px 80px rgba(0,0,0,0.6)",
          }}
        >
          {/* Center spine */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-3 -translate-x-1/2 bg-gradient-to-b from-gold-700/30 via-black/20 to-gold-700/30 z-20" />

          {/* Left page - illustration */}
          <motion.div
            key={`left-${currentPage}`}
            initial={{ rotateY: -25, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center justify-center p-8 md:p-12 text-center border-r border-gold-700/20"
          >
            {/* Page number */}
            <span className="absolute top-4 left-1/2 -translate-x-1/2 text-gold-700/50 text-sm font-manuscript">
              {String(currentPage + 1).padStart(2, "0")}
            </span>

            {/* Large illustration */}
            <motion.div
              key={`illus-${currentPage}`}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
              className="text-[clamp(5rem,15vw,9rem)] mb-6 drop-shadow-lg"
            >
              {page.illustration}
            </motion.div>

            {/* Decorative flourish */}
            <svg width="120" height="20" className="text-gold-700/40">
              <path
                d="M10,10 Q60,2 60,10 Q60,18 110,10"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
              <circle cx="60" cy="10" r="2" fill="currentColor" />
            </svg>
          </motion.div>

          {/* Right page - text */}
          <motion.div
            key={`right-${currentPage}`}
            initial={{ rotateY: 25, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative flex flex-col justify-center p-8 md:p-12"
            style={{ color: "#3a2a15" }}
          >
            <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-night-800">
              {page.title}
            </h3>

            <div className="w-16 h-px bg-gold-700/40 mb-6" />

            <p className="font-manuscript text-lg md:text-xl leading-relaxed text-night-700/90">
              {page.content}
            </p>

            {/* Page corner ornament */}
            <div className="absolute bottom-4 right-6 text-gold-700/30 text-2xl">
              ❦
            </div>
          </motion.div>

          {/* Aged paper texture overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
        </div>

        {/* Navigation controls */}
        <div className="flex items-center justify-between mt-6 px-2">
          <button
            onClick={onPrev}
            disabled={isFirst}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gold-700/40 text-gold-300 font-body text-sm md:text-base disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gold-700/20 transition-colors"
          >
            ← Назад
          </button>

          <span className="text-parchment/50 font-manuscript text-sm">
            {currentPage + 1} / {bookPages.length}
          </span>

          <button
            onClick={onNext}
            disabled={isLast}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gold-700/40 text-gold-300 font-body text-sm md:text-base disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gold-700/20 transition-colors"
          >
            Далее →
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
