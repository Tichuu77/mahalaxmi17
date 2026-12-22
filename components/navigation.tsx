"use client"

import { Phone, ShieldCheck, Calendar } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">

      {/* Top micro bar */}
      <div className="bg-[#1e3831] text-white text-[11px] py-1.5 px-4 sm:px-8 flex justify-between items-center border-b border-[#C9862b]/20">
        <div className="flex items-center gap-2 truncate">
          <ShieldCheck size={13} className="text-[#C9862b] shrink-0" />
          <span className="font-medium tracking-wide truncate">
            Mahalaxmi Nagar 51 · Mouza Sumthana
          </span>
          <span className="hidden sm:inline text-white/40">|</span>
          <span className="hidden sm:inline text-[#C9862b] font-semibold whitespace-nowrap">
            MahaRERA: PP1190002602003
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[10px] text-white/70 hidden md:inline">Sales Desk: Liladhar Dhoke</span>
          <a
            href="tel:+918600711157"
            className="flex items-center gap-1 font-bold text-[#C9862b] hover:text-white transition-colors whitespace-nowrap"
          >
            <Phone size={11} />
            +91 8600711157
          </a>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">

          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <img
              src="/Malaxmi-Final-Logo.-2png.png"
              alt="Mahalaxmi Infra Logo"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              width={48}
              height={48}
            />
            <div className="flex flex-col">
              <span
                className="text-base sm:text-lg font-black tracking-tight text-[#1e3831] leading-none"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                MAHALAXMI INFRA
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold text-[#C9862b] tracking-wider uppercase mt-0.5">
                Mahalaxmi Nagar 51 · Anaya
              </span>
            </div>
          </Link>

          {/* Right Action Buttons (Menus removed as requested) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="tel:+918600711157"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 hover:border-[#C9862b] text-[#1e3831] font-bold text-xs transition-colors"
              aria-label="Call Sales Desk"
            >
              <Phone size={13} className="text-[#C9862b]" />
              <span className="hidden sm:inline">+91 8600711157</span>
              <span className="sm:hidden">Call</span>
            </a>

            <a
              href="#contact"
              className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-1.5 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #C9862b 0%, #a86a1a 100%)",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <Calendar size={13} />
              <span>Book Site Visit</span>
            </a>
          </div>

        </div>
      </div>
    </header>
  )
}
