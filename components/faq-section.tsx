"use client"

import { useState, useCallback } from "react"
import { ChevronDown, Sparkles, Phone, MessageSquare } from "lucide-react"

const faqs = [
  {
    id: 1,
    question: "Where is Mahalaxmi Nagar 51 (Anaya) located?",
    answer: "Mahalaxmi Nagar 51 Anaya is located at Mouza Sumthana, Nagpur. It directly touches the Samruddhi Mahamarg Expressway Interchange, just 7 minutes from MIHAN SEZ (Infosys, TCS, Tech Mahindra), 8 minutes from AIIMS & NCI Nagpur, and 5 minutes from D-Mart.",
  },
  {
    id: 2,
    question: "What is the RERA and NMRDA approval status?",
    answer: "The project is 100% legally approved and sanctioned by NMRDA (Nagpur Metropolitan Region Development Authority) with clear RL sanctions. Registered under MahaRERA with Project Registration No: PP1190002602003.",
  },
  {
    id: 3,
    question: "What plot sizes are available in Mahalaxmi Nagar 51?",
    answer: "Anaya offers plot sizes from 1,130 sq.ft. up to 5,000 sq.ft. (including 1,130, 1,250, 1,500, 1,800, 2,400, and 5,000 sq.ft). Options include Executive Villa Plots, Central Park-Facing Boulevard Plots, and Dual-Frontage Royal Estate Corner Plots.",
  },
  {
    id: 4,
    question: "What is the price range and booking token amount?",
    answer: "Residential plots start from ₹35.4 Lakh* onwards, depending on plot size, location, and facing. Booking tokens start from ₹51,000, with structured payment stages linked to bank loan disbursements.",
  },
  {
    id: 5,
    question: "Is bank loan finance available?",
    answer: "Yes, up to 85% to 90% bank loan financing is sanctioned and available from leading nationalized and private banks including SBI, HDFC, ICICI, Bank of Baroda, and Axis Bank.",
  },
  {
    id: 6,
    question: "What amenities are provided in the township?",
    answer: "Anaya features 30+ modern lifestyle amenities including a Grand Clubhouse, Olympic-length Swimming Pool, Floodlit Football & Box Cricket Sports Turfs, Gymnasium, Children's Play Area, Daycare Crèche, Cement Concrete Roads (9m, 12m, 18m), Underground Electrification, and 24/7 Gated Security.",
  },
  {
    id: 7,
    question: "How can I book a free site visit?",
    answer: "You can connect directly with representative Liladhar Dhoke by calling +91 8600711157 or messaging on WhatsApp. Complimentary pickup and drop site visits are arranged 7 days a week across Nagpur.",
  },
]

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(1)

  const toggle = useCallback((id: number) => {
    setOpenId((prev) => (prev === id ? null : id))
  }, [])

  return (
    <section id="faq" className="py-14 sm:py-20 bg-stone-50 border-b border-stone-100">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9862b]/15 text-[#a86a1a] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={12} className="text-[#C9862b]" />
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#1e3831] leading-tight mb-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Clear Answers &amp; <span style={{ color: "#C9862b" }}>Transparency</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Verified information on project approvals, plot sizes, pricing, and bank financing.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3 mb-10">
          {faqs.map((f) => {
            const isOpen = openId === f.id
            return (
              <div
                key={f.id}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-2xs transition-colors"
              >
                <button
                  onClick={() => toggle(f.id)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-50/50 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-[#1e3831]">
                    {f.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#30534A]/8 flex items-center justify-center shrink-0 text-[#C9862b] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                    {f.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom Help Box */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-[#1e3831]">Still have questions?</h4>
            <p className="text-xs text-stone-500">Speak directly with our official developer sales desk.</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="tel:+918600711157"
              className="px-4 py-2 rounded-xl bg-[#1e3831] text-white text-xs font-bold hover:bg-[#284a42] transition-colors flex items-center gap-1.5"
            >
              <Phone size={13} className="text-[#C9862b]" />
              Call (+91 8600711157)
            </a>
            <a
              href="https://wa.me/918600711157?text=Hi%2C%20I%20have%20a%20question%20regarding%20Mahalaxmi%20Nagar%2051%20Anaya."
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
            >
              <MessageSquare size={13} className="text-emerald-600" />
              WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
