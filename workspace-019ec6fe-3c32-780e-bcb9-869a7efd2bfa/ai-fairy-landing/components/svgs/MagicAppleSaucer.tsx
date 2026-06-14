"use client";

import React, { forwardRef } from "react";

interface MagicAppleProps {
  className?: string;
}

/**
 * The centerpiece: a golden saucer with a glowing apple
 * and a circular "content ring" that gets revealed on scroll.
 * The apple is positioned to orbit via GSAP motionPath.
 */
export const MagicAppleSaucer = forwardRef<SVGSVGElement, MagicAppleProps>(
  ({ className }, ref) => {
    return (
      <svg
        ref={ref}
        viewBox="0 0 600 600"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gold gradient for saucer */}
          <radialGradient id="saucerGold" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#f0d98a" />
            <stop offset="40%" stopColor="#c9a227" />
            <stop offset="75%" stopColor="#9a7210" />
            <stop offset="100%" stopColor="#5a3f0a" />
          </radialGradient>

          {/* Apple red-gold gradient */}
          <radialGradient id="appleGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffe8a0" />
            <stop offset="30%" stopColor="#e87a3a" />
            <stop offset="65%" stopColor="#b8492f" />
            <stop offset="100%" stopColor="#6b2010" />
          </radialGradient>

          {/* Inner glow */}
          <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(240,217,138,0.8)" />
            <stop offset="50%" stopColor="rgba(201,162,39,0.3)" />
            <stop offset="100%" stopColor="rgba(10,14,26,0)" />
          </radialGradient>

          {/* Rim shadow */}
          <linearGradient id="rimShade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0,0,0,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.4)" />
          </linearGradient>

          {/* Apple leaf gradient */}
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5a8f3d" />
            <stop offset="100%" stopColor="#2c4a1f" />
          </linearGradient>

          {/* Soft drop shadow filter */}
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="appleGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0.5
                      0 0.8 0 0 0.3
                      0 0 0.3 0 0.1
                      0 0 0 1 0"
              result="colored"
            />
            <feMerge>
              <feMergeNode in="colored" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer ambient glow behind saucer */}
        <circle
          cx="300"
          cy="300"
          r="230"
          fill="url(#innerGlow)"
          className="apple-ambient-glow"
        />

        {/* === SAUCER (блюдечко) === */}
        {/* Saucer base ellipse - bottom shadow */}
        <ellipse cx="300" cy="320" rx="220" ry="195" fill="#0a0e1a" opacity="0.5" />

        {/* Saucer rim - outer */}
        <ellipse cx="300" cy="310" rx="215" ry="188" fill="url(#saucerGold)" />

        {/* Saucer decorative outer ring */}
        <ellipse
          cx="300"
          cy="310"
          rx="215"
          ry="188"
          fill="none"
          stroke="#6b4f12"
          strokeWidth="2"
          opacity="0.6"
        />

        {/* Ornamental dots around rim */}
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i / 36) * Math.PI * 2;
          // Round to avoid floating-point hydration mismatches (Node vs V8)
          const x = Math.round((300 + Math.cos(angle) * 205) * 100) / 100;
          const y = Math.round((310 + Math.sin(angle) * 178) * 100) / 100;
          return (
            <circle
              key={`dot-${i}`}
              cx={x}
              cy={y}
              r="2"
              fill="#f0d98a"
              opacity="0.5"
            />
          );
        })}

        {/* Inner bowl well */}
        <ellipse cx="300" cy="305" rx="175" ry="150" fill="#0d1320" />
        <ellipse cx="300" cy="305" rx="175" ry="150" fill="url(#innerGlow)" opacity="0.4" />

        {/* Inner rim highlight */}
        <ellipse
          cx="300"
          cy="305"
          rx="175"
          ry="150"
          fill="none"
          stroke="#c9a227"
          strokeWidth="1.5"
          opacity="0.4"
        />

        {/* Inner decorative pattern - concentric */}
        <ellipse
          cx="300"
          cy="305"
          rx="140"
          ry="118"
          fill="none"
          stroke="#9a7210"
          strokeWidth="0.8"
          opacity="0.3"
          strokeDasharray="4 6"
        />

        {/* Content reveal circle (gets shown by GSAP mask animation) */}
        <g className="saucer-content-reveal" opacity="0">
          <circle cx="300" cy="305" r="110" fill="rgba(201,162,39,0.08)" />
          <circle
            cx="300"
            cy="305"
            r="110"
            fill="none"
            stroke="#e0bf5e"
            strokeWidth="1"
            opacity="0.5"
            strokeDasharray="2 4"
          />
          {/* Runic / manuscript symbols revealed inside */}
          <text
            x="300"
            y="295"
            textAnchor="middle"
            fontSize="28"
            fill="#e0bf5e"
            fontFamily="serif"
            opacity="0.6"
          >
            ✦ ❂ ✦
          </text>
          <text
            x="300"
            y="330"
            textAnchor="middle"
            fontSize="16"
            fill="#f0d98a"
            fontFamily="serif"
            opacity="0.5"
            letterSpacing="4"
          >
            НАЛИВНОЕ
          </text>
        </g>

        {/* Saucer top rim shine */}
        <ellipse
          cx="300"
          cy="160"
          rx="120"
          ry="30"
          fill="rgba(247,233,182,0.2)"
          filter="url(#softGlow)"
        />

        {/* === ORBIT PATH (invisible, used by GSAP motionPath) === */}
        {/* Visible faint orbit ring */}
        <circle
          cx="300"
          cy="305"
          r="155"
          fill="none"
          stroke="rgba(201,162,39,0.12)"
          strokeWidth="1"
          strokeDasharray="3 8"
          className="orbit-ring"
        />

        {/* === THE APPLE (positioned by GSAP, default top of orbit) === */}
        <g
          className="magic-apple"
          style={{ transformOrigin: "300px 150px" }}
        >
          {/* Apple glow */}
          <circle cx="300" cy="150" r="50" fill="rgba(232,122,90,0.25)" filter="url(#appleGlow)" />

          {/* Apple body */}
          <path
            d="M 300 110
               C 275 108, 255 120, 253 145
               C 250 175, 265 200, 285 208
               C 295 212, 305 212, 315 208
               C 335 200, 350 175, 347 145
               C 345 120, 325 108, 300 110 Z"
            fill="url(#appleGrad)"
          />

          {/* Apple highlight */}
          <ellipse cx="282" cy="135" rx="12" ry="20" fill="rgba(255,240,200,0.35)" />
          <ellipse cx="280" cy="130" rx="5" ry="9" fill="rgba(255,255,255,0.5)" />

          {/* Apple dimple bottom */}
          <ellipse cx="300" cy="206" rx="8" ry="4" fill="rgba(0,0,0,0.2)" />

          {/* Stem */}
          <path
            d="M 300 110 Q 302 100 300 92"
            stroke="#4a3015"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />

          {/* Leaf */}
          <path
            d="M 303 98
               Q 320 88 330 95
               Q 322 105 310 103
               Q 304 102 303 98 Z"
            fill="url(#leafGrad)"
          />
          {/* Leaf vein */}
          <path
            d="M 305 100 Q 318 97 328 96"
            stroke="rgba(0,0,0,0.2)"
            strokeWidth="0.8"
            fill="none"
          />
        </g>

        {/* Foreground shine sparkles */}
        <g className="saucer-sparkles">
          <circle cx="200" cy="200" r="1.5" fill="#f7e9b6" opacity="0.6" />
          <circle cx="410" cy="220" r="2" fill="#f7e9b6" opacity="0.4" />
          <circle cx="390" cy="390" r="1.5" fill="#f7e9b6" opacity="0.5" />
          <circle cx="190" cy="380" r="1" fill="#f7e9b6" opacity="0.3" />
        </g>
      </svg>
    );
  }
);

MagicAppleSaucer.displayName = "MagicAppleSaucer";
