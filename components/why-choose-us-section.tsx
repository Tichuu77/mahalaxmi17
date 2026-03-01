"use client"

import { Check, Zap, Trophy, Users, Heart, Lightbulb, ArrowRight } from "lucide-react"
import { memo } from "react"

// ── Static data ────────────────────────────────────────────────
const reasons = [
  { icon: Trophy,    title: "Proven Excellence",  description: "Award-winning developments trusted by families across Nagpur." },
  { icon: Zap,       title: "Innovation First",   description: "Forward-thinking layouts built for modern, connected lifestyles." },
  { icon: Users,     title: "Expert Team",        description: "Dedicated professionals with 13+ years of real estate mastery." },
  { icon: Heart,     title: "Customer Focused",   description: "Your satisfaction drives every decision we make, always." },
  { icon: Lightbulb, title: "Creative Solutions", description: "Tailored plot sizes and payment plans for every budget." },
  { icon: Check,     title: "Quality Assured",    description: "NMRDA, RERA & RL sanctioned — rigorous standards, zero compromise." },
] as const

const trackRecord = [
  "13+ years industry experience",
  "17,000+ satisfied families",
  "Industry-leading satisfaction rate",
]
const support = [
  "24/7 customer support",
  "Up to 90% bank finance assistance",
  "Dedicated relationship managers",
]

// ── Reason card ────────────────────────────────────────────────
const ReasonCard = memo(({ reason, index }: { reason: typeof reasons[number]; index: number }) => {
  const Icon = reason.icon
  return (
    <div className="wcu-card" style={{ animationDelay: `${index * 60}ms` }}>
      <div className="wcu-card-inner">
        <div className="wcu-card-top">
          <span className="wcu-card-num">{String(index + 1).padStart(2, "0")}</span>
          <div className="wcu-icon-wrap">
            <Icon size={18} className="wcu-icon-svg" strokeWidth={1.5} aria-hidden />
          </div>
        </div>
        <h3 className="wcu-card-title">{reason.title}</h3>
        <p className="wcu-card-desc">{reason.description}</p>
        <div className="wcu-card-line" aria-hidden />
      </div>
    </div>
  )
})
ReasonCard.displayName = "ReasonCard"

// ── Main ───────────────────────────────────────────────────────
export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="wcu-section">
      <style>{CSS}</style>

      {/* BG */}
      <div className="wcu-bg" aria-hidden>
        <div className="wcu-blob wcu-blob-tr" />
        <div className="wcu-blob wcu-blob-bl" />
        <svg className="wcu-corner wcu-corner-tl" width="56" height="56" viewBox="0 0 56 56">
          <path d="M0 56L0 0L56 0" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
        <svg className="wcu-corner wcu-corner-br" width="56" height="56" viewBox="0 0 56 56">
          <path d="M56 0L56 56L0 56" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
      </div>

      <div className="wcu-container">

        {/* ── HEADER ── */}
        <header className="wcu-header">
          <div>
            <div className="wcu-eyebrow">
              <div className="wcu-eyebrow-line" />
              <span>Why Choose Us</span>
            </div>
            <h2 className="wcu-heading">
              The Difference<br />
              <em className="wcu-heading-outline">We</em>{" "}
              <strong>Make</strong>
            </h2>
          </div>
          <p className="wcu-subhead">
            Discover what sets Mahalaxmi Infra apart and why thousands of families trust us with their most important investment.
          </p>
        </header>

        {/* ── REASONS GRID ── */}
        <div className="wcu-grid">
          {reasons.map((r, i) => <ReasonCard key={r.title} reason={r} index={i} />)}
        </div>

        {/* ── BOTTOM PANEL ── */}
        <div className="wcu-panel">
          {/* Decorative large text */}
          <div className="wcu-panel-deco" aria-hidden>Since 2012</div>

          <div className="wcu-panel-grid">
            {/* Col 1 */}
            <div className="wcu-panel-col">
              <h3 className="wcu-panel-title">Proven Track Record</h3>
              <ul className="wcu-list">
                {trackRecord.map(b => (
                  <li key={b} className="wcu-list-item">
                    <span className="wcu-check" aria-hidden>✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Divider */}
            <div className="wcu-panel-divider" aria-hidden />

            {/* Col 2 */}
            <div className="wcu-panel-col">
              <h3 className="wcu-panel-title">Comprehensive Support</h3>
              <ul className="wcu-list">
                {support.map(b => (
                  <li key={b} className="wcu-list-item">
                    <span className="wcu-check" aria-hidden>✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="wcu-panel-cta-wrap">
              <a href="#projects" className="wcu-cta">
                View Our Projects
                <ArrowRight size={14} className="wcu-cta-arrow" aria-hidden />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  /* ── Section ── */
  .wcu-section {
    position: relative;
    padding: 52px 0;
    background: var(--background, #fff);
    overflow: hidden;
    contain: layout style;
    font-family: 'Montserrat', sans-serif;
  }
  @media (min-width: 768px) { .wcu-section { padding: 88px 0; } }

  /* ── BG ── */
  .wcu-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .wcu-blob { position: absolute; border-radius: 50%; filter: blur(72px); }
  .wcu-blob-tr { top: -40px; right: -40px; width: 320px; height: 320px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .wcu-blob-bl { bottom: -40px; left: -40px; width: 280px; height: 280px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .wcu-corner { position: absolute; }
  .wcu-corner-tl { top: 16px; left: 16px; }
  .wcu-corner-br { bottom: 16px; right: 16px; }

  /* ── Container ── */
  .wcu-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .wcu-container { padding: 0 24px; } }

  /* ── Header ── */
  .wcu-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 36px;
  }
  @media (min-width: 768px) {
    .wcu-header { flex-direction: row; align-items: flex-end; justify-content: space-between; margin-bottom: 52px; }
  }

  .wcu-eyebrow {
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
  .wcu-eyebrow-line { height: 1px; width: 28px; background: var(--primary, #8B6914); flex-shrink: 0; }

  .wcu-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.2rem, 7vw, 4.4rem);
    font-weight: 600;
    line-height: 1.0;
    color: var(--primary, #8B6914);
    margin: 0;
  }
  .wcu-heading strong { font-weight: 600; }
  .wcu-heading-outline {
    font-style: italic;
    font-weight: 300;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--primary, #8B6914);
  }

  .wcu-subhead {
    font-size: 13px;
    line-height: 1.65;
    color: rgba(0,0,0,0.48);
    max-width: 260px;
    margin: 0;
  }
  @media (min-width: 768px) { .wcu-subhead { text-align: right; } }

  /* ── Reasons grid ── */
  .wcu-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    border: 1px solid rgba(0,0,0,0.08);
    margin-bottom: 20px;
  }
  @media (min-width: 768px) { .wcu-grid { grid-template-columns: repeat(3, 1fr); } }

  /* ── Card ── */
  @keyframes wcu-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) { .wcu-card { animation: none !important; opacity: 1 !important; } }

  .wcu-card {
    border-right: 1px solid rgba(0,0,0,0.08);
    border-bottom: 1px solid rgba(0,0,0,0.08);
    animation: wcu-up 0.48s ease both;
    transition: background .25s;
  }
  @media (hover: hover) { .wcu-card:hover { background: color-mix(in srgb, var(--primary,#8B6914) 4%, transparent); } }
  @media (hover: hover) { .wcu-card:hover .wcu-card-line { width: calc(100% - 32px); } }

  .wcu-card-inner {
    padding: 16px 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 100%;
    position: relative;
    overflow: hidden;
  }
  @media (min-width: 640px) { .wcu-card-inner { padding: 24px 20px 20px; } }

  .wcu-card-top { display: flex; align-items: flex-start; justify-content: space-between; }

  .wcu-card-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 10px;
    color: var(--primary, #8B6914);
    opacity: 0.3;
    letter-spacing: 1px;
  }

  .wcu-icon-wrap { flex-shrink: 0; }
  .wcu-icon-svg { color: var(--primary, #8B6914); display: block; }

  .wcu-card-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0;
    line-height: 1.15;
  }
  @media (min-width: 640px) { .wcu-card-title { font-size: 1.2rem; } }

  .wcu-card-desc {
    font-size: 11px;
    line-height: 1.55;
    color: rgba(0,0,0,0.5);
    margin: 0;
    display: none;
  }
  @media (min-width: 480px) { .wcu-card-desc { display: block; } }
  @media (min-width: 640px) { .wcu-card-desc { font-size: 12px; } }

  .wcu-card-line {
    position: absolute;
    bottom: 0; left: 14px;
    width: 0;
    height: 1.5px;
    background: var(--primary, #8B6914);
    transition: width 0.4s ease;
  }
  @media (min-width: 640px) { .wcu-card-line { left: 20px; } }

  /* ── Bottom panel ── */
  .wcu-panel {
    position: relative;
    border: 1px solid rgba(0,0,0,0.08);
    overflow: hidden;
    padding: 24px 20px;
  }
  @media (min-width: 640px) { .wcu-panel { padding: 36px 32px; } }

  .wcu-panel-deco {
    position: absolute;
    right: -10px; bottom: -20px;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(3rem, 10vw, 7rem);
    font-weight: 600;
    font-style: italic;
    color: var(--primary, #8B6914);
    opacity: 0.04;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
    pointer-events: none;
  }

  .wcu-panel-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 768px) {
    .wcu-panel-grid { grid-template-columns: 1fr auto 1fr auto; align-items: start; gap: 0; }
  }

  .wcu-panel-col { display: flex; flex-direction: column; gap: 12px; }
  @media (min-width: 768px) { .wcu-panel-col { padding: 0 28px; } }
  @media (min-width: 768px) { .wcu-panel-col:first-child { padding-left: 0; } }

  .wcu-panel-divider {
    display: none;
    width: 1px;
    background: rgba(0,0,0,0.08);
    align-self: stretch;
  }
  @media (min-width: 768px) { .wcu-panel-divider { display: block; } }

  .wcu-panel-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.35rem;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0;
    line-height: 1.1;
  }

  .wcu-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
  .wcu-list-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 12px;
    line-height: 1.5;
    color: rgba(0,0,0,0.65);
  }
  @media (min-width: 640px) { .wcu-list-item { font-size: 13px; } }

  .wcu-check {
    flex-shrink: 0;
    width: 18px; height: 18px;
    display: flex; align-items: center; justify-content: center;
    background: var(--primary, #8B6914);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    margin-top: 1px;
  }

  /* CTA */
  .wcu-panel-cta-wrap {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }
  @media (min-width: 768px) {
    .wcu-panel-cta-wrap { justify-content: flex-end; align-self: center; padding-left: 28px; }
  }

  .wcu-cta {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 10px 20px;
    background: var(--primary, #8B6914);
    color: #fff;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-family: 'Montserrat', sans-serif;
    text-decoration: none;
    transition: opacity .2s;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    min-height: 44px;
    white-space: nowrap;
  }
  @media (hover: hover) { .wcu-cta:hover { opacity: .85; } }
  @media (hover: hover) { .wcu-cta:hover .wcu-cta-arrow { transform: translateX(3px); } }
  .wcu-cta-arrow { transition: transform .25s ease; }
`