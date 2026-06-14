"use client";

import React, { forwardRef } from "react";
import { mulberry32, inRange } from "@/lib/random";

/**
 * Layered parallax SVG background.
 * Each <div data-parallax-speed> child is moved at a different rate by GSAP.
 * - speed=0.1: sky/moon/stars (farthest)
 * - speed=0.3: distant mountains
 * - speed=0.5: far trees
 * - speed=0.8: near trees
 * - speed=1.2: grass/foreground (closest)
 */

interface ParallaxLayerProps {
  speed: number;
  children: React.ReactNode;
  className?: string;
}

export const ParallaxLayer = forwardRef<HTMLDivElement, ParallaxLayerProps>(
  ({ speed, children, className }, ref) => {
    return (
      <div
        ref={ref}
        data-parallax-speed={speed}
        className={`absolute inset-0 w-full h-full pointer-events-none ${className || ""}`}
      >
        {children}
      </div>
    );
  }
);
ParallaxLayer.displayName = "ParallaxLayer";

// === Far sky layer: moon, stars ===
export function SkyLayer() {
  return (
    <svg
      viewBox="0 0 1440 900"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(240,217,138,0.3)" />
          <stop offset="100%" stopColor="rgba(240,217,138,0)" />
        </radialGradient>
        <radialGradient id="moonBody" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f7e9b6" />
          <stop offset="60%" stopColor="#e0bf5e" />
          <stop offset="100%" stopColor="#9a7210" />
        </radialGradient>
      </defs>

      {/* Moon halo */}
      <circle cx="1150" cy="200" r="220" fill="url(#moonGlow)" />

      {/* Moon */}
      <circle cx="1150" cy="200" r="75" fill="url(#moonBody)" />
      {/* Moon craters */}
      <circle cx="1130" cy="185" r="8" fill="rgba(0,0,0,0.08)" />
      <circle cx="1165" cy="210" r="5" fill="rgba(0,0,0,0.06)" />
      <circle cx="1140" cy="225" r="6" fill="rgba(0,0,0,0.07)" />

      {/* Stars */}
      {STAR_POSITIONS.map((s, i) => (
        <circle
          key={`star-${i}`}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#f7e9b6"
          opacity={s.o}
          className="animate-twinkle"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}

      {/* Distant aurora mist */}
      <ellipse
        cx="400"
        cy="150"
        rx="500"
        ry="120"
        fill="rgba(61,79,48,0.15)"
        filter="blur(30px)"
      />
      <ellipse
        cx="900"
        cy="350"
        rx="600"
        ry="100"
        fill="rgba(36,52,88,0.2)"
        filter="blur(40px)"
      />
    </svg>
  );
}

// === Mid layer: distant mountains/hills silhouette ===
export function MountainsLayer() {
  return (
    <svg
      viewBox="0 0 1440 900"
      className="w-full h-full"
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#161f38" />
          <stop offset="100%" stopColor="#0d1320" />
        </linearGradient>
      </defs>

      {/* Back mountains */}
      <path
        d="M0,550 L0,900 L1440,900 L1440,500
           L1300,400 L1150,480 L1000,350 L850,460
           L700,380 L550,470 L400,360 L250,490 L100,420 Z"
        fill="url(#mountainGrad)"
        opacity="0.8"
      />

      {/* Fog band */}
      <rect x="0" y="470" width="1440" height="120" fill="rgba(36,52,88,0.3)" filter="blur(20px)" />
    </svg>
  );
}

// === Far trees layer ===
export function FarTreesLayer() {
  return (
    <svg
      viewBox="0 0 1440 900"
      className="w-full h-full"
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      {FAR_TREE_POSITIONS.map((t, i) => (
        <g key={`ftree-${i}`} transform={`translate(${t.x},${t.y}) scale(${t.s})`}>
          {/* Trunk */}
          <rect x="-4" y="-10" width="8" height="80" rx="3" fill="#1a1208" />
          {/* Foliage layers */}
          <path
            d="M0,-80 L-30,-40 L-20,-40 L-38,-10 L-25,-10 L-40,20 L40,20 L25,-10 L38,-10 L20,-40 L30,-40 Z"
            fill={t.dark ? "#101a14" : "#1a261a"}
          />
          <path
            d="M0,-65 L-22,-35 L-28,-5 L28,-5 L22,-35 Z"
            fill={t.dark ? "#0d1410" : "#15201a"}
          />
        </g>
      ))}
    </svg>
  );
}

// === Near trees layer (larger, darker) ===
export function NearTreesLayer() {
  return (
    <svg
      viewBox="0 0 1440 900"
      className="w-full h-full"
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      {NEAR_TREE_POSITIONS.map((t, i) => (
        <g key={`ntree-${i}`} transform={`translate(${t.x},${t.y}) scale(${t.s})`}>
          <rect x="-8" y="-20" width="16" height="120" rx="5" fill="#0a0804" />
          <path
            d="M0,-130 L-45,-70 L-32,-70 L-55,-30 L-38,-30 L-60,15 L60,15 L38,-30 L55,-30 L32,-70 L45,-70 Z"
            fill="#0a1008"
          />
          <path
            d="M0,-110 L-30,-60 L-38,-20 L38,-20 L30,-60 Z"
            fill="#080d06"
          />
        </g>
      ))}
    </svg>
  );
}

// === Foreground grass layer ===
export function GrassLayer() {
  return (
    <svg
      viewBox="0 0 1440 900"
      className="w-full h-full"
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2417" />
          <stop offset="100%" stopColor="#0d1408" />
        </linearGradient>
      </defs>

      {/* Ground mound */}
      <path
        d="M0,750 Q400,680 720,710 Q1080,740 1440,690 L1440,900 L0,900 Z"
        fill="url(#grassGrad)"
      />

      {/* Grass tufts */}
      {GRASS_TUFTS.map((g, i) => (
        <g key={`grass-${i}`} transform={`translate(${g.x},${g.y})`}>
          <path d="M0,0 Q-3,-15 -6,-22" stroke="#2c3a24" strokeWidth="2" fill="none" />
          <path d="M2,0 Q4,-18 7,-25" stroke="#2c3a24" strokeWidth="2" fill="none" />
          <path d="M-2,0 Q-1,-12 -2,-18" stroke="#1a2612" strokeWidth="1.5" fill="none" />
        </g>
      ))}

      {/* Fireflies */}
      {FIREFLY_POSITIONS.map((f, i) => (
        <g key={`firefly-${i}`}>
          <circle cx={f.x} cy={f.y} r="6" fill="rgba(240,217,138,0.15)" className="animate-float-slow" style={{ animationDelay: `${i * 0.5}s` }} />
          <circle cx={f.x} cy={f.y} r="2" fill="#f0d98a" className="animate-twinkle" style={{ animationDelay: `${i * 0.3}s` }} />
        </g>
      ))}
    </svg>
  );
}

// === Decorative candle ===
export function CandleGroup({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`relative ${flip ? "scale-x-[-1]" : ""}`}
      style={{ width: 120, height: 200 }}
    >
      <svg viewBox="0 0 120 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="flameGlow" cx="50%" cy="30%" r="50%">
            <stop offset="0%" stopColor="rgba(232,122,90,0.5)" />
            <stop offset="100%" stopColor="rgba(232,122,90,0)" />
          </radialGradient>
          <linearGradient id="candleWax" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3a3220" />
            <stop offset="50%" stopColor="#5a4f30" />
            <stop offset="100%" stopColor="#2a2415" />
          </linearGradient>
          <radialGradient id="flameCore" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor="#fff5d0" />
            <stop offset="50%" stopColor="#f0c050" />
            <stop offset="100%" stopColor="#d65a3a" />
          </radialGradient>
        </defs>

        {/* Glow */}
        <circle cx="60" cy="40" r="50" fill="url(#flameGlow)" className="animate-flicker" />

        {/* Candle holder */}
        <ellipse cx="60" cy="185" rx="30" ry="8" fill="#9a7210" />
        <path d="M35,185 Q35,165 45,160 L75,160 Q85,165 85,185 Z" fill="#c9a227" />
        <ellipse cx="60" cy="160" rx="20" ry="5" fill="#6b4f12" />

        {/* Candle body */}
        <rect x="48" y="80" width="24" height="82" rx="3" fill="url(#candleWax)" />
        {/* Wax drips */}
        <path d="M48,85 Q46,95 48,105 L48,85 Z" fill="#4a3f25" />
        <path d="M72,88 Q74,100 72,112 L72,88 Z" fill="#4a3f25" />

        {/* Wick */}
        <rect x="59" y="72" width="2" height="10" fill="#1a1208" />

        {/* Flame */}
        <g className="animate-flicker">
          <path
            d="M60,72 Q50,55 60,35 Q70,55 60,72 Z"
            fill="url(#flameCore)"
          />
          <path
            d="M60,68 Q54,58 60,45 Q66,58 60,68 Z"
            fill="#fff5d0"
            opacity="0.7"
          />
        </g>
      </svg>
    </div>
  );
}

// === Position data ===
// Deterministic seeded PRNG — ensures identical output
// on server and client to avoid hydration mismatches.
const rand = mulberry32(42);
const randRange = (min: number, max: number) => inRange(Math.round(rand() * 1000) / 1000, min, max);

const STAR_POSITIONS = Array.from({ length: 60 }).map(() => ({
  x: randRange(0, 1440),
  y: randRange(0, 450),
  r: randRange(0.3, 1.8),
  o: randRange(0.3, 0.9),
}));

const FAR_TREE_POSITIONS = [
  { x: 50, y: 620, s: 0.7, dark: false },
  { x: 200, y: 640, s: 0.6, dark: true },
  { x: 350, y: 600, s: 0.8, dark: false },
  { x: 500, y: 630, s: 0.55, dark: true },
  { x: 660, y: 610, s: 0.7, dark: false },
  { x: 820, y: 640, s: 0.65, dark: true },
  { x: 980, y: 600, s: 0.75, dark: false },
  { x: 1120, y: 625, s: 0.6, dark: true },
  { x: 1280, y: 615, s: 0.7, dark: false },
  { x: 1380, y: 635, s: 0.55, dark: true },
];

const NEAR_TREE_POSITIONS = [
  { x: -30, y: 760, s: 1.4 },
  { x: 150, y: 800, s: 1.2 },
  { x: 320, y: 780, s: 1.5 },
  { x: 580, y: 790, s: 1.3 },
  { x: 850, y: 770, s: 1.6 },
  { x: 1100, y: 800, s: 1.2 },
  { x: 1320, y: 775, s: 1.5 },
  { x: 1450, y: 790, s: 1.3 },
];

const GRASS_TUFTS = Array.from({ length: 40 }).map((_, i) => ({
  x: (i / 40) * 1440 + randRange(0, 30),
  y: randRange(760, 860),
}));

const FIREFLY_POSITIONS = [
  { x: 200, y: 500 },
  { x: 400, y: 420 },
  { x: 650, y: 480 },
  { x: 850, y: 440 },
  { x: 1050, y: 500 },
  { x: 1250, y: 460 },
  { x: 300, y: 560 },
  { x: 900, y: 560 },
];
