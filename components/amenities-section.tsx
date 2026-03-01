"use client"

import { Wifi, Dumbbell, Trees, Zap, Shield, Users } from "lucide-react"
import { useState, useCallback, memo } from "react"

// ── Static data outside component (no re-creation on render) ──
const amenities = [
  { icon: Wifi,     title: "Smart Home",        description: "Advanced IoT integration for modern living.",  category: "facilities"    },
  { icon: Dumbbell, title: "Fitness Center",    description: "State-of-the-art gym facilities.",             category: "wellness"      },
  { icon: Trees,    title: "Green Spaces",      description: "Lush landscaping and parks.",                  category: "wellness"      },
  { icon: Zap,      title: "Power Backup",      description: "Uninterrupted power supply 24/7.",             category: "facilities"    },
  { icon: Shield,   title: "Security",          description: "CCTV surveillance and personnel.",             category: "facilities"    },
  { icon: Users,    title: "Community",         description: "Spaces for social gatherings.",                category: "entertainment" },
  { emoji: "🏊",    title: "Swimming Pool",     description: "Olympic-sized pool with children's area.",     category: "wellness"      },
  { emoji: "🎮",    title: "Gaming Zone",       description: "Indoor games and entertainment facilities.",   category: "entertainment" },
  { emoji: "🧘",    title: "Yoga & Meditation", description: "Dedicated spaces for wellness activities.",    category: "wellness"      },
  { emoji: "🚗",    title: "Covered Parking",   description: "Secure multi-level parking facilities.",       category: "facilities"    },
  { emoji: "🎪",    title: "Banquet Hall",       description: "Event spaces for celebrations.",              category: "entertainment" },
  { emoji: "👶",    title: "Kids Play Area",     description: "Safe and fun playground for children.",       category: "entertainment" },
] as const

const tabs = [
  { key: "all",           label: "All"        },
  { key: "wellness",      label: "Wellness"   },
  { key: "entertainment", label: "Fun"        },
  { key: "facilities",    label: "Facilities" },
] as const

type TabKey = typeof tabs[number]["key"]

// Inline style constants — avoids new object on every render
const CELL_STYLE: React.CSSProperties = { borderRight: "1px solid rgba(0,0,0,0.08)", borderBottom: "1px solid rgba(0,0,0,0.08)" }
const GRID_STYLE: React.CSSProperties = { border: "1px solid rgba(0,0,0,0.08)" }

// ── Memoised card ──────────────────────────────────────────────
const AmenityCard = memo(({ amenity, index }: { amenity: typeof amenities[number]; index: number }) => {
  const Icon = "icon" in amenity ? amenity.icon : null
  return (
    <div className="am-card" style={{ ...CELL_STYLE, animationDelay: `${index * 40}ms` }}>
      <div className="am-card-inner">
        <div className="am-card-top">
          <span className="am-number">{String(index + 1).padStart(2, "0")}</span>
          <div className="am-icon-wrap">
            {"emoji" in amenity
              ? <span className="am-emoji" role="img" aria-label={amenity.title}>{amenity.emoji}</span>
              : Icon && <Icon size={20} className="am-icon-svg" strokeWidth={1.5} aria-hidden />
            }
          </div>
        </div>
        <div>
          <h3 className="am-card-title">{amenity.title}</h3>
          <p className="am-card-desc">{amenity.description}</p>
        </div>
      </div>
    </div>
  )
})
AmenityCard.displayName = "AmenityCard"

// ── Main component ─────────────────────────────────────────────
export function AmenitiesSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("all")
  const handleTab = useCallback((key: TabKey) => setActiveTab(key), [])

  const filtered = activeTab === "all" ? amenities : amenities.filter(a => a.category === activeTab)
  const activeLabel = tabs.find(t => t.key === activeTab)?.label ?? "All"
  const emptyCells = filtered.length % 6 !== 0 ? 6 - (filtered.length % 6) : 0

  return (
    <section id="amenities" className="am-section">
      <style>{CSS}</style>

      {/* BG — pure CSS, zero JS */}
      <div className="am-bg" aria-hidden="true">
        <div className="am-blob-tr" />
        <div className="am-blob-bl" />
        <svg className="am-corner am-corner-tl" width="56" height="56" viewBox="0 0 56 56">
          <path d="M0 56L0 0L56 0" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1"/>
        </svg>
        <svg className="am-corner am-corner-br" width="56" height="56" viewBox="0 0 56 56">
          <path d="M56 0L56 56L0 56" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1"/>
        </svg>
      </div>

      <div className="am-container">

        {/* ── HEADER ── */}
        <header className="am-header">
          <div>
            <div className="am-eyebrow" aria-hidden="true">
              <div className="am-eyebrow-line" />
              <span>Premium Living</span>
            </div>
            <h2 className="am-title">
              Everything<br />
              <em className="am-title-outline">You</em>{" "}
              <strong>Need</strong>
            </h2>
          </div>

          <div className="am-header-right">
            <p className="am-subtitle">
              Comprehensive features designed to exceed your expectations at every turn.
            </p>
            <div className="am-tabs" role="tablist" aria-label="Filter amenities">
              {tabs.map(t => (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={activeTab === t.key}
                  className={`am-tab${activeTab === t.key ? " am-tab--active" : ""}`}
                  onClick={() => handleTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* ── GRID ── */}
        <div className="am-grid" style={GRID_STYLE} role="tabpanel" aria-label={`${activeLabel} amenities`}>
          {filtered.map((amenity, index) => (
            <AmenityCard key={amenity.title} amenity={amenity} index={index} />
          ))}
          {emptyCells > 0 && Array.from({ length: emptyCells }, (_, i) => (
            <div key={`e${i}`} className="am-empty-cell" style={CELL_STYLE} aria-hidden="true" />
          ))}
        </div>

        {/* ── FOOTER STRIP ── */}
        <div className="am-strip">
          <div className="am-strip-left">
            <span className="am-strip-num">{filtered.length}</span>
            <span className="am-strip-label">
              {activeTab === "all" ? "Total Amenities" : `${activeLabel} Features`}
            </span>
          </div>
          <div className="am-badges">
            <span className="am-badge"><i className="am-dot" />World-class standards</span>
            <span className="am-badge am-badge--faded"><i className="am-dot am-dot--faded" />RERA compliant</span>
          </div>
        </div>

      </div>
    </section>
  )
}

// ── All CSS — single injection, no runtime overhead ────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  /* Section */
  .am-section {
    position: relative;
    padding: 52px 0;
    background: var(--background);
    overflow: hidden;
    contain: layout style;
  }
  @media (min-width: 768px) { .am-section { padding: 88px 0; } }

  /* Background */
  .am-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .am-blob-tr, .am-blob-bl {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
  }
  .am-blob-tr { top: 0; right: 0; width: 320px; height: 320px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .am-blob-bl { bottom: 0; left: 0; width: 260px; height: 260px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .am-corner { position: absolute; opacity: 0.12; }
  .am-corner-tl { top: 16px; left: 16px; }
  .am-corner-br { bottom: 16px; right: 16px; }

  /* Container */
  .am-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 0 16px;
    font-family: 'Montserrat', sans-serif;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .am-container { padding: 0 24px; } }

  /* Header */
  .am-header {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 36px;
  }
  @media (min-width: 768px) {
    .am-header {
      flex-direction: row;
      align-items: flex-end;
      justify-content: space-between;
      margin-bottom: 52px;
    }
  }

  .am-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    font-weight: 500;
    color: var(--primary,#8B6914);
  }
  .am-eyebrow-line { height: 1px; width: 28px; background: var(--primary,#8B6914); flex-shrink: 0; }

  .am-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem, 7vw, 4.2rem);
    font-weight: 300;
    line-height: 1.05;
    color: var(--primary,#8B6914);
    margin: 0;
  }
  .am-title strong { font-weight: 600; }
  .am-title-outline {
    font-style: italic;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--primary,#8B6914);
  }

  .am-header-right {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }
  @media (min-width: 768px) { .am-header-right { align-items: flex-end; } }

  .am-subtitle {
    font-size: 13px;
    line-height: 1.6;
    color: rgba(0,0,0,0.48);
    max-width: 220px;
    margin: 0;
  }
  @media (min-width: 768px) { .am-subtitle { text-align: right; } }

  /* Tabs */
  .am-tabs {
    display: flex;
    width: 100%;
    border: 1px solid rgba(0,0,0,0.1);
    border-radius: 4px;
    overflow: hidden;
  }
  @media (min-width: 420px) { .am-tabs { width: auto; } }

  .am-tab {
    flex: 1;
    padding: 0 12px;
    height: 44px; /* 44px min touch target */
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-weight: 500;
    font-family: 'Montserrat', sans-serif;
    cursor: pointer;
    border: none;
    outline: none;
    background: transparent;
    color: rgba(0,0,0,0.45);
    transition: background 0.2s, color 0.2s;
    white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  @media (min-width: 420px) { .am-tab { flex: none; padding: 0 16px; } }
  .am-tab + .am-tab { border-left: 1px solid rgba(0,0,0,0.1); }
  .am-tab--active { background: var(--primary,#8B6914) !important; color: #fff !important; }
  @media (hover: hover) {
    .am-tab:not(.am-tab--active):hover { background: rgba(0,0,0,0.04); color: var(--primary,#8B6914); }
  }

  /* Grid */
  .am-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 480px)  { .am-grid { grid-template-columns: repeat(3, 1fr); } }
  @media (min-width: 768px)  { .am-grid { grid-template-columns: repeat(4, 1fr); } }
  @media (min-width: 1024px) { .am-grid { grid-template-columns: repeat(6, 1fr); } }

  /* Card */
  @keyframes am-fade-up {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .am-card { animation: none !important; opacity: 1 !important; }
  }
  .am-card { animation: am-fade-up 0.42s ease both; }

  .am-card-inner {
    padding: 14px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 100%;
    position: relative;
    transition: background 0.25s;
  }
  @media (min-width: 640px) { .am-card-inner { padding: 22px 18px 18px; gap: 10px; } }

  /* Bottom sweep — only on pointer devices */
  @media (hover: hover) {
    .am-card-inner::after {
      content: '';
      position: absolute;
      bottom: 0; left: 18px;
      width: 0;
      height: 1.5px;
      background: var(--primary,#8B6914);
      transition: width 0.35s ease;
    }
    .am-card:hover .am-card-inner::after { width: calc(100% - 36px); }
    .am-card:hover { background: color-mix(in srgb, var(--primary,#8B6914) 4%, transparent); }
  }

  .am-card-top { display: flex; align-items: flex-start; justify-content: space-between; }

  .am-number {
    font-family: 'Cormorant Garamond', serif;
    font-size: 10px;
    color: var(--primary,#8B6914);
    opacity: 0.35;
    letter-spacing: 1px;
  }

  .am-icon-wrap { transition: transform 0.32s cubic-bezier(0.22,1,0.36,1); }
  @media (hover: hover) { .am-card:hover .am-icon-wrap { transform: translateY(-3px); } }

  .am-emoji { font-size: 20px; line-height: 1; display: block; }
  @media (min-width: 640px) { .am-emoji { font-size: 24px; } }

  .am-icon-svg { color: var(--primary,#8B6914); display: block; }

  .am-card-title {
    position: relative;
    display: inline-block;
    font-size: 10px;
    font-weight: 600;
    color: var(--primary,#8B6914);
    letter-spacing: 0.03em;
    margin: 0 0 3px;
    line-height: 1.3;
  }
  @media (min-width: 640px) { .am-card-title { font-size: 11px; } }
  @media (hover: hover) {
    .am-card-title::after {
      content: '';
      position: absolute;
      left: 0; bottom: -3px;
      width: 100%; height: 1px;
      background: var(--primary,#8B6914);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.35s ease;
    }
    .am-card:hover .am-card-title::after { transform: scaleX(1); }
  }

  .am-card-desc {
    font-size: 9px;
    line-height: 1.5;
    color: rgba(0,0,0,0.42);
    margin: 0;
    display: none;
  }
  @media (min-width: 640px) { .am-card-desc { display: block; } }

  /* Empty filler */
  .am-empty-cell { display: none; }
  @media (min-width: 1024px) { .am-empty-cell { display: block; } }

  /* Footer strip */
  .am-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
    padding-top: 20px;
    border-top: 1px solid color-mix(in srgb, var(--primary,#8B6914) 15%, transparent);
  }

  .am-strip-left { display: flex; align-items: baseline; gap: 8px; }
  .am-strip-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.8rem;
    font-weight: 600;
    color: var(--primary,#8B6914);
    line-height: 1;
  }
  .am-strip-label {
    font-size: 9px;
    text-transform: uppercase;
    letter-spacing: 3px;
    color: rgba(0,0,0,0.38);
  }

  .am-badges { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
  .am-badge {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 9px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: rgba(0,0,0,0.38);
  }
  .am-dot {
    display: block;
    width: 5px; height: 5px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--primary,#8B6914);
    font-style: normal;
  }
  .am-dot--faded { opacity: 0.45; }
`