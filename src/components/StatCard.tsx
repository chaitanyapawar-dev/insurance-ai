"use client";

import React, { useEffect, useState, useRef } from "react";

interface StatCardProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export default function StatCard({ 
  value, 
  prefix = "", 
  suffix = "", 
  decimals = 0
}: StatCardProps) {
  const [count, setCount] = useState(0);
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
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const duration = 1800; // 1800ms per requirements
    const endValue = value;

    const tick = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsedTime = timestamp - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // easeOutCubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      setCount(easeProgress * endValue);
      
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(endValue);
      }
    };

    const animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isVisible, value]);

  const formattedCount = count.toFixed(decimals);

  return (
    <div ref={cardRef}>
      <span className="text-[#f0f4ff]" style={{ fontFamily: 'var(--font-dm-mono)' }}>
        {prefix}{formattedCount}{suffix}
      </span>
    </div>
  );
}
