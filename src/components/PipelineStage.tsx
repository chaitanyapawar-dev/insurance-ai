"use client";

import React, { useEffect, useRef, useState } from "react";
import Tag from "./Tag";

export interface PipelineStageProps {
  stage: "L1" | "L2" | "L3" | "L4" | "L5";
  color: string;
  title: string;
  subtitle: string;
  nodes: string[];
  tagText: string;
  tagVariant: "teal" | "red" | "blue" | "green" | "amber";
  index?: number;
  subPanels?: { label: string; nodes: string[] }[];
  showArrow?: boolean;
}

export default function PipelineStage({
  stage,
  color,
  title,
  subtitle,
  nodes,
  tagText,
  tagVariant,
  index = 0,
  subPanels,
  showArrow = true,
}: PipelineStageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col items-center w-full">
      <div
        ref={cardRef}
        className={`w-full bg-[#1c2138] border border-[#2a3154] rounded-2xl p-7 border-l-4 mb-4 transition-all duration-500 cursor-pointer hover:border-[#3a4470] hover:bg-[#222844] hover:-translate-y-1`}
        style={{
          borderLeftColor: color,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(1rem)",
          transitionDelay: `${index * 100}ms`
        }}
      >
        <div className="flex items-start gap-5 w-full">
          <div
            className="text-[24px] font-bold shrink-0"
            style={{ fontFamily: 'var(--font-dm-mono)', color: color }}
          >
            {stage}
          </div>
          <div className="flex-1">
            <h3 className="text-[18px] font-semibold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>
              {title}
            </h3>
            <p className="text-[11px] text-[#6b7aaa] mt-1 line-relaxed" style={{ fontFamily: 'var(--font-dm-mono)' }}>
              {subtitle}
            </p>
          </div>
          <div className="shrink-0 ml-auto hidden sm:block">
            <Tag variant={tagVariant}>{tagText}</Tag>
          </div>
        </div>
        
        <div className="sm:hidden mt-3 mb-1">
           <Tag variant={tagVariant}>{tagText}</Tag>
        </div>

        {subPanels ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {subPanels.map((panel, idx) => (
              <div key={idx} className="bg-[#171b2e] border border-[#2a3154] rounded-xl p-4">
                <div className="text-[10px] text-[#00d4b4] uppercase tracking-wider mb-3" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                  {panel.label}
                </div>
                <div className="flex flex-col gap-2">
                  {panel.nodes.map((node, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor: color,
                          animationName: "nodePulse",
                          animationDuration: "2s",
                          animationIterationCount: "infinite",
                          animationDelay: `${i * 150}ms`,
                        }}
                      />
                      <span className="text-[13px] text-[#8899cc]" style={{ fontFamily: 'var(--font-inter)' }}>{node}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2 mt-5">
            {nodes.map((node, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: color,
                    animationName: "nodePulse",
                    animationDuration: "2s",
                    animationIterationCount: "infinite",
                    animationDelay: `${i * 150}ms`,
                  }}
                />
                <span className="text-[13px] text-[#8899cc]" style={{ fontFamily: 'var(--font-inter)' }}>{node}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {showArrow && (
        <div 
          className="flex justify-center items-center h-8"
          style={{ opacity: isVisible ? 1 : 0, transition: `opacity 500ms ease ${index * 100}ms` }}
        >
          <span className="text-[#3a4470] text-[20px]" style={{ fontFamily: 'var(--font-dm-mono)' }}>↓</span>
        </div>
      )}
    </div>
  );
}
