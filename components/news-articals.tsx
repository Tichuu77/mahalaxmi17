"use client"

import { useState, useEffect, useCallback, memo } from "react"
import { Calendar, User, ArrowRight, X } from "lucide-react"

const articles = [
  {
    id: 1,
    title: "Mahalaxmi Launches New Luxury Residential Complex",
    excerpt: "Introducing our latest project featuring smart homes and sustainable living spaces in the heart of Nagpur.",
    fullContent: "The Mahalaxmi Luxury Residential Complex marks a new milestone in sustainable architecture. Each unit is designed with eco-conscious materials, smart home integration, and green terraces for a natural lifestyle. Residents can enjoy modern amenities, lush gardens, and easy access to urban hotspots. This launch redefines urban luxury with purpose and sustainability at its core.",
    date: "March 15, 2025",
    author: "Mahalaxmi Team",
    category: "Project Launch",
    image: "/luxury-residential-comple.jpeg",
  },
  {
    id: 2,
    title: "Sustainable Development: Our Commitment to Green Living",
    excerpt: "Learn how Mahalaxmi Infra is pioneering eco-friendly construction practices and green spaces.",
    fullContent: "At Mahalaxmi Infra, sustainability isn't just a trend — it's a commitment. From solar energy integration to rainwater harvesting, every project embraces green building standards. Our mission is to create living spaces that harmonize with nature while minimizing carbon footprint, offering a healthier and cleaner future for generations to come.",
    date: "March 10, 2025",
    author: "Sustainability Team",
    category: "Sustainability",
    image: "/green-sustainable-residential-development.jpg",
  },
  {
    id: 3,
    title: "Customer Success Story: From Dream to Reality",
    excerpt: "Meet the families who found their perfect plot with Mahalaxmi. Read their inspiring stories.",
    fullContent: "For many families, Mahalaxmi projects have turned their dream homes into reality. Our customer-first approach ensures personalized experiences — from choosing the right plot size to post-possession support. Their heartfelt testimonials remind us why we build not just homes, but lifelong happiness.",
    date: "March 5, 2025",
    author: "Marketing Team",
    category: "Success Stories",
    image: "/happy-family-new-home.jpg",
  },
] as const

const ArticleCard = memo(({ article, index, expanded, onToggle }: {
  article: typeof articles[number]
  index: number
  expanded: boolean
  onToggle: (id: number) => void
}) => (
  <article
    className={`ns-card${expanded ? " ns-card--open" : ""}`}
    style={{ animationDelay: `${index * 70}ms` }}
  >
    {/* Image */}
    <div className="ns-img-wrap">
      <img src={article.image} alt={article.title} loading="lazy" width={480} height={240} className="ns-img" />
      <div className="ns-img-overlay" />
      <span className="ns-cat">{article.category}</span>
      <span className="ns-index" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
    </div>

    {/* Body */}
    <div className="ns-body">
      <h3 className="ns-title">{article.title}</h3>
      <p className="ns-excerpt">{article.excerpt}</p>

      {/* Expanded content */}
      {expanded && (
        <p className="ns-full">{article.fullContent}</p>
      )}

      {/* Meta */}
      <div className="ns-meta">
        <span className="ns-meta-item">
          <Calendar size={11} aria-hidden />
          {article.date}
        </span>
        <span className="ns-meta-item">
          <User size={11} aria-hidden />
          {article.author}
        </span>
      </div>

      {/* Toggle */}
      <button
        className="ns-toggle"
        onClick={() => onToggle(article.id)}
        aria-expanded={expanded}
        aria-label={expanded ? "Collapse article" : "Read full article"}
      >
        {expanded ? (
          <><X size={12} aria-hidden /><span>Close</span></>
        ) : (
          <><span>Read More</span><ArrowRight size={12} className="ns-arrow" aria-hidden /></>
        )}
      </button>
    </div>
  </article>
))
ArticleCard.displayName = "ArticleCard"

export default function NewsArticles() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const toggle = useCallback((id: number) => setExpandedId(p => p === id ? null : id), [])

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") setExpandedId(null) }
    window.addEventListener("keydown", fn)
    return () => window.removeEventListener("keydown", fn)
  }, [])

  return (
    <section id="news" className="ns-section">
      <style>{CSS}</style>

      {/* BG */}
      <div className="ns-bg" aria-hidden>
        <div className="ns-blob ns-blob-tr" />
        <div className="ns-blob ns-blob-bl" />
        <svg className="ns-corner ns-corner-tl" width="56" height="56" viewBox="0 0 56 56">
          <path d="M0 56L0 0L56 0" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
        <svg className="ns-corner ns-corner-br" width="56" height="56" viewBox="0 0 56 56">
          <path d="M56 0L56 56L0 56" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
      </div>

      <div className="ns-container">

        {/* ── HEADER ── */}
        <header className="ns-header">
          <div>
            <div className="ns-eyebrow">
              <div className="ns-eyebrow-line" />
              <span>Latest Updates</span>
            </div>
            <h2 className="ns-heading">
              <em className="ns-heading-outline">News</em>{" "}
              <strong>&amp; Insights</strong>
            </h2>
          </div>
          <p className="ns-subhead">
            Project launches, sustainability milestones and stories from our community.
          </p>
        </header>

        {/* ── GRID ── */}
        <div className="ns-grid">
          {articles.map((a, i) => (
            <ArticleCard
              key={a.id}
              article={a}
              index={i}
              expanded={expandedId === a.id}
              onToggle={toggle}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  .ns-section {
    position: relative;
    padding: 52px 0;
    background: var(--background, #fff);
    overflow: hidden;
    contain: layout style;
    font-family: 'Montserrat', sans-serif;
  }
  @media (min-width: 768px) { .ns-section { padding: 88px 0; } }

  /* BG */
  .ns-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .ns-blob { position: absolute; border-radius: 50%; filter: blur(72px); }
  .ns-blob-tr { top: -40px; right: -40px; width: 300px; height: 300px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .ns-blob-bl { bottom: -40px; left: -40px; width: 260px; height: 260px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .ns-corner { position: absolute; }
  .ns-corner-tl { top: 16px; left: 16px; }
  .ns-corner-br { bottom: 16px; right: 16px; }

  /* Container */
  .ns-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .ns-container { padding: 0 24px; } }

  /* Header */
  .ns-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 36px;
  }
  @media (min-width: 768px) {
    .ns-header { flex-direction: row; align-items: flex-end; justify-content: space-between; margin-bottom: 52px; }
  }

  .ns-eyebrow {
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
  .ns-eyebrow-line { height: 1px; width: 28px; background: var(--primary, #8B6914); flex-shrink: 0; }

  .ns-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.2rem, 7vw, 4.4rem);
    font-weight: 600;
    line-height: 1.0;
    color: var(--primary, #8B6914);
    margin: 0;
  }
  .ns-heading strong { font-weight: 600; }
  .ns-heading-outline {
    font-style: italic;
    font-weight: 300;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--primary, #8B6914);
  }

  .ns-subhead {
    font-size: 13px;
    line-height: 1.65;
    color: rgba(0,0,0,.48);
    max-width: 240px;
    margin: 0;
  }
  @media (min-width: 768px) { .ns-subhead { text-align: right; } }

  /* Grid */
  .ns-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0;
    border: 1px solid rgba(0,0,0,.08);
  }
  @media (min-width: 640px) { .ns-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .ns-grid { grid-template-columns: repeat(3, 1fr); } }

  /* Card */
  @keyframes ns-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .ns-card { animation: none !important; opacity: 1 !important; }
    .ns-img { transition: none !important; }
  }

  .ns-card {
    display: flex;
    flex-direction: column;
    border-right: 1px solid rgba(0,0,0,.08);
    border-bottom: 1px solid rgba(0,0,0,.08);
    animation: ns-up .48s ease both;
    transition: background .2s;
  }
  .ns-card--open { background: color-mix(in srgb, var(--primary,#8B6914) 3%, transparent); }
  @media (hover: hover) { .ns-card:hover { background: color-mix(in srgb, var(--primary,#8B6914) 2%, transparent); } }
  @media (hover: hover) { .ns-card:hover .ns-img { transform: scale(1.05); } }

  /* Image */
  .ns-img-wrap {
    position: relative;
    overflow: hidden;
    height: 200px;
    flex-shrink: 0;
    background: #eee;
  }
  @media (min-width: 640px) { .ns-img-wrap { height: 220px; } }

  .ns-img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
    transition: transform .6s cubic-bezier(0.22,1,0.36,1);
  }

  .ns-img-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,.55) 0%, transparent 60%);
  }

  .ns-cat {
    position: absolute;
    top: 10px; left: 10px;
    font-size: 8px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #fff;
    background: var(--primary, #8B6914);
    padding: 3px 8px;
  }

  .ns-index {
    position: absolute;
    bottom: 8px; right: 10px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 2.2rem;
    font-weight: 600;
    color: rgba(255,255,255,.15);
    line-height: 1;
    user-select: none;
  }

  /* Body */
  .ns-body {
    padding: 18px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
  }
  @media (min-width: 640px) { .ns-body { padding: 22px 20px; } }

  .ns-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.2rem;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0;
    line-height: 1.2;
    transition: color .2s;
  }
  @media (min-width: 640px) { .ns-title { font-size: 1.3rem; } }

  .ns-excerpt {
    font-size: 11px;
    line-height: 1.65;
    color: rgba(0,0,0,.52);
    margin: 0;
  }
  @media (min-width: 640px) { .ns-excerpt { font-size: 12px; } }

  /* Full content */
  @keyframes ns-slide {
    from { opacity: 0; transform: translateY(-6px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .ns-full {
    font-size: 11px;
    line-height: 1.75;
    color: rgba(0,0,0,.6);
    margin: 0;
    border-left: 2px solid var(--primary, #8B6914);
    padding-left: 12px;
    animation: ns-slide .3s ease both;
  }
  @media (min-width: 640px) { .ns-full { font-size: 12px; } }

  /* Meta */
  .ns-meta {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid rgba(0,0,0,.07);
  }
  .ns-meta-item {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 10px;
    color: rgba(0,0,0,.38);
    letter-spacing: .5px;
  }
  .ns-meta-item svg { color: var(--primary, #8B6914); opacity: .7; }

  /* Toggle */
  .ns-toggle {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--primary, #8B6914);
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    font-family: 'Montserrat', sans-serif;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    min-height: 36px;
    transition: opacity .2s;
  }
  @media (hover: hover) { .ns-toggle:hover { opacity: .7; } }
  @media (hover: hover) { .ns-toggle:hover .ns-arrow { transform: translateX(3px); } }
  .ns-arrow { transition: transform .25s ease; }
`