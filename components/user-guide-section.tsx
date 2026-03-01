"use client"

import { useState, useCallback, memo } from "react"
import { Home, Calendar, Briefcase, CheckCircle, ChevronDown } from "lucide-react"

const guides = [
  {
    number: "01",
    title: "Explore Properties",
    description: "Browse premium plots across Nagpur's prime locations filtered by area, price and amenities.",
    icon: Home,
    details: [
      "Filter by location, budget and plot size",
      "Save favourites and compare projects side-by-side",
      "Download project brochures for offline review",
    ],
  },
  {
    number: "02",
    title: "Schedule a Site Visit",
    description: "Book a guided site visit with our consultants to experience the location firsthand.",
    icon: Calendar,
    details: [
      "Pick a date and time that suits you",
      "Confirmation within 24 hours with consultant details",
      "Transport assistance available on request",
    ],
  },
  {
    number: "03",
    title: "Consultation & Finance",
    description: "Our experts walk you through investment potential and up to 90% bank finance options.",
    icon: Briefcase,
    details: [
      "One-on-one investment strategy session",
      "Bank loan facilitation across leading lenders",
      "Flexible in-house payment plan options",
    ],
  },
  {
    number: "04",
    title: "Complete Purchase",
    description: "Transparent, hassle-free documentation and registration — we handle every step.",
    icon: CheckCircle,
    details: [
      "Review and sign RERA-compliant legal documents",
      "Complete payment via preferred method",
      "Receive original property documentation",
    ],
  },
] as const

const tips = [
  { label: "Pro Tip",      text: "Visit plots at different times of day to get a real feel for the neighbourhood." },
  { label: "Best Practice",text: "Review all documents carefully — our legal team is on hand for any clarifications." },
  { label: "Finance Hack", text: "Apply for pre-approved bank loans early to lock in the best rates before purchase." },
] as const

const StepItem = memo(({ guide, index, open, onToggle }: {
  guide: typeof guides[number]
  index: number
  open: boolean
  onToggle: (i: number) => void
}) => {
  const Icon = guide.icon
  return (
    <div className={`ug-step${open ? " ug-step--open" : ""}`} style={{ animationDelay: `${index * 60}ms` }}>
      <button
        className="ug-step-btn"
        onClick={() => onToggle(index)}
        aria-expanded={open}
      >
        {/* Left: number + connector */}
        <div className="ug-step-left">
          <span className="ug-step-num">{guide.number}</span>
          {index < guides.length - 1 && <div className="ug-connector" aria-hidden />}
        </div>

        {/* Middle: icon + text */}
        <div className="ug-step-mid">
          <div className={`ug-icon${open ? " ug-icon--open" : ""}`}>
            <Icon size={18} strokeWidth={1.5} aria-hidden />
          </div>
          <div className="ug-step-text">
            <h3 className="ug-step-title">{guide.title}</h3>
            <p className="ug-step-desc">{guide.description}</p>
          </div>
        </div>

        {/* Right: chevron */}
        <ChevronDown size={15} className={`ug-chevron${open ? " ug-chevron--open" : ""}`} aria-hidden />
      </button>

      {/* Details */}
      {open && (
        <div className="ug-details">
          <ul className="ug-details-list">
            {guide.details.map((d, i) => (
              <li key={i} className="ug-details-item">
                <span className="ug-details-dot" aria-hidden />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
})
StepItem.displayName = "StepItem"

export function UserGuideSection() {
  const [open, setOpen] = useState<number | null>(0)
  const toggle = useCallback((i: number) => setOpen(p => p === i ? null : i), [])

  return (
    <section id="user-guide" className="ug-section">
      <style>{CSS}</style>

      {/* BG */}
      <div className="ug-bg" aria-hidden>
        <div className="ug-blob ug-blob-tr" />
        <div className="ug-blob ug-blob-bl" />
        <svg className="ug-corner ug-corner-tl" width="56" height="56" viewBox="0 0 56 56">
          <path d="M0 56L0 0L56 0" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
        <svg className="ug-corner ug-corner-br" width="56" height="56" viewBox="0 0 56 56">
          <path d="M56 0L56 56L0 56" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
      </div>

      <div className="ug-container">

        {/* ── HEADER ── */}
        <header className="ug-header">
          <div>
            <div className="ug-eyebrow">
              <div className="ug-eyebrow-line" />
              <span>How It Works</span>
            </div>
            <h2 className="ug-heading">
              <em className="ug-heading-outline">Your</em>{" "}
              <strong>Journey</strong>
            </h2>
          </div>
          <p className="ug-subhead">
            Four simple steps from browsing to owning your dream plot in Nagpur.
          </p>
        </header>

        {/* ── STEPS + TIPS GRID ── */}
        <div className="ug-grid">

          {/* Steps */}
          <div className="ug-steps">
            {guides.map((g, i) => (
              <StepItem key={g.number} guide={g} index={i} open={open === i} onToggle={toggle} />
            ))}
          </div>

          {/* Tips sidebar */}
          <aside className="ug-tips">
            <h3 className="ug-tips-title">Quick Tips</h3>
            <div className="ug-tips-list">
              {tips.map((t, i) => (
                <div key={i} className="ug-tip">
                  <span className="ug-tip-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="ug-tip-label">{t.label}</p>
                    <p className="ug-tip-text">{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

      </div>
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  .ug-section {
    position: relative;
    padding: 52px 0;
    background: var(--background, #fff);
    overflow: hidden;
    contain: layout style;
    font-family: 'Montserrat', sans-serif;
  }
  @media (min-width: 768px) { .ug-section { padding: 88px 0; } }

  /* BG */
  .ug-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .ug-blob { position: absolute; border-radius: 50%; filter: blur(72px); }
  .ug-blob-tr { top: -40px; right: -40px; width: 300px; height: 300px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .ug-blob-bl { bottom: -40px; left: -40px; width: 260px; height: 260px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .ug-corner { position: absolute; }
  .ug-corner-tl { top: 16px; left: 16px; }
  .ug-corner-br { bottom: 16px; right: 16px; }

  /* Container */
  .ug-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .ug-container { padding: 0 24px; } }

  /* Header */
  .ug-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 36px;
  }
  @media (min-width: 768px) {
    .ug-header { flex-direction: row; align-items: flex-end; justify-content: space-between; margin-bottom: 52px; }
  }

  .ug-eyebrow {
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
  .ug-eyebrow-line { height: 1px; width: 28px; background: var(--primary, #8B6914); flex-shrink: 0; }

  .ug-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.2rem, 7vw, 4.4rem);
    font-weight: 600;
    line-height: 1.0;
    color: var(--primary, #8B6914);
    margin: 0;
  }
  .ug-heading strong { font-weight: 600; }
  .ug-heading-outline {
    font-style: italic;
    font-weight: 300;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--primary, #8B6914);
  }

  .ug-subhead {
    font-size: 13px;
    line-height: 1.65;
    color: rgba(0,0,0,.48);
    max-width: 240px;
    margin: 0;
  }
  @media (min-width: 768px) { .ug-subhead { text-align: right; } }

  /* Grid */
  .ug-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
  }
  @media (min-width: 900px) {
    .ug-grid { grid-template-columns: 1fr 300px; gap: 48px; align-items: start; }
  }

  /* ── Steps ── */
  .ug-steps { display: flex; flex-direction: column; }

  @keyframes ug-up {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .ug-step { animation: none !important; opacity: 1 !important; }
    .ug-step-desc, .ug-details { display: none !important; }
    .ug-step--open .ug-step-desc,
    .ug-step--open .ug-details { display: block !important; }
  }

  .ug-step {
    animation: ug-up .45s ease both;
    border-bottom: 1px solid rgba(0,0,0,.08);
    transition: background .2s;
  }
  .ug-step:first-child { border-top: 1px solid rgba(0,0,0,.08); }
  .ug-step--open { background: color-mix(in srgb, var(--primary,#8B6914) 3%, transparent); }

  /* Step button */
  .ug-step-btn {
    width: 100%;
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 18px 0;
    background: transparent;
    border: none;
    cursor: pointer;
    text-align: left;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    min-height: 56px;
  }
  @media (min-width: 640px) { .ug-step-btn { gap: 18px; padding: 22px 0; } }

  /* Left column: number + vertical connector */
  .ug-step-left {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
    flex-shrink: 0;
    width: 36px;
  }

  .ug-step-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 11px;
    letter-spacing: 1px;
    color: var(--primary, #8B6914);
    opacity: .35;
    line-height: 1;
    flex-shrink: 0;
    padding-top: 2px;
  }
  .ug-step--open .ug-step-num { opacity: 1; }

  .ug-connector {
    flex: 1;
    width: 1px;
    min-height: 24px;
    background: rgba(0,0,0,.1);
    margin-top: 6px;
  }

  /* Mid: icon + text */
  .ug-step-mid {
    flex: 1;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    min-width: 0;
  }

  .ug-icon {
    flex-shrink: 0;
    width: 36px; height: 36px;
    display: flex; align-items: center; justify-content: center;
    border: 1px solid rgba(0,0,0,.12);
    color: var(--primary, #8B6914);
    transition: background .25s, color .25s;
  }
  .ug-icon--open { background: var(--primary, #8B6914); color: #fff; border-color: var(--primary, #8B6914); }

  .ug-step-text { flex: 1; min-width: 0; }

  .ug-step-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0 0 4px;
    line-height: 1.15;
  }
  @media (min-width: 640px) { .ug-step-title { font-size: 1.3rem; } }

  .ug-step-desc {
    font-size: 11px;
    line-height: 1.6;
    color: rgba(0,0,0,.5);
    margin: 0;
  }
  @media (min-width: 640px) { .ug-step-desc { font-size: 12px; } }

  /* Chevron */
  .ug-chevron {
    flex-shrink: 0;
    color: var(--primary, #8B6914);
    opacity: .5;
    margin-top: 10px;
    transition: transform .3s ease;
  }
  .ug-chevron--open { transform: rotate(180deg); opacity: 1; }

  /* Details */
  .ug-details {
    padding: 0 0 18px 50px;
    animation: ug-up .3s ease both;
  }
  @media (min-width: 640px) { .ug-details { padding: 0 0 22px 66px; } }

  .ug-details-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
  .ug-details-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 11px;
    line-height: 1.6;
    color: rgba(0,0,0,.55);
  }
  @media (min-width: 640px) { .ug-details-item { font-size: 12px; } }

  .ug-details-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--primary, #8B6914);
    flex-shrink: 0;
    margin-top: 5px;
    opacity: .6;
  }

  /* ── Tips sidebar ── */
  .ug-tips {
    border: 1px solid rgba(0,0,0,.08);
    padding: 24px 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    position: relative;
    overflow: hidden;
  }
  .ug-tips::before {
    content: '💡';
    position: absolute;
    right: 12px; bottom: 8px;
    font-size: 5rem;
    opacity: .06;
    pointer-events: none;
    user-select: none;
  }

  .ug-tips-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0;
    padding-bottom: 14px;
    border-bottom: 1px solid rgba(0,0,0,.08);
  }

  .ug-tips-list { display: flex; flex-direction: column; gap: 16px; }

  .ug-tip {
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }

  .ug-tip-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 10px;
    letter-spacing: 1px;
    color: var(--primary, #8B6914);
    opacity: .35;
    flex-shrink: 0;
    padding-top: 1px;
  }

  .ug-tip-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--primary, #8B6914);
    margin: 0 0 4px;
  }

  .ug-tip-text {
    font-size: 11px;
    line-height: 1.6;
    color: rgba(0,0,0,.5);
    margin: 0;
  }
`