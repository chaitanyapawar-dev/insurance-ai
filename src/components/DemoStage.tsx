"use client";

import React from "react";

interface SubPanel {
  label: string;
  colorHex: string; // The color of the label and the dot
  nodes: string[];
}

interface DemoStageProps {
  id: string; // "L 1"
  title: string;
  tags: string[]; // ["pdfplumber", "Tesseract", ...]
  baseColor: string; // the left tab color (e.g. #4f6ef7)
  panels: SubPanel[];
  isActive: boolean;
  isComplete: boolean;
}

export default function DemoStage({
  id,
  title,
  tags,
  baseColor,
  panels,
  isActive,
  isComplete,
}: DemoStageProps) {
  // Determine opacity based on active state.
  // If we haven't reached this stage, it should be dim. 
  // If active, it pulses slightly or is fully opaque.
  // If complete, it is normally opaque.
  const containerOpacity = isActive || isComplete ? "opacity-100" : "opacity-30";
  const borderHighlight = isActive ? `border-[${baseColor}] shadow-[0_0_24px_rgba(${baseColor},0.2)]` : "border-[#3a4470]";

  return (
    <div className={`flex items-stretch gap-4 w-full transition-all duration-700 ${containerOpacity} ${isActive ? 'scale-[1.01]' : 'scale-100'}`}>
      
      {/* Left Pill (L 1, L 2, etc.) */}
      <div 
        className="w-12 rounded-lg flex flex-col items-center justify-center shrink-0 border border-black/20"
        style={{ backgroundColor: baseColor, boxShadow: isActive ? `0 0 20px ${baseColor}60` : 'none' }}
      >
        <span className="text-[#f0f4ff] font-bold text-[14px] rotate-180 leading-none py-4" style={{ writingMode: "vertical-rl", fontFamily: 'var(--font-dm-mono)' }}>
          {id}
        </span>
      </div>

      {/* Main Content Box */}
      <div 
        className={`flex-1 bg-transparent border rounded-xl overflow-hidden flex flex-col transition-all duration-300 ${isActive ? 'border-[#4f6ef7]' : 'border-[#2a3154]'} bg-[#171b2e]`}
      >
        <div className="bg-[#1c2138] border-b border-[#2a3154] px-5 py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <h3 className="text-[17px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-inter)' }}>{title}</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((t, idx) => (
              <span key={idx} className="border border-[#4a5580] text-[#8899cc] text-[10px] px-2 py-0.5 rounded-full" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Dynamic Inner Grid for Panels */}
        <div 
          className="p-5 grid gap-4 relative" 
          style={{ gridTemplateColumns: `repeat(${Math.max(1, panels.length)}, minmax(0, 1fr))` }}
        >
          {isActive && (
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#7c9dff] to-transparent animate-pulse" />
          )}

          {panels.map((p, idx) => (
            <div key={idx} className="flex flex-col">
              <div 
                className="text-[10px] uppercase font-bold tracking-widest mb-3" 
                style={{ color: p.colorHex, fontFamily: 'var(--font-dm-mono)' }}
              >
                {p.label}
              </div>
              <ul className="space-y-2.5">
                {p.nodes.map((n, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span 
                      className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" 
                      style={{ 
                        backgroundColor: p.colorHex, 
                        animationName: isActive ? "nodePulse" : "none",
                        animationDuration: "1.5s",
                        animationIterationCount: "infinite",
                        animationDelay: `${i * 150}ms` 
                      }} 
                    />
                    <span className="text-[12px] text-[#8899cc] leading-snug" style={{ fontFamily: 'var(--font-inter)' }}>{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
