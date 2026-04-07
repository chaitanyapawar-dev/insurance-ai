import React from "react";
import Tag from "./Tag";
import Link from "next/link";

type TagColor = "teal" | "blue" | "amber" | "green" | "red";

interface PricingFeature {
  name: string;
  included: boolean;
}

interface PricingCardProps {
  tier: string;
  price: string;
  volume: string;
  features: PricingFeature[];
  popular?: boolean;
  tagColor: TagColor;
  tagText: string;
  ctaText: string;
  ctaAction?: string;
}

export default function PricingCard({
  tier,
  price,
  volume,
  features,
  popular = false,
  tagColor,
  tagText,
  ctaText,
  ctaAction = "/request-demo",
}: PricingCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl p-8 ${
        popular
          ? "bg-[#1c2138] border-2 border-[#4f6ef7] shadow-[0_0_40px_rgba(79,110,247,0.15)]"
          : "bg-[#1c2138] border border-[#2a3154]"
      }`}
    >
      {popular && (
        <div 
          className="text-center mb-3 text-[10px] text-[#7c9dff]" 
          style={{ fontFamily: 'var(--font-dm-mono)' }}
        >
          MOST POPULAR
        </div>
      )}

      <div className="mb-6 flex flex-col items-start gap-4">
        <Tag variant={tagColor}>
          {tagText}
        </Tag>
        <div className="flex items-baseline gap-2">
          <span className="font-bold text-[48px] text-[#f0f4ff] font-mono leading-none" style={{ fontFamily: 'var(--font-dm-mono)' }}>
            {price}
          </span>
          <span className="text-[16px] text-[#6b7aaa]" style={{ fontFamily: 'var(--font-dm-mono)' }}>
             {price !== "Custom" ? "/claim" : "or custom"}
          </span>
        </div>
        <p className="text-[13px] text-[#8899cc]" style={{ fontFamily: 'var(--font-inter)' }}>
          {volume}
        </p>
      </div>

      <div className="w-full border-t border-[#2a3154] my-6"></div>

      <div className="flex-1">
        <ul className="space-y-3 mb-8">
          {features.map((feat, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span
                className={`mt-0.5 text-sm shrink-0 ${
                  feat.included ? "text-[#22d97a]" : "text-[#4a5580]"
                }`}
              >
                {feat.included ? "✓" : "✗"}
              </span>
              <span className="text-[13px] text-[#c8d0f0]" style={{ fontFamily: 'var(--font-inter)' }}>
                {feat.name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={ctaAction}
        className={`w-full py-3 rounded-xl text-[16px] font-semibold transition-all text-center block ${
          popular
            ? "bg-[#4f6ef7] text-white hover:bg-[#3a5ce0] shadow-[0_0_24px_rgba(79,110,247,0.3)] hover:scale-[1.02]"
            : "bg-transparent border border-[#3a4470] text-[#7c9dff] hover:border-[#4f6ef7] hover:text-[#4f6ef7]"
        }`}
        style={{ fontFamily: 'var(--font-syne)' }}
      >
        {ctaText}
      </Link>
    </div>
  );
}
