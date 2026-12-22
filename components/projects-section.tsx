"use client"

import { useState } from "react"
import { Phone, ShieldCheck, CheckCircle2, Sparkles, Maximize2, ChevronDown, Building2 } from "lucide-react"

type PlotCategory = {
  id: string
  title: string
  sizeRange: string
  facing: string
  priceStarting: string
  image: string
  tag: string
  highlights: string[]
}

const PLOT_COLLECTIONS: PlotCategory[] = [
  {
    id: "executive",
    title: "Executive Villa Plots",
    sizeRange: "1,130 – 1,500 Sq.Ft",
    facing: "East / West Facing Available",
    priceStarting: "Starting ₹35.4 Lakh*",
    image: "/m51-entrance-gate.jpeg",
    tag: "Most Popular",
    highlights: ["9m & 12m Concrete Roads", "Ideal for 3-4 BHK Villas", "Up to 90% Bank Loan"],
  },
  {
    id: "boulevard",
    title: "Premium Boulevard Plots",
    sizeRange: "1,800 – 2,500 Sq.Ft",
    facing: "Central Garden & Park Facing",
    priceStarting: "Pricing on Request",
    image: "/m51-clock-tower.jpeg",
    tag: "Garden Facing",
    highlights: ["12m & 18m Tree Boulevards", "Direct Park Frontage", "Spacious Private Lawns"],
  },
  {
    id: "clubhouse",
    title: "Clubhouse Enclave Plots",
    sizeRange: "1,500 – 2,200 Sq.Ft",
    facing: "Clubhouse & Turf Facing",
    priceStarting: "Lifestyle Premium",
    image: "/m51-football-ground.jpeg",
    tag: "Amenities Enclave",
    highlights: ["30-Sec Walk to Pool", "Steps from Sports Turfs", "Children’s Creche Nearby"],
  },
  {
    id: "estate",
    title: "Royal Estate Corner Plots",
    sizeRange: "3,000 – 5,000 Sq.Ft",
    facing: "Double-Side Open Corner",
    priceStarting: "Flagship Luxury",
    image: "/m51-reception.jpeg",
    tag: "Exclusive Release",
    highlights: ["Dual Road Frontages", "Maximum Privacy", "Perfect for Private Mansions"],
  },
]

const otherProjectsList = [
  { title: "Mahalaxmi Nagar-50", location: "MOUZA - SUMTHANA", status: "Ongoing", img: "/project_M-50.webp" },
  { title: "Mahalaxmi Nagar-45", location: "MOUZA - SUMTHANA", status: "Ongoing", img: "/project_M-45.jpg" },
  { title: "Mahalaxmi Nagar-49", location: "MOUZA - SONDAPAR", status: "Ongoing", img: "/project_M-49.jpeg" },
  { title: "Mahalaxmi Nagar-40", location: "MOUZA - KOTEWADA", status: "Ongoing", img: "/M-40-PROJECT.webp" },
  { title: "Mahalaxmi Nagar-38", location: "MOUZA - MHASALA", status: "Ongoing", img: "/project_M-38.webp" },
  { title: "Mahalaxmi Nagar-31", location: "MOUZA - PIPLA", status: "Ongoing", img: "/project_M-31.webp" },
  { title: "Mahalaxmi Nagar-30", location: "MOUZA - PIPLA", status: "Ongoing", img: "/project_M-30.webp" },
  { title: "Mahalaxmi Nagar-47", location: "KORADI ROAD", status: "Ongoing", img: "/project_M-47.jpg" },
]

export function ProjectsSection() {
  const [modalImage, setModalImage] = useState<string | null>(null)
  const [showOther, setShowOther] = useState(true)

  const handleInquiry = (title: string, sizeRange: string) => {
    const text = `Hi, I am interested in ${title} (${sizeRange}) at Mahalaxmi Nagar 51 Anaya. Please share layout details and price breakdown.`
    window.open(`https://wa.me/918600711157?text=${encodeURIComponent(text)}`, "_blank")
  }

  return (
    <section id="projects" className="py-14 sm:py-20 bg-white border-b border-stone-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9862b]/15 text-[#a86a1a] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={12} className="text-[#C9862b]" />
            MAHARERA PP1190002602003 · NMRDA
          </div>
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#1e3831] leading-tight mb-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Plot Collections &amp; <span style={{ color: "#C9862b" }}>Master Plan</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Choose from 1,130 sq.ft to 5,000 sq.ft RERA sanctioned residential plots at Mouza Sumthana.
          </p>
        </div>

        {/* Masterplan Preview Banner */}
        <div className="mb-10 rounded-2xl overflow-hidden bg-stone-900 border border-stone-200 relative group">
          <div className="relative h-44 sm:h-64 overflow-hidden">
            <img
              src="/m51-club-aerial.jpeg"
              alt="Mahalaxmi Nagar 51 Masterplan"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-[#C9862b] bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs">
                  78-Acre Integrated Township
                </span>
                <button
                  onClick={() => setModalImage("/m51-club-aerial.jpeg")}
                  className="bg-white/20 hover:bg-[#C9862b] text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 backdrop-blur-xs transition-colors cursor-pointer"
                >
                  <Maximize2 size={13} />
                  <span>Enlarge View</span>
                </button>
              </div>
              <div className="max-w-xl">
                <h3 className="text-lg sm:text-2xl font-extrabold mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Sanctioned Master Layout &amp; Boulevards
                </h3>
                <p className="text-xs sm:text-sm text-stone-200 line-clamp-2">
                  Engineered with 9m, 12m, and 18m internal concrete roads, underground utilities, manicured road medians, and dedicated civic open spaces.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Plot Collection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {PLOT_COLLECTIONS.map((plot) => (
            <div
              key={plot.id}
              className="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative h-44 overflow-hidden bg-stone-900">
                  <img
                    src={plot.image}
                    alt={plot.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#1e3831] text-[#C9862b] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {plot.tag}
                  </div>
                </div>

                {/* Body */}
                <div className="p-4">
                  <h3
                    className="text-base font-bold text-[#1e3831] mb-1 leading-snug"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {plot.title}
                  </h3>
                  <div className="text-xs font-semibold text-stone-500 mb-2">
                    Size: <span className="text-stone-800">{plot.sizeRange}</span>
                  </div>
                  <div className="text-[11px] text-stone-500 mb-3 pb-3 border-b border-stone-100">
                    {plot.facing}
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-1.5 mb-4">
                    {plot.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-xs text-stone-600">
                        <CheckCircle2 size={13} className="text-[#C9862b] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer / CTA */}
              <div className="p-4 pt-0">
                <div className="p-2.5 rounded-xl bg-stone-50 mb-3 text-center border border-stone-100">
                  <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Pricing Guide</span>
                  <span className="text-sm font-extrabold text-[#C9862b]">{plot.priceStarting}</span>
                </div>
                <button
                  onClick={() => handleInquiry(plot.title, plot.sizeRange)}
                  className="w-full py-2.5 rounded-xl bg-[#1e3831] hover:bg-[#284a42] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Phone size={13} className="text-[#C9862b]" />
                  Inquire This Plot
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects Section (Ongoing Only) */}
        <div id="other-projects" className="pt-6 border-t border-stone-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold uppercase tracking-wider mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Active Developments
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1e3831]" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Other Ongoing Projects by <span style={{ color: "#C9862b" }}>Mahalaxmi Infra</span>
              </h3>
              <p className="text-xs text-stone-600">
                Explore our ongoing RERA sanctioned residential plotted layouts across Nagpur.
              </p>
            </div>
            <button
              onClick={() => setShowOther(prev => !prev)}
              className="self-start sm:self-auto text-xs font-bold text-[#1e3831] hover:text-[#C9862b] flex items-center gap-1 py-1.5 px-3 rounded-lg border border-stone-200 bg-stone-50 transition-colors cursor-pointer"
            >
              <span>{showOther ? "Collapse Projects" : "View All Ongoing Projects (8)"}</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${showOther ? "rotate-180" : ""}`} />
            </button>
          </div>

          {showOther && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {otherProjectsList.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl overflow-hidden border border-stone-200 bg-white hover:shadow-lg transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="relative h-32 sm:h-36 overflow-hidden bg-stone-900">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                      Ongoing
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs sm:text-sm font-bold text-[#1e3831] truncate mb-0.5">
                      {p.title}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-stone-500 font-medium truncate mb-2">
                      {p.location}
                    </p>
                    <a
                      href={`https://wa.me/918600711157?text=${encodeURIComponent(`Hi, I'm interested in "${p.title}" at ${p.location}. Could you share more details?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-1.5 rounded-lg border border-stone-200 hover:border-[#C9862b] hover:bg-[#C9862b]/5 text-[#1e3831] text-[10px] sm:text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <Phone size={10} className="text-[#C9862b]" />
                      <span>Inquire Now</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Fullscreen Masterplan Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setModalImage(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setModalImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-[#C9862b] text-sm font-semibold flex items-center gap-1 cursor-pointer"
            >
              Close [ESC]
            </button>
            <img
              src={modalImage}
              alt="Mahalaxmi Nagar 51 Enlarge Layout"
              className="w-full max-h-[82vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  )
}

