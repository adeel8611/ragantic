import type { ReactElement } from "react";
import type { VisualKey } from "@/lib/caseStudies";

// Restrained, technical SVG visuals — one per project. No stock art, no cartoons.
export default function ProjectVisual({ kind }: { kind: VisualKey }) {
  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-card border border-border bg-bg-subtle p-6">
      {visuals[kind]}
    </div>
  );
}

const frame = "h-full w-full";

const visuals: Record<VisualKey, ReactElement> = {
  // Area chart trending up
  support: (
    <svg viewBox="0 0 320 180" className={frame} role="img" aria-label="Response time trending down">
      <defs>
        <linearGradient id="pv-support" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="20" x2="300" y1={30 + i * 38} y2={30 + i * 38} stroke="#E5E7EB" />
      ))}
      <polygon points="20,150 20,120 70,128 120,96 170,104 220,66 270,74 300,40 300,150" fill="url(#pv-support)" />
      <polyline points="20,120 70,128 120,96 170,104 220,66 270,74 300,40" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="300" cy="40" r="5" fill="#2563EB" stroke="#fff" strokeWidth="2.5" />
    </svg>
  ),

  // Voice / call waveform inside a ring
  receptionist: (
    <svg viewBox="0 0 320 180" className={frame} role="img" aria-label="Voice agent handling a call">
      <circle cx="160" cy="90" r="62" fill="none" stroke="#E5E7EB" strokeWidth="2" />
      <circle cx="160" cy="90" r="62" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeDasharray="346" strokeDashoffset="38" transform="rotate(-90 160 90)" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const heights = [16, 34, 22, 46, 28, 50, 24, 38, 18];
        const h = heights[i];
        return <rect key={i} x={120 + i * 9} y={90 - h / 2} width="4" height={h} rx="2" fill={i % 2 ? "#2563EB" : "#94A3B8"} />;
      })}
      <circle cx="160" cy="28" r="6" fill="#10B981" />
    </svg>
  ),

  // Chat bubbles
  chatbot: (
    <svg viewBox="0 0 320 180" className={frame} role="img" aria-label="Conversational assistant">
      <rect x="28" y="34" width="150" height="40" rx="12" fill="#FFFFFF" stroke="#E5E7EB" />
      <rect x="44" y="48" width="90" height="6" rx="3" fill="#CBD5E1" />
      <rect x="44" y="60" width="60" height="6" rx="3" fill="#E5E7EB" />
      <rect x="142" y="92" width="150" height="40" rx="12" fill="#2563EB" />
      <rect x="158" y="106" width="100" height="6" rx="3" fill="#BFDBFE" />
      <rect x="158" y="118" width="64" height="6" rx="3" fill="#93C5FD" />
      <circle cx="44" cy="150" r="4" fill="#94A3B8" />
      <circle cx="58" cy="150" r="4" fill="#94A3B8" />
      <circle cx="72" cy="150" r="4" fill="#94A3B8" />
    </svg>
  ),

  // Multi-platform node graph feeding a hub
  leadhunter: (
    <svg viewBox="0 0 320 180" className={frame} role="img" aria-label="Leads discovered across platforms">
      <g stroke="#CBD5E1" strokeWidth="1.5">
        <line x1="58" y1="40" x2="160" y2="90" />
        <line x1="48" y1="90" x2="160" y2="90" />
        <line x1="58" y1="140" x2="160" y2="90" />
        <line x1="262" y1="40" x2="160" y2="90" />
        <line x1="272" y1="90" x2="160" y2="90" />
        <line x1="262" y1="140" x2="160" y2="90" />
      </g>
      {[
        [58, 40], [48, 90], [58, 140], [262, 40], [272, 90], [262, 140],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
      ))}
      <circle cx="160" cy="90" r="20" fill="#2563EB" />
      <path d="M153 90l5 5 9-10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),

  // Bar chart with org grid
  hr: (
    <svg viewBox="0 0 320 180" className={frame} role="img" aria-label="HR admin time reduced">
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="24" x2="180" y1={40 + i * 36} y2={40 + i * 36} stroke="#E5E7EB" />
      ))}
      {[
        [40, 70], [76, 50], [112, 96], [148, 120],
      ].map(([x, h], i) => (
        <rect key={i} x={x} y={148 - h} width="22" height={h} rx="4" fill={i === 3 ? "#2563EB" : "#CBD5E1"} />
      ))}
      <g>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <circle key={`${r}-${c}`} cx={224 + c * 30} cy={48 + r * 30} r="9" fill={r === 0 && c === 1 ? "#2563EB" : "#FFFFFF"} stroke="#94A3B8" strokeWidth="1.5" />
          ))
        )}
      </g>
    </svg>
  ),
};
