"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="relative w-full py-12 md:py-16 overflow-hidden bg-night-900 border-t border-gold-700/20">
      <div className="absolute inset-0 bg-radial-glow opacity-20" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Ornamental divider */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-gold-700/40" />
          <span className="text-gold-500 text-xl">✦</span>
          <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-gold-700/40" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-10">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-heading text-xl gold-text mb-2">
              Яблочко Наливное
            </h3>
            <p className="font-accent text-gold-500/60 text-sm">
              Сказочный курс по ИИ для репетиторов
            </p>
          </div>

          {/* Links */}
          <div className="text-center">
            <h4 className="font-heading text-gold-300 text-sm uppercase tracking-wider mb-3">
              Главы сказки
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Начало пути", href: "#hero" },
                { label: "Предание", href: "#story" },
                { label: "Книга Знаний", href: "#book" },
                { label: "Зелья мастерства", href: "#instruments" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-parchment/50 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="text-center md:text-right">
            <h4 className="font-heading text-gold-300 text-sm uppercase tracking-wider mb-3">
              Связь с наставником
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:hello@apple-ai.course"
                  className="font-body text-sm text-parchment/50 hover:text-gold-400 transition-colors"
                >
                  ✉ hello@apple-ai.course
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="font-body text-sm text-parchment/50 hover:text-gold-400 transition-colors"
                >
                  ✦ Telegram-гильдия
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center gap-2 pt-6 border-t border-gold-700/10">
          <p className="font-body text-xs text-parchment/40 text-center">
            © {new Date().getFullYear()} «Яблочко Наливное». Сказано — сделано с
            любовью и ИИ.
          </p>
          <p className="font-accent text-gold-500/40 text-sm">
            Покатай яблочко по блюдечку — увидишь весь мир
          </p>
        </div>
      </div>
    </footer>
  );
}
