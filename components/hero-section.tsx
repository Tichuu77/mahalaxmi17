"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, MapPin, ShieldCheck, Sparkles, Compass, Phone, MessageSquare, CheckCircle2, Send } from "lucide-react"
import { normalizePhone10, isBlockedOrFakePhone10, recordSubmittedPhone } from "@/lib/form-protection"

const TOWNSHIP_SPECS = [
  { value: "78+",  unit: "Acres",  label: "Township" },
  { value: "524",  unit: "Plots",  label: "RERA Plots" },
  { value: "30+",  unit: "Luxury", label: "Amenities" },
  { value: "90%",  unit: "Loan",   label: "Financing" },
]

type SubmitStatus = "idle" | "error" | "name" | "phone"

export function HeroSection() {
  const router = useRouter()
  const [isLoaded, setIsLoaded] = useState(false)
  const [name, setName] = useState("")
  const [mobile, setMobile] = useState("")
  const [plotCategory, setPlotCategory] = useState("Executive Villa Plot (1,130 - 1,500 Sq.Ft)")
  const [honeypot, setHoneypot] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle")

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsLoaded(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }, [])

  const scrollToContact  = useCallback(() => scrollTo("contact"),  [scrollTo])
  const scrollToProjects = useCallback(() => scrollTo("projects"), [scrollTo])

  const handleMobileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 10)
    setMobile(raw)
    if (submitStatus !== "idle") setSubmitStatus("idle")
  }, [submitStatus])

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (honeypot.trim() !== "") return

    const trimmedName = name.trim()
    if (!trimmedName) {
      setSubmitStatus("name")
      return
    }

    const phone10 = normalizePhone10(mobile)
    if (isBlockedOrFakePhone10(phone10)) {
      setSubmitStatus("phone")
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")
    try {
      const formData = new FormData()
      formData.append("access_key", "3582cb02-f89e-44e7-9e8a-8e4cd2ac7619")
      formData.append("name", trimmedName)
      formData.append("subject", `New Inquiry: Mahalaxmi Nagar 51 (${plotCategory}) - Hero Form`)
      formData.append(
        "message",
        `Name: ${trimmedName}\nMobile: ${phone10}\nPlot Category: ${plotCategory}\nSource: Hero Section Form\nAssigned Desk: Liladhar Dhoke (+91 8600711157)`
      )

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()

      if (data.success) {
        recordSubmittedPhone(phone10)
        if (typeof window !== "undefined") {
          localStorage.setItem("formSubmitted", "true")
          localStorage.setItem("formSubmittedAt", Date.now().toString())
          sessionStorage.setItem("hideContactPopupOnce", "true")
        }
        router.push("/thank-you")
      } else {
        setSubmitStatus("error")
        setIsSubmitting(false)
      }
    } catch {
      setSubmitStatus("error")
      setIsSubmitting(false)
    }
  }, [honeypot, mobile, name, plotCategory, router])

  return (
    <section className="relative min-h-[88vh] sm:min-h-[92vh] flex items-center pt-28 sm:pt-36 pb-16 sm:pb-20 overflow-hidden bg-[#0c1a15]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/m51-entrance-gate.jpeg"
          alt="Mahalaxmi Nagar 51 Anaya Township Entrance"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 opacity-50"
          fetchPriority="high"
          decoding="sync"
          width={1440}
          height={900}
        />
      </div>

      {/* Modern Directional Lighting Overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(110deg, rgba(12,26,21,0.96) 0%, rgba(12,26,21,0.88) 50%, rgba(12,26,21,0.65) 85%, rgba(12,26,21,0.45) 100%)",
        }}
      />

      {/* Main Content Grid */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-12">

          {/* LEFT: Project Headline & Story */}
          <div className="flex flex-col justify-center">

            {/* Badges */}
            <div className={`transition-all duration-500 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase text-white shadow-xs"
                  style={{
                    background: "linear-gradient(135deg, #C9862b, #a86a1a)",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  <Sparkles size={12} className="text-white" />
                  FLAGSHIP TOWNSHIP
                </span>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold text-white/90 bg-white/10 border border-white/15 backdrop-blur-xs">
                  <ShieldCheck size={13} className="text-[#C9862b]" />
                  MahaRERA: PP1190002602003 · NMRDA
                </span>
              </div>
            </div>

            {/* Headline */}
            <div
              className={`transition-all duration-600 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: "60ms" }}
            >
              <h1
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "clamp(2rem, 4vw, 3.8rem)",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: "#ffffff",
                }}
                className="mb-3 text-balance"
              >
                Mahalaxmi Nagar 51
                <br />
                <span style={{ color: "#C9862b" }}>Anaya Township</span>
              </h1>

              <p className="text-sm sm:text-base text-stone-200/90 leading-relaxed max-w-xl mb-5 font-normal">
                Nagpur&apos;s premier 78-acre low-density gated plotted enclave at <strong className="text-white font-semibold">Mouza Sumthana</strong>, directly touching the <strong className="text-[#C9862b] font-semibold">Samruddhi Mahamarg Corridor</strong>, just 7 mins from MIHAN SEZ &amp; AIIMS.
              </p>
            </div>

            {/* Quick Location & Pricing Chips */}
            <div
              className={`flex flex-wrap items-center gap-2.5 mb-6 transition-all duration-600 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: "120ms" }}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-stone-200 text-xs font-medium">
                <MapPin size={13} className="text-[#C9862b]" />
                Mouza Sumthana, Nagpur
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#C9862b]/20 border border-[#C9862b]/40 text-[#f5caa0] text-xs font-bold">
                <span>Plots from ₹35.40 Lakh*</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-emerald-300 text-xs font-medium">
                <CheckCircle2 size={13} className="text-emerald-400" />
                1,130 to 5,000 Sq.Ft RL Plots
              </div>
            </div>

            {/* Action Buttons */}
            <div
              className={`flex flex-wrap items-center gap-3 mb-8 transition-all duration-600 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: "180ms" }}
            >
              <button
                onClick={scrollToContact}
                className="px-6 py-3.5 rounded-xl text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center gap-2 cursor-pointer active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #C9862b 0%, #a86a1a 100%)",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <span>Book Site Visit</span>
                <ArrowRight size={15} />
              </button>

              <button
                onClick={scrollToProjects}
                className="px-5 py-3.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Compass size={15} className="text-[#C9862b]" />
                <span>Explore Masterplan</span>
              </button>

              <a
                href="tel:+918600711157"
                className="sm:hidden px-4 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white font-semibold text-xs flex items-center gap-1.5"
              >
                <Phone size={14} className="text-[#C9862b]" />
                +91 8600711157
              </a>
            </div>

            {/* 4 Counter Badges */}
            <div
              className={`grid grid-cols-4 gap-2 sm:gap-4 max-w-xl transition-all duration-600 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: "240ms" }}
            >
              {TOWNSHIP_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl p-2.5 sm:p-3 text-center bg-white/5 border border-white/10 backdrop-blur-xs"
                >
                  <div
                    className="text-lg sm:text-2xl font-extrabold text-[#C9862b] leading-none"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    {spec.value}
                  </div>
                  <div className="text-[10px] text-stone-300 font-semibold uppercase tracking-wider mt-1">
                    {spec.unit}
                  </div>
                  <div className="text-[10px] text-stone-400 font-medium mt-0.5 truncate">{spec.label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT: Starting Inquiry Form */}
          <div className="flex flex-col items-center lg:items-end justify-center">
            <div className="w-full max-w-[420px] rounded-2xl overflow-hidden bg-white shadow-2xl border border-stone-200">
              {/* Header */}
              <div className="p-4 sm:p-5 bg-[#1e3831] text-white border-b border-[#C9862b]/30">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C9862b]/20 text-[#f5caa0] text-[10px] font-bold uppercase tracking-wider border border-[#C9862b]/30">
                    <Sparkles size={10} className="text-[#C9862b]" />
                    INSTANT BROCHURE &amp; PRICE LIST
                  </span>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                    NMRDA · RERA
                  </span>
                </div>
                <h2
                  className="text-lg sm:text-xl font-extrabold text-white leading-snug"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Book Free Site Visit &amp; <span style={{ color: "#C9862b" }}>Plot Inquiry</span>
                </h2>
                <p className="text-[11px] text-stone-300 mt-0.5">
                  Get masterplan layout, availability &amp; bank loan details.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3 text-stone-900">
                <input
                  type="text"
                  name="b_phone"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-600 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Ramesh Sharma"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (submitStatus !== "idle") setSubmitStatus("idle")
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all bg-stone-50/60"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-600 mb-1">
                    10-Digit Mobile Number *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-500">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="mobile"
                      required
                      maxLength={10}
                      placeholder="98765 43210"
                      value={mobile}
                      onChange={handleMobileChange}
                      className="w-full pl-11 pr-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all bg-stone-50/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-600 mb-1">
                    Interested Plot Category
                  </label>
                  <select
                    name="plotCategory"
                    value={plotCategory}
                    onChange={(e) => {
                      setPlotCategory(e.target.value)
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all bg-stone-50/60"
                  >
                    <option value="Executive Villa Plot (1,130 - 1,500 Sq.Ft)">
                      Executive Villa Plot (1,130 – 1,500 Sq.Ft)
                    </option>
                    <option value="Premium Boulevard Plot (1,800 - 2,500 Sq.Ft)">
                      Premium Boulevard Plot (1,800 – 2,500 Sq.Ft)
                    </option>
                    <option value="Clubhouse Enclave Plot (1,500 - 2,200 Sq.Ft)">
                      Clubhouse Enclave Plot (1,500 – 2,200 Sq.Ft)
                    </option>
                    <option value="Royal Estate Corner Plot (3,000 - 5,000 Sq.Ft)">
                      Royal Estate Corner Plot (3,000 – 5,000 Sq.Ft)
                    </option>
                  </select>
                </div>

                {submitStatus === "name" && (
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs">
                    Please enter your full name.
                  </div>
                )}
                {submitStatus === "phone" && (
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs">
                    Please enter a valid 10-digit Indian mobile number.
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs">
                    Submission failed. Please call our sales desk directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  style={{
                    background: "linear-gradient(135deg, #C9862b 0%, #a86a1a 100%)",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  {isSubmitting ? (
                    <span>Submitting Inquiry...</span>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Get Price List &amp; Brochure</span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href="tel:+918600711157"
                    className="py-2 text-center rounded-xl border border-stone-300 hover:border-[#C9862b] text-stone-800 font-bold text-xs transition-colors flex items-center justify-center gap-1"
                  >
                    <Phone size={12} className="text-[#C9862b]" />
                    Call Direct
                  </a>
                  <a
                    href="https://wa.me/918600711157?text=Hi%2C%20I%20am%20interested%20in%20Mahalaxmi%20Nagar%2051%20Anaya%20plots."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 text-center rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 font-bold text-xs hover:bg-emerald-100 transition-colors flex items-center justify-center gap-1"
                  >
                    <MessageSquare size={12} className="text-emerald-600" />
                    WhatsApp
                  </a>
                </div>
              </form>

              <div className="py-2 px-3 bg-stone-100 text-center text-[10px] text-stone-600 font-medium">
                Representative: Liladhar Dhoke · MAHA RERA: A50500037527
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
