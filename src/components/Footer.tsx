import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0b0d14] border-t border-[#2a3154] pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_repeat(3,minmax(0,1fr))] gap-12 lg:gap-8">
          
          {/* Top Row: Col 1 - Brand */}
          <div className="flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-[34px] h-[34px] rounded-lg bg-[#4f6ef7] flex items-center justify-center font-bold text-[13px] text-white" style={{ fontFamily: 'var(--font-syne)' }}>
                SB
              </div>
              <span className="font-bold text-[14px] text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>
                SurakshaBima
              </span>
            </Link>
            <p className="text-[#8899cc] text-[13px] max-w-[220px]" style={{ fontFamily: 'var(--font-inter)' }}>
              Built for Bharat&apos;s insurance ecosystem.
            </p>
          </div>

          {/* Top Row: Col 2 - Product */}
          <div>
            <ul className="space-y-3">
              <li><Link href="/how-it-works" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Technical Pipeline</Link></li>
              <li><Link href="/pricing" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Pricing</Link></li>
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>OCR Engine</Link></li>
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Fraud Detection</Link></li>
            </ul>
          </div>

          {/* Top Row: Col 3 - Company */}
          <div>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>About Us</Link></li>
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Careers</Link></li>
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Press & Media</Link></li>
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Contact</Link></li>
            </ul>
          </div>

          {/* Top Row: Col 4 - Legal */}
          <div>
            <ul className="space-y-3">
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Privacy Policy</Link></li>
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Terms of Service</Link></li>
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>IRDAI Compliance</Link></li>
              <li><Link href="#" className="text-[13px] text-[#6b7aaa] hover:text-[#c8d0f0] transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>Data Security</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="mt-12 pt-6 border-t border-[#2a3154] flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4">
          <p className="text-[11px] text-[#4a5580] pt-2" style={{ fontFamily: 'var(--font-dm-mono)' }}>
            © 2025 SurakshaBima Technologies Pvt. Ltd.
          </p>
          
          <div className="bg-[#1c2138] border border-[#2a3154] rounded-lg p-3 text-right">
            <p className="text-[11px] text-[#7c9dff] mb-1" style={{ fontFamily: 'var(--font-dm-mono)' }}>Registered in India</p>
            <p className="text-[10px] text-[#6b7aaa]" style={{ fontFamily: 'var(--font-dm-mono)' }}>IRDAI-aligned platform</p>
            <p className="text-[10px] text-[#4a5580] mt-1" style={{ fontFamily: 'var(--font-inter)' }}>
              Compliant with FY 2024–25 settlement timeline mandates.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
