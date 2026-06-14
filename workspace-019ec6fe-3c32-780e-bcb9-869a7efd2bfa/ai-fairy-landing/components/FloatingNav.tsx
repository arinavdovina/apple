"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Сказ", href: "#hero" },
  { label: "Предание", href: "#story" },
  { label: "Книга", href: "#book" },
  { label: "Зелья", href: "#instruments" },
  { label: "Плоды", href: "#stats" },
];

export default function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show nav after scrolling past hero
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed top-0 left-0 right-0 z-[90] flex justify-center px-4 pt-3 md:pt-4 pointer-events-none"
        >
          <div className="pointer-events-auto flex items-center gap-2 px-3 py-2 md:px-4 md:py-2.5 rounded-2xl border border-gold-700/30 bg-night-900/80 backdrop-blur-md glow-gold">
            {/* Apple emblem */}
            <a
              href="#hero"
              className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 text-night-900 text-sm md:text-base font-bold flex-shrink-0"
              aria-label="Наверх"
            >
              ✦
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 rounded-lg font-body text-sm text-parchment/70 hover:text-gold-300 hover:bg-gold-700/15 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA on desktop */}
            <a
              href="#cta"
              className="hidden md:inline-flex items-center px-4 py-1.5 rounded-lg bg-gradient-to-br from-gold-500 to-gold-700 text-night-900 font-heading text-sm font-bold hover:scale-105 transition-transform"
            >
              Начать
            </a>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              className="md:hidden flex flex-col gap-1 p-1.5"
              aria-label="Меню"
            >
              <span className={`block w-5 h-0.5 bg-gold-300 transition-transform ${open ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`block w-5 h-0.5 bg-gold-300 transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-gold-300 transition-transform ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
            </button>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="md:hidden absolute top-full mt-2 left-1/2 -translate-x-1/2 w-48 rounded-2xl border border-gold-700/30 bg-night-900/95 backdrop-blur-md p-2 pointer-events-auto"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2.5 rounded-lg font-body text-sm text-parchment/70 hover:text-gold-300 hover:bg-gold-700/15 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#cta"
                  onClick={() => setOpen(false)}
                  className="block mt-1 px-4 py-2.5 rounded-lg text-center font-heading text-sm font-bold bg-gradient-to-br from-gold-500 to-gold-700 text-night-900"
                >
                  Начать путь
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
