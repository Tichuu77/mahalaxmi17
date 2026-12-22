"use client"

import { Check, ShieldCheck, TrendingUp, Sparkles, Phone, Award, Compass, Lightbulb, Landmark } from "lucide-react"

const reasons = [
  {
    icon: Landmark,
    title: "Samruddhi Expressway Junction",
    description: "Located at Mouza Sumthana directly on the Samruddhi Mahamarg Corridor — Nagpur's highest appreciation belt.",
    stat: "7 Mins",
    statLabel: "To MIHAN",
  },
  {
    icon: Award,
    title: "100% NMRDA & MahaRERA Sanctioned",
    description: "Approved under MahaRERA PP1190002602003 with sanctioned RL layout. Absolute safety and clear title guarantee.",
    stat: "100%",
    statLabel: "Clear Title",
  },
  {
    icon: TrendingUp,
    title: "Up to 90% Bank Finance Approved",
    description: "Pre-approved by leading nationalized and private banks (SBI, HDFC, ICICI, BoB) for quick loan processing.",
    stat: "90%",
    statLabel: "Finance",
  },
  {
    icon: Compass,
    title: "Clear RL Title & Instant Registry",
    description: "Free of encumbrances with verified RL release. Buyers receive transparent paperwork, registry support & demarcation.",
    stat: "524",
    statLabel: "Sanctioned Plots",
  },
  {
    icon: Lightbulb,
    title: "Plots Starting from ₹35.4 Lakh*",
    description: "Plot sizes from 1,130 to 5,000 sq.ft at competitive per-square-foot rates. Booking token starts from ₹51,000.",
    stat: "₹35.4L*",
    statLabel: "Starting Price",
  },
  {
    icon: ShieldCheck,
    title: "Direct Developer Booking Desk",
    description: "Direct booking with Mahalaxmi Infra — zero brokerage, transparent pricing, and complete end-to-end assistance.",
    stat: "13+",
    statLabel: "Years Trust",
  },
]

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-14 sm:py-20 bg-stone-50 border-b border-stone-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9862b]/15 text-[#a86a1a] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={12} className="text-[#C9862b]" />
            INVESTMENT HIGHLIGHTS
          </div>
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#1e3831] leading-tight mb-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Why Invest in <span style={{ color: "#C9862b" }}>Mahalaxmi Nagar 51</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Backed by Mahalaxmi Infra&apos;s legacy of 70+ successful projects and 17,000+ satisfied families.
          </p>
        </div>

        {/* 6 Feature Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r) => {
            const Icon = r.icon
            return (
              <div
                key={r.title}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#30534A]/8 flex items-center justify-center">
                      <Icon size={22} className="text-[#C9862b]" />
                    </div>
                    <div className="text-right">
                      <span className="text-base sm:text-lg font-black text-[#1e3831] block" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        {r.stat}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-stone-400">
                        {r.statLabel}
                      </span>
                    </div>
                  </div>
                  <h3
                    className="text-base font-bold text-[#1e3831] mb-2 leading-snug"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {r.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {r.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
