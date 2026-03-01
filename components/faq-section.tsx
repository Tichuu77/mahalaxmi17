"use client"

import { useState, useCallback, memo } from "react"
import { ChevronDown, ArrowRight } from "lucide-react"

const faqs = [
  { id: 1, question: "What types of properties do you offer?",  answer: "We offer residential and commercial plots in prime Nagpur locations — Besa, Beltarodi, Shankarpur, Wardha Road, Jamtha, Katol Road, Koradi Road and Samruddhi Circle. All properties are NMRDA sanctioned and RERA approved.", category: "properties" },
  { id: 2, question: "What is the starting price for plots?",   answer: "Plots start from ₹22 Lakh onwards depending on location and size. We offer flexible payment plans and up to 90% bank finance assistance.", category: "pricing" },
  { id: 3, question: "Are all projects RERA approved?",         answer: "Yes. Every project is 100% RERA approved and NMRDA sanctioned. We ensure complete legal compliance and transparency.", category: "legal" },
  { id: 4, question: "What financing options are available?",   answer: "We facilitate up to 90% bank loans across leading banks, plus in-house payment plans and EMI facilities tailored to your budget.", category: "finance" },
  { id: 5, question: "How do I schedule a site visit?",         answer: "Call us, WhatsApp us, or fill the contact form. Our team confirms your visit within 24 hours and arranges transport if needed.", category: "visits" },
  { id: 6, question: "What amenities are included?",            answer: "Projects feature 24/7 security, power backup, green landscaping, community spaces and clubhouse facilities. Specific amenities vary by project.", category: "amenities" },
] as const

const TABS = ["all", "properties", "pricing", "legal", "finance"] as const
type Tab = typeof TABS[number]

const FaqItem = memo(({ faq, open, onToggle, index }: {
  faq: typeof faqs[number]
  open: boolean
  onToggle: (id: number) => void
  index: number
}) => (
  <div
    className={`fq-item${open ? " fq-item--open" : ""}`}
    style={{ animationDelay: `${index * 50}ms` }}
  >
    <button
      className="fq-btn"
      onClick={() => onToggle(faq.id)}
      aria-expanded={open}
    >
      <span className="fq-num">{String(faq.id).padStart(2, "0")}</span>
      <span className="fq-q">{faq.question}</span>
      <ChevronDown size={16} className={`fq-chevron${open ? " fq-chevron--open" : ""}`} aria-hidden />
    </button>

    <div className="fq-answer-wrap" aria-hidden={!open}>
      {open && (
        <div className="fq-answer">
          <div className="fq-answer-line" aria-hidden />
          <p className="fq-answer-text">{faq.answer}</p>
        </div>
      )}
    </div>
  </div>
))
FaqItem.displayName = "FaqItem"

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(1)
  const [tab, setTab]       = useState<Tab>("all")

  const toggle  = useCallback((id: number) => setOpenId(p => p === id ? null : id), [])
  const filtered = tab === "all" ? faqs : faqs.filter(f => f.category === tab)

  return (
    <section id="faq" className="fq-section">
      <style>{CSS}</style>

      {/* BG */}
      <div className="fq-bg" aria-hidden>
        <div className="fq-blob fq-blob-tl" />
        <div className="fq-blob fq-blob-br" />
        <svg className="fq-corner fq-corner-tl" width="56" height="56" viewBox="0 0 56 56">
          <path d="M0 56L0 0L56 0" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
        <svg className="fq-corner fq-corner-br" width="56" height="56" viewBox="0 0 56 56">
          <path d="M56 0L56 56L0 56" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
      </div>

      <div className="fq-container">

        {/* ── HEADER ── */}
        <header className="fq-header">
          <div>
            <div className="fq-eyebrow">
              <div className="fq-eyebrow-line" />
              <span>FAQ</span>
            </div>
            <h2 className="fq-heading">
              <em className="fq-heading-outline">Common</em>{" "}
              <strong>Questions</strong>
            </h2>
          </div>
          <p className="fq-subhead">
            Everything you need to know about our plots, projects, and process.
          </p>
        </header>

        {/* ── TABS ── */}
        <nav className="fq-tabs" aria-label="Filter FAQs">
          <div className="fq-tabs-inner">
            {TABS.map(t => (
              <button
                key={t}
                className={`fq-tab${tab === t ? " fq-tab--active" : ""}`}
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </nav>

        {/* ── FAQ LIST ── */}
        <div className="fq-list" role="list">
          {filtered.map((f, i) => (
            <FaqItem key={f.id} faq={f} open={openId === f.id} onToggle={toggle} index={i} />
          ))}
        </div>

        {/* ── CTA PANEL ── */}
        <div className="fq-cta-panel">
          <div className="fq-cta-deco" aria-hidden>?</div>
          <div className="fq-cta-body">
            <h3 className="fq-cta-title">Still have questions?</h3>
            <p className="fq-cta-sub">Our team is ready to help — reach us anytime.</p>
          </div>
          <div className="fq-cta-actions">
            <button
              className="fq-cta-btn fq-cta-btn--primary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Contact Us <ArrowRight size={13} aria-hidden />
            </button>
            <a href="tel:+918600711157" className="fq-cta-btn fq-cta-btn--ghost">
              Call Now
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  .fq-section {
    position: relative;
    padding: 52px 0;
    background: var(--background, #fff);
    overflow: hidden;
    contain: layout style;
    font-family: 'Montserrat', sans-serif;
  }
  @media (min-width: 768px) { .fq-section { padding: 88px 0; } }

  /* BG */
  .fq-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .fq-blob { position: absolute; border-radius: 50%; filter: blur(72px); }
  .fq-blob-tl { top: -40px; left: -40px; width: 300px; height: 300px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .fq-blob-br { bottom: -40px; right: -40px; width: 260px; height: 260px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .fq-corner { position: absolute; }
  .fq-corner-tl { top: 16px; left: 16px; }
  .fq-corner-br { bottom: 16px; right: 16px; }

  /* Container */
  .fq-container {
    max-width: 720px;
    margin: 0 auto;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .fq-container { padding: 0 24px; } }

  /* Header */
  .fq-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 32px;
  }
  @media (min-width: 640px) {
    .fq-header { flex-direction: row; align-items: flex-end; justify-content: space-between; margin-bottom: 44px; }
  }

  .fq-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    font-weight: 500;
    color: var(--primary, #8B6914);
  }
  .fq-eyebrow-line { height: 1px; width: 28px; background: var(--primary, #8B6914); flex-shrink: 0; }

  .fq-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 6vw, 3.8rem);
    font-weight: 600;
    line-height: 1.0;
    color: var(--primary, #8B6914);
    margin: 0;
  }
  .fq-heading strong { font-weight: 600; }
  .fq-heading-outline {
    font-style: italic;
    font-weight: 300;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--primary, #8B6914);
  }

  .fq-subhead {
    font-size: 13px;
    line-height: 1.6;
    color: rgba(0,0,0,.48);
    max-width: 200px;
    margin: 0;
  }
  @media (min-width: 640px) { .fq-subhead { text-align: right; } }

  /* Tabs */
  .fq-tabs {
    margin-bottom: 28px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .fq-tabs::-webkit-scrollbar { display: none; }

  .fq-tabs-inner {
    display: flex;
    border: 1px solid rgba(0,0,0,.1);
    border-radius: 4px;
    overflow: hidden;
    width: max-content;
    min-width: 100%;
  }

  .fq-tab {
    flex: 1;
    padding: 0 14px;
    height: 40px;
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-weight: 500;
    font-family: 'Montserrat', sans-serif;
    cursor: pointer;
    border: none;
    outline: none;
    background: transparent;
    color: rgba(0,0,0,.42);
    transition: background .2s, color .2s;
    white-space: nowrap;
    min-height: 44px;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  .fq-tab + .fq-tab { border-left: 1px solid rgba(0,0,0,.1); }
  .fq-tab--active { background: var(--primary, #8B6914) !important; color: #fff !important; }
  @media (hover: hover) { .fq-tab:not(.fq-tab--active):hover { background: rgba(0,0,0,.04); color: var(--primary, #8B6914); } }

  /* List */
  .fq-list { display: flex; flex-direction: column; margin-bottom: 24px; border: 1px solid rgba(0,0,0,.08); }

  /* Item */
  @keyframes fq-up {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) { .fq-item { animation: none !important; opacity: 1 !important; } }

  .fq-item {
    border-bottom: 1px solid rgba(0,0,0,.08);
    animation: fq-up .4s ease both;
    transition: background .2s;
  }
  .fq-item:last-child { border-bottom: none; }
  .fq-item--open { background: color-mix(in srgb, var(--primary,#8B6914) 3%, transparent); }

  /* Button */
  .fq-btn {
    width: 100%;
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 18px 16px;
    background: transparent;
    border: none;
    cursor: pointer;
    text-align: left;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    min-height: 56px;
  }
  @media (min-width: 640px) { .fq-btn { padding: 20px 20px; gap: 16px; } }

  .fq-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 11px;
    color: var(--primary, #8B6914);
    opacity: .35;
    letter-spacing: 1px;
    flex-shrink: 0;
    margin-top: 2px;
    line-height: 1;
  }

  .fq-q {
    flex: 1;
    font-size: 13px;
    font-weight: 600;
    color: var(--primary, #8B6914);
    line-height: 1.4;
  }
  @media (min-width: 640px) { .fq-q { font-size: 14px; } }

  .fq-chevron {
    flex-shrink: 0;
    color: var(--primary, #8B6914);
    opacity: .6;
    margin-top: 2px;
    transition: transform .3s ease;
  }
  .fq-chevron--open { transform: rotate(180deg); opacity: 1; }

  /* Answer */
  .fq-answer {
    display: flex;
    gap: 14px;
    padding: 0 16px 18px;
    animation: fq-up .3s ease both;
  }
  @media (min-width: 640px) { .fq-answer { padding: 0 20px 20px; gap: 16px; } }

  .fq-answer-line {
    width: 1.5px;
    background: var(--primary, #8B6914);
    opacity: .25;
    flex-shrink: 0;
    margin-left: 3px;
    border-radius: 1px;
  }

  .fq-answer-text {
    font-size: 12px;
    line-height: 1.7;
    color: rgba(0,0,0,.58);
    margin: 0;
    flex: 1;
  }
  @media (min-width: 640px) { .fq-answer-text { font-size: 13px; } }

  /* CTA panel */
  .fq-cta-panel {
    position: relative;
    border: 1px solid rgba(0,0,0,.08);
    padding: 24px 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    overflow: hidden;
  }
  @media (min-width: 560px) {
    .fq-cta-panel { flex-direction: row; align-items: center; padding: 28px 28px; }
  }

  .fq-cta-deco {
    position: absolute;
    right: 16px; top: -10px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 8rem;
    font-weight: 600;
    font-style: italic;
    color: var(--primary, #8B6914);
    opacity: .04;
    line-height: 1;
    pointer-events: none;
    user-select: none;
  }

  .fq-cta-body { flex: 1; position: relative; z-index: 1; }

  .fq-cta-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0 0 4px;
  }
  .fq-cta-sub {
    font-size: 11px;
    color: rgba(0,0,0,.45);
    margin: 0;
  }

  .fq-cta-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
    flex-wrap: wrap;
  }

  .fq-cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 10px 20px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-family: 'Montserrat', sans-serif;
    border: none;
    cursor: pointer;
    min-height: 44px;
    white-space: nowrap;
    text-decoration: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition: opacity .2s;
  }
  .fq-cta-btn--primary { background: var(--primary, #8B6914); color: #fff; }
  .fq-cta-btn--ghost { background: transparent; color: var(--primary, #8B6914); border: 1px solid rgba(0,0,0,.15); }
  @media (hover: hover) { .fq-cta-btn:hover { opacity: .8; } }
`