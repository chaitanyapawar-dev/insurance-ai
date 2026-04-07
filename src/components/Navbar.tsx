"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Tag from "./Tag";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-[#111420]/80 backdrop-blur-md border-[#2a3154] shadow-[0_1px_24px_rgba(0,0,0,0.4)]"
          : "bg-[#111420]/80 backdrop-blur-md border-[#2a3154]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-[34px] h-[34px] rounded-lg bg-[#4f6ef7] flex items-center justify-center font-bold text-[13px] text-white" style={{ fontFamily: 'var(--font-syne)' }}>
              SB
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-bold text-[14px] text-[#f0f4ff] overflow-hidden" style={{ fontFamily: 'var(--font-syne)' }}>
                SurakshaBima
              </span>
              <span className="text-[10px] text-[#6b7aaa] overflow-hidden leading-tight" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                Claims Intelligence Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            {[
              { name: "Home", href: "/" },
              { name: "How It Works", href: "/how-it-works" },
              { name: "Interactive Demo", href: "/try-it-out" },
              { name: "Pricing", href: "/pricing" },
              { name: "About", href: "/about" },
            ].map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[13px] transition-colors relative py-2 ${
                    isActive ? "text-[#7c9dff]" : "text-[#8899cc] hover:text-[#f0f4ff]"
                  }`}
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4f6ef7]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Elements (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <Tag variant="green" className="hidden lg:inline-flex">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22d97a]" style={{ animation: "pulse 2s infinite" }} />
              IRDAI-ALIGNED
            </Tag>
            <Link
              href="/request-demo"
              className="bg-[#4f6ef7] hover:bg-[#3a5ce0] text-white text-[13px] font-semibold py-2 px-4 rounded-lg transition-all"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Request Demo
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className="text-[#8899cc] hover:text-[#f0f4ff] p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden border-t border-[#2a3154] bg-[#111420]">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {[
              { name: "Home", href: "/" },
              { name: "How It Works", href: "/how-it-works" },
              { name: "Interactive Demo", href: "/try-it-out" },
              { name: "Pricing", href: "/pricing" },
              { name: "About", href: "/about" },
            ].map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-3 text-[14px] ${
                    isActive
                      ? "bg-[#222844] text-[#7c9dff]"
                      : "text-[#8899cc] hover:bg-[#1c2138] hover:text-[#f0f4ff]"
                  }`}
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="mt-4 px-3 flex flex-col gap-4">
              <Tag variant="green" className="w-fit self-start">
               <span className="w-1.5 h-1.5 rounded-full bg-[#22d97a]" style={{ animation: "pulse 2s infinite" }} />
               IRDAI-ALIGNED
              </Tag>
              <Link
                href="/request-demo"
                className="w-full text-center bg-[#4f6ef7] hover:bg-[#3a5ce0] text-white py-3 rounded-lg font-semibold transition-all"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
