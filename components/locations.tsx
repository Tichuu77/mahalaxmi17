"use client"

import { MapPin, Phone, Route, Navigation2 } from "lucide-react"

const m51Connectivity = [
  { landmark: "Samruddhi Mahamarg", distance: "Direct / 2 min" },
  { landmark: "D-Mart, Sumthana", distance: "2.5 KM" },
  { landmark: "Nagpur Metro Phase 3 corridor", distance: "4 KM" },
  { landmark: "MIHAN SEZ", distance: "4.8 KM" },
  { landmark: "TCS, MIHAN", distance: "Approx. 4.8–5 KM" },
  { landmark: "Infosys, MIHAN", distance: "Approx. 4.8–5 KM" },
  { landmark: "AIIMS Nagpur", distance: "5.5 KM" },
  { landmark: "National Cancer Institute (NCI)", distance: "5.5 KM" },
  { landmark: "VCA Jamtha Stadium", distance: "Approx. 3 KM" },
  { landmark: "Nagpur International Airport", distance: "12 KM" },
]

const m50Connectivity = [
  { landmark: "Samruddhi Circle", distance: "Touch" },
  { landmark: "Samruddhi Mahamarg", distance: "Highway Touch" },
  { landmark: "D-Mart", distance: "4 min" },
  { landmark: "IBFC – International Business Finance Centre", distance: "2 min" },
  { landmark: "MIHAN SEZ", distance: "5 min" },
  { landmark: "AIIMS Nagpur", distance: "7 min" },
  { landmark: "Nagpur International Airport", distance: "10 min" },
  { landmark: "Khapri Metro Station", distance: "5.36 KM" },
  { landmark: "Hingna MIDC", distance: "Approx. 10–12 KM*" },
  { landmark: "Nagpur City Centre", distance: "Approx. 22–25 KM*" },
]

export function LocationsSection() {
  return (
    <section id="location" className="py-14 sm:py-20 bg-stone-50 border-b border-stone-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#30534A]/8 text-[#1e3831] text-xs font-bold uppercase tracking-wider mb-2">
            <MapPin size={12} className="text-[#C9862b]" />
            PRIME CORRIDOR CONNECTIVITY
          </div>
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#1e3831] leading-tight mb-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Nearby Plots &amp; <span style={{ color: "#C9862b" }}>Location Connectivity</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Explore exact distances and travel times to Samruddhi Mahamarg, MIHAN SEZ, AIIMS, Metro &amp; Nagpur Airport for M-51 &amp; M-50.
          </p>
        </div>

        {/* Dual Project Nearby Location Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">

          {/* M-51 Connectivity Card */}
          <div className="rounded-2xl bg-white border border-stone-200 shadow-xs overflow-hidden flex flex-col">
            <div className="p-4 sm:p-5 bg-[#1e3831] text-white flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9862b] block">
                  FLAGSHIP TOWNSHIP · MOUZA SUMTHANA
                </span>
                <h3 className="text-base sm:text-lg font-extrabold leading-snug" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Nearby Location — Mahalaxmi Nagar 51 (M-51)
                </h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Route size={18} className="text-[#C9862b]" />
              </div>
            </div>

            <div className="divide-y divide-stone-100">
              <div className="px-4 sm:px-5 py-2.5 bg-stone-50 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-500">
                <span>Nearby Location</span>
                <span>Distance</span>
              </div>
              {m51Connectivity.map((item) => (
                <div
                  key={item.landmark}
                  className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 hover:bg-stone-50/80 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Navigation2 size={13} className="text-[#C9862b] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-stone-800 truncate">
                      {item.landmark}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#30534A]/8 text-[#1e3831] text-xs font-bold shrink-0">
                    {item.distance}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* M-50 Connectivity Card */}
          <div className="rounded-2xl bg-white border border-stone-200 shadow-xs overflow-hidden flex flex-col">
            <div className="p-4 sm:p-5 bg-[#1e3831] text-white flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9862b] block">
                  HIGHWAY TOUCH · SAMRUDDHI CIRCLE
                </span>
                <h3 className="text-base sm:text-lg font-extrabold leading-snug" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Nearby Location — Mahalaxmi Nagar 50 (M-50)
                </h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Route size={18} className="text-[#C9862b]" />
              </div>
            </div>

            <div className="divide-y divide-stone-100">
              <div className="px-4 sm:px-5 py-2.5 bg-stone-50 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-500">
                <span>Nearby Location</span>
                <span>Distance / Time</span>
              </div>
              {m50Connectivity.map((item) => (
                <div
                  key={item.landmark}
                  className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 hover:bg-stone-50/80 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Navigation2 size={13} className="text-[#C9862b] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-stone-800 truncate">
                      {item.landmark}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#C9862b]/15 text-[#a86a1a] text-xs font-bold shrink-0">
                    {item.distance}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Map / Visit Directions Card */}
        <div className="rounded-2xl p-6 sm:p-8 bg-[#1e3831] text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-[#C9862b] block mb-1">
              FREE SITE VISIT AVAILABLE
            </span>
            <h3 className="text-lg sm:text-2xl font-bold mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Experience the Ground Reality at Mouza Sumthana
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
              We arrange daily scheduled visits with free cab pickup &amp; drop from anywhere in Nagpur. Walk the wide internal concrete roads and review live plot boundary markers.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+918600711157"
              className="px-5 py-3 rounded-xl bg-[#C9862b] hover:bg-[#b57522] text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-2 shadow-lg"
            >
              <Phone size={14} />
              <span>Call (+91 8600711157)</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
