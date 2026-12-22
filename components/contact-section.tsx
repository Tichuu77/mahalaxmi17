"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Phone, Send, ShieldCheck, MessageSquare } from "lucide-react"
import { normalizePhone10, isBlockedOrFakePhone10, recordSubmittedPhone } from "@/lib/form-protection"

type FormState = { name: string; mobile: string; plotCategory: string; visitDate: string }
const EMPTY_FORM: FormState = { name: "", mobile: "", plotCategory: "Executive Villa Plot (1,130 - 1,500 Sq.Ft)", visitDate: "" }
type SubmitStatus = "idle" | "error" | "name" | "phone"

export default function ContactSection() {
  const router = useRouter()
  const [formState, setFormState] = useState<FormState>(EMPTY_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle")
  const [honeypot, setHoneypot] = useState("")

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormState(prev => ({ ...prev, [name]: value }))
    setSubmitStatus("idle")
  }, [])

  const handleMobileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 10)
    setFormState(prev => ({ ...prev, mobile: raw }))
    setSubmitStatus("idle")
  }, [])

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (honeypot.trim() !== "") return

    const { name, mobile, plotCategory, visitDate } = formState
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
      formData.append("subject", `New Inquiry: Mahalaxmi Nagar 51 (${plotCategory})`)
      formData.append(
        "message",
        `Name: ${trimmedName}\nMobile: ${phone10}\nPlot Category: ${plotCategory}\nPreferred Visit Date: ${visitDate || "Not Specified"}\nAssigned Desk: Liladhar Dhoke (+91 8600711157)`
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
  }, [formState, honeypot, router])

  return (
    <section id="contact" className="py-14 sm:py-20 bg-white border-b border-stone-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9862b]/15 text-[#a86a1a] text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck size={12} className="text-[#C9862b]" />
            DIRECT DEVELOPER DESK
          </div>
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#1e3831] leading-tight mb-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Connect with <span style={{ color: "#C9862b" }}>Mahalaxmi Infra</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Book a complimentary site visit, request pricing sheets, or check bank loan eligibility.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-12 items-start">

          {/* Left: Contact Card */}
          <div className="rounded-2xl p-6 sm:p-8 bg-stone-50 border border-stone-200">
            <div className="flex items-center gap-3 pb-5 border-b border-stone-200">
              <img
                src="/Malaxmi-Final-Logo.-2png.png"
                alt="Mahalaxmi Infra Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <span className="text-[10px] font-bold text-[#C9862b] uppercase tracking-wider block">
                  FOUNDER &amp; REPRESENTATIVE
                </span>
                <h3 className="text-lg font-extrabold text-stone-900 leading-tight">
                  Liladhar Dhoke
                </h3>
                <p className="text-xs text-stone-500">Mahalaxmi Infra Direct Desk</p>
              </div>
            </div>

            <div className="py-5 space-y-3 text-xs">
              <div className="flex justify-between pb-2 border-b border-stone-200/60">
                <span className="text-stone-500">Project MahaRERA:</span>
                <span className="font-bold text-[#1e3831]">PP1190002602003</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-stone-200/60">
                <span className="text-stone-500">Agent MahaRERA:</span>
                <span className="font-bold text-[#1e3831]">A50500037527</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-stone-200/60">
                <span className="text-stone-500">Official Phone:</span>
                <a href="tel:+918600711157" className="font-bold text-[#C9862b] hover:underline">
                  +91 8600711157
                </a>
              </div>
              <div className="flex justify-between pb-2 border-b border-stone-200/60">
                <span className="text-stone-500">Email ID:</span>
                <a href="mailto:liladhar.mahalaxmiinfra@gmail.com" className="font-medium text-stone-800 hover:underline">
                  liladhar.mahalaxmiinfra@gmail.com
                </a>
              </div>
              <div className="pt-1 text-stone-600 leading-relaxed text-[11px] pb-2 border-b border-stone-200/60">
                <strong>Head Office:</strong> Flat 103–104, Laxmivihar Apartment, Beside Hotel Airport Centre Point, Wardha Road, Somalwada, Nagpur – 440025
              </div>
              <div className="pt-1 text-stone-600 leading-relaxed text-[11px]">
                <strong>Site Location:</strong> Mouza Sumthana, Touching Samruddhi Mahamarg Corridor, Nagpur (441106)
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href="tel:+918600711157"
                className="py-2.5 rounded-xl bg-[#1e3831] text-white text-xs font-bold hover:bg-[#284a42] transition-colors flex items-center justify-center gap-1.5"
              >
                <Phone size={13} className="text-[#C9862b]" />
                Call Desk
              </a>
              <a
                href="https://wa.me/918600711157?text=Hi%2C%20I%20am%20interested%20in%20Mahalaxmi%20Nagar%2051%20Anaya."
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center justify-center gap-1.5"
              >
                <MessageSquare size={13} className="text-emerald-600" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Lead Capture Form */}
          <div className="rounded-2xl p-6 sm:p-8 bg-white border border-stone-200 shadow-md">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#1e3831] mb-1">
              Request Project Brochure &amp; Price Breakdown
            </h3>
            <p className="text-xs text-stone-500 mb-6">
              Enter your details to receive the high-resolution master layout and payment plan.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot field for bot mitigation */}
              <input
                type="text"
                name="b_phone"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Ramesh Sharma"
                  value={formState.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all"
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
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
                    value={formState.mobile}
                    onChange={handleMobileChange}
                    className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all"
                  />
                </div>
              </div>

              {/* Plot Tier Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Interested Plot Category
                </label>
                <select
                  name="plotCategory"
                  value={formState.plotCategory}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all bg-white"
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

              {/* Visit Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                  Preferred Visit Date (Optional)
                </label>
                <input
                  type="date"
                  name="visitDate"
                  value={formState.visitDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#C9862b] focus:ring-1 focus:ring-[#C9862b] text-xs sm:text-sm outline-hidden transition-all bg-white"
                />
              </div>

              {/* Status alerts */}
              {submitStatus === "name" && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs">
                  Please enter your full name.
                </div>
              )}
              {submitStatus === "phone" && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs">
                  Please enter a valid 10-digit Indian mobile number.
                </div>
              )}
              {submitStatus === "error" && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs">
                  Submission failed. Please call our sales desk directly.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                style={{
                  background: "linear-gradient(135deg, #C9862b 0%, #a86a1a 100%)",
                }}
              >
                {isSubmitting ? (
                  <span>Submitting Inquiry...</span>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Inquiry &amp; Get Price List</span>
                  </>
                )}
              </button>

              <p className="text-[10px] text-stone-400 text-center">
                Your data is strictly confidential. Zero spam guarantee.
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  )
}
