"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { X, Sparkles, Phone, User, Home, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react"
import { normalizePhone10, isBlockedOrFakePhone10, recordSubmittedPhone } from "@/lib/form-protection"

export function ContactPopup() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState("")
  const [mobile, setMobile] = useState("")
  const [plotCategory, setPlotCategory] = useState("Executive Villa Plot (1,130 – 1,500 Sq.Ft)")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  useEffect(() => {
    // Show on first-time open unless already dismissed or submitted in this session
    if (typeof window !== "undefined") {
      const hideOnce = sessionStorage.getItem("hideContactPopupOnce")
      const submitted = localStorage.getItem("formSubmitted")

      if (!hideOnce && !submitted) {
        // Smooth 600ms entrance on page load
        const timer = setTimeout(() => {
          setIsOpen(true)
        }, 600)
        return () => clearTimeout(timer)
      }
    }
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    if (typeof window !== "undefined") {
      sessionStorage.setItem("hideContactPopupOnce", "true")
    }
  }

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 10)
    setMobile(raw)
    if (errorMsg) setErrorMsg("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")

    const trimmedName = name.trim()
    const phone10 = normalizePhone10(mobile.trim())

    if (!trimmedName) {
      setErrorMsg("Please enter your full name.")
      return
    }

    if (isBlockedOrFakePhone10(phone10)) {
      setErrorMsg("Please enter a valid 10-digit mobile number.")
      return
    }

    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append("access_key", "3582cb02-f89e-44e7-9e8a-8e4cd2ac7619")
      formData.append("name", trimmedName)
      formData.append("subject", `New Inquiry: Mahalaxmi Nagar 51 (${plotCategory}) - Quick Popup`)
      formData.append(
        "message",
        `Name: ${trimmedName}\nMobile: ${phone10}\nPlot Category: ${plotCategory}\nSource: Auto Interactive Popup\nAssigned Desk: Liladhar Dhoke (+91 8600711157)`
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
        setIsOpen(false)
        router.push("/thank-you")
      } else {
        setErrorMsg("Submission failed. Please try calling directly.")
      }
    } catch {
      setErrorMsg("Network error. Please try again or call our desk.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-300">
      <div className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-100">

        {/* Top Graphic Header */}
        <div className="relative bg-[#1e3831] text-white p-6 pb-7">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X size={16} />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#C9862b]/20 text-[#f5caa0] text-[10px] font-bold uppercase tracking-wider mb-2 border border-[#C9862b]/30">
            <Sparkles size={11} className="text-[#C9862b]" />
            LIMITED TOWNSHIP RELEASE
          </div>

          <h3 className="text-xl font-extrabold text-white leading-tight mb-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Get Instant Pricing &amp; <span style={{ color: "#C9862b" }}>Layout PDF</span>
          </h3>

          <p className="text-xs text-stone-200/90 leading-relaxed">
            Mahalaxmi Nagar 51 (Anaya) · 78-Acre Township at Mouza Sumthana on Samruddhi Corridor.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-1">
              Your Full Name *
            </label>
            <div className="relative">
              <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                required
                placeholder="e.g. Anand Deshmukh"
                value={name}
                onChange={(e) => { setName(e.target.value); if (errorMsg) setErrorMsg("") }}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all text-stone-900 bg-stone-50/50"
              />
            </div>
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-1">
              10-Digit Mobile Number *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-500">
                +91
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                placeholder="98765 43210"
                value={mobile}
                onChange={handleMobileChange}
                className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all text-stone-900 bg-stone-50/50"
              />
            </div>
          </div>

          {/* Plot Category */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600 mb-1">
              Plot Size Requirement
            </label>
            <div className="relative">
              <Home size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <select
                value={plotCategory}
                onChange={(e) => setPlotCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all text-stone-900 bg-stone-50/50"
              >
                <option value="Executive Villa Plot (1,130 – 1,500 Sq.Ft)">
                  Executive Villa (1,130 – 1,500 Sq.Ft)
                </option>
                <option value="Premium Boulevard Plot (1,800 – 2,500 Sq.Ft)">
                  Premium Boulevard (1,800 – 2,500 Sq.Ft)
                </option>
                <option value="Clubhouse Enclave Plot (1,500 – 2,200 Sq.Ft)">
                  Clubhouse Enclave (1,500 – 2,200 Sq.Ft)
                </option>
                <option value="Royal Estate Corner Plot (3,000 – 5,000 Sq.Ft)">
                  Royal Estate (3,000 – 5,000 Sq.Ft)
                </option>
              </select>
            </div>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-red-50 text-red-600 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, #C9862b 0%, #a86a1a 100%)",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            {isSubmitting ? (
              <span>Sending Details...</span>
            ) : (
              <>
                <span>Get Instant Price Sheet</span>
                <ArrowRight size={14} />
              </>
            )}
          </button>

          {/* Trust strip */}
          <div className="flex items-center justify-center gap-3 pt-1 text-[10px] text-stone-500 font-medium">
            <span className="flex items-center gap-1">
              <CheckCircle2 size={11} className="text-[#C9862b]" />
              Zero Brokerage
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <ShieldCheck size={11} className="text-[#C9862b]" />
              RERA Sanctioned
            </span>
          </div>
        </form>

      </div>
    </div>
  )
}
