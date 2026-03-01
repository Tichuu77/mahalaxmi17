"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

// ── Static data ────────────────────────────────────────────────
const testimonials = [
  {
    id: 1,
    content: "Investing in a plot by Mahalaxmi Developers was truly effortless. The transparent process and honest communication made it the best financial decision of my life.",
    name: "Rajkumar Gharjale",
    location: "Nagpur",
    image: "/testonomials1.webp",
    rating: 5,
  },
  {
    id: 2,
    content: "I wanted to invest in a growing area, and plots in Nagpur Besa seemed perfect. Mahalaxmi Developers exceeded every expectation. Highly recommended to anyone!",
    name: "Priya Shah",
    location: "Mumbai",
    image: "/testonomials2.jpg",
    rating: 5,
  },
  {
    id: 3,
    content: "Their transparency, clear property titles, and prompt assistance gave me complete peace of mind throughout the entire process. A developer you can truly trust.",
    name: "Karan Akojwar",
    location: "Pune",
    image: "/testonomials3.jpg",
    rating: 5,
  },
] as const

const AUTOPLAY_DELAY = 5000

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopAutoplay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
  }, [])

  const startAutoplay = useCallback(() => {
    stopAutoplay()
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % testimonials.length)
    }, AUTOPLAY_DELAY)
  }, [stopAutoplay])

  useEffect(() => {
    startAutoplay()
    return stopAutoplay
  }, [startAutoplay, stopAutoplay])

  const prev = useCallback(() => {
    stopAutoplay()
    setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  }, [stopAutoplay])

  const next = useCallback(() => {
    stopAutoplay()
    setCurrent(c => (c + 1) % testimonials.length)
  }, [stopAutoplay])

  const goTo = useCallback((i: number) => {
    stopAutoplay()
    setCurrent(i)
  }, [stopAutoplay])

  const t = testimonials[current]

  return (
    <section id="testimonials" className="tm-section">
      <style>{CSS}</style>

      {/* BG */}
      <div className="tm-bg" aria-hidden>
        <div className="tm-blob tm-blob-tl" />
        <div className="tm-blob tm-blob-br" />
        {/* Large decorative quote mark */}
        <div className="tm-bg-quote">"</div>
        <svg className="tm-corner tm-corner-tl" width="56" height="56" viewBox="0 0 56 56">
          <path d="M0 56L0 0L56 0" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".2"/>
        </svg>
        <svg className="tm-corner tm-corner-br" width="56" height="56" viewBox="0 0 56 56">
          <path d="M56 0L56 56L0 56" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".2"/>
        </svg>
      </div>

      <div className="tm-container">

        {/* ── HEADER ── */}
        <header className="tm-header">
          <div className="tm-eyebrow">
            <div className="tm-eyebrow-line" />
            <span>Client Stories</span>
            <div className="tm-eyebrow-line" />
          </div>
          <h2 className="tm-heading">
            <em className="tm-heading-outline">Loved</em>{" "}
            by Clients
          </h2>
        </header>

        {/* ── LAYOUT: sidebar + card ── */}
        <div className="tm-layout">

          {/* Left: vertical index list (desktop) */}
          <div className="tm-sidebar" aria-label="Testimonial navigation">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                className={`tm-sb-item${i === current ? " tm-sb-item--active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`View testimonial from ${item.name}`}
              >
                <img src={item.image} alt={item.name} width={40} height={40} className="tm-sb-avatar" loading="lazy" />
                <div className="tm-sb-info">
                  <p className="tm-sb-name">{item.name}</p>
                  <p className="tm-sb-loc">{item.location}</p>
                </div>
                <div className="tm-sb-indicator" />
              </button>
            ))}
          </div>

          {/* Right: card */}
          <div className="tm-card-wrap">
            {testimonials.map((item, i) => (
              <div
                key={item.id}
                className={`tm-card${i === current ? " tm-card--active" : ""}`}
                aria-hidden={i !== current}
              >
                {/* Stars */}
                <div className="tm-stars" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, si) => (
                    <Star key={si} size={14} className="tm-star" aria-hidden />
                  ))}
                </div>

                {/* Giant quote */}
                <div className="tm-quote-mark" aria-hidden>"</div>

                {/* Content */}
                <p className="tm-content">{item.content}</p>

                {/* Author */}
                <div className="tm-author">
                  <img src={item.image} alt={item.name} width={48} height={48} className="tm-avatar" loading="lazy" />
                  <div>
                    <p className="tm-name">{item.name}</p>
                    <p className="tm-loc">{item.location}</p>
                  </div>
                  {/* Progress bar */}
                  <div className="tm-progress" aria-hidden>
                    <div className="tm-progress-bar" key={`${i}-${current}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM NAV ── */}
        <div className="tm-nav">
          <button onClick={prev} className="tm-nav-btn" aria-label="Previous testimonial">
            <ChevronLeft size={18} />
          </button>
          <div className="tm-dots" role="tablist">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Testimonial ${i + 1}`}
                className={`tm-dot${i === current ? " tm-dot--active" : ""}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <button onClick={next} className="tm-nav-btn" aria-label="Next testimonial">
            <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300;1,600&family=Montserrat:wght@400;500;600&display=swap');

  /* ── Section ── */
  .tm-section {
    position: relative;
    padding: 52px 0;
    background: linear-gradient(160deg, var(--background,#fff) 0%, color-mix(in srgb, var(--primary,#8B6914) 12%, var(--background,#fff)) 100%);
    overflow: hidden;
    contain: layout style;
    font-family: 'Montserrat', sans-serif;
  }
  @media (min-width: 768px) { .tm-section { padding: 88px 0; } }

  /* ── BG ── */
  .tm-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .tm-blob { position: absolute; border-radius: 50%; filter: blur(80px); }
  .tm-blob-tl { top: -60px; left: -60px; width: 360px; height: 360px; background: color-mix(in srgb, var(--primary,#8B6914) 8%, transparent); }
  .tm-blob-br { bottom: -60px; right: -60px; width: 300px; height: 300px; background: color-mix(in srgb, var(--primary,#8B6914) 10%, transparent); }
  .tm-bg-quote {
    position: absolute;
    top: -40px; right: 4%;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(12rem, 22vw, 22rem);
    font-style: italic;
    font-weight: 600;
    color: var(--primary, #8B6914);
    opacity: 0.04;
    line-height: 1;
    user-select: none;
  }
  .tm-corner { position: absolute; }
  .tm-corner-tl { top: 16px; left: 16px; }
  .tm-corner-br { bottom: 16px; right: 16px; }

  /* ── Container ── */
  .tm-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .tm-container { padding: 0 24px; } }

  /* ── Header ── */
  .tm-header { text-align: center; margin-bottom: 40px; }
  @media (min-width: 768px) { .tm-header { margin-bottom: 56px; } }

  .tm-eyebrow {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    font-weight: 500;
    color: var(--primary, #8B6914);
    margin-bottom: 14px;
  }
  .tm-eyebrow-line { height: 1px; width: 28px; background: var(--primary, #8B6914); flex-shrink: 0; }

  .tm-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.4rem, 7vw, 4.8rem);
    font-weight: 600;
    line-height: 1.0;
    color: var(--primary, #8B6914);
    margin: 0;
  }
  .tm-heading-outline {
    font-style: italic;
    font-weight: 300;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--primary, #8B6914);
  }

  /* ── Layout ── */
  .tm-layout {
    display: flex;
    flex-direction: column;
    gap: 0;
    max-width: 860px;
    margin: 0 auto;
  }
  @media (min-width: 768px) {
    .tm-layout { flex-direction: row; gap: 0; align-items: stretch; border: 1px solid rgba(0,0,0,0.08); }
  }

  /* ── Sidebar ── */
  .tm-sidebar {
    display: none;
    flex-direction: column;
    flex-shrink: 0;
    width: 200px;
    border-right: 1px solid rgba(0,0,0,0.08);
  }
  @media (min-width: 768px) { .tm-sidebar { display: flex; } }

  .tm-sb-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 16px 14px;
    border: none;
    background: transparent;
    cursor: pointer;
    text-align: left;
    position: relative;
    border-bottom: 1px solid rgba(0,0,0,0.06);
    transition: background .2s;
    -webkit-tap-highlight-color: transparent;
  }
  .tm-sb-item:last-child { border-bottom: none; }
  .tm-sb-item--active { background: color-mix(in srgb, var(--primary,#8B6914) 6%, transparent); }
  @media (hover: hover) { .tm-sb-item:not(.tm-sb-item--active):hover { background: rgba(0,0,0,0.03); } }

  .tm-sb-avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
    border: 1.5px solid transparent;
    transition: border-color .2s;
  }
  .tm-sb-item--active .tm-sb-avatar { border-color: var(--primary, #8B6914); }

  .tm-sb-info { flex: 1; min-width: 0; }
  .tm-sb-name {
    font-size: 11px;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tm-sb-loc {
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(0,0,0,0.4);
    margin: 2px 0 0;
  }

  .tm-sb-indicator {
    width: 3px;
    align-self: stretch;
    background: var(--primary, #8B6914);
    opacity: 0;
    flex-shrink: 0;
    transition: opacity .2s;
    position: absolute;
    right: 0; top: 0; bottom: 0;
  }
  .tm-sb-item--active .tm-sb-indicator { opacity: 1; }

  /* ── Card ── */
  .tm-card-wrap {
    position: relative;
    flex: 1;
    min-height: 280px;
  }
  @media (min-width: 768px) { .tm-card-wrap { min-height: 0; } }

  .tm-card {
    position: absolute;
    inset: 0;
    padding: 28px 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    opacity: 0;
    transform: translateY(12px);
    transition: opacity .45s ease, transform .45s ease;
    pointer-events: none;
  }
  @media (min-width: 640px) { .tm-card { padding: 36px 32px; } }
  .tm-card--active {
    opacity: 1;
    transform: none;
    pointer-events: auto;
    position: relative;
  }

  .tm-stars { display: flex; gap: 4px; }
  .tm-star { fill: #C9862b; color: #C9862b; }

  .tm-quote-mark {
    font-family: 'Cormorant Garamond', serif;
    font-size: 5rem;
    font-style: italic;
    font-weight: 600;
    color: var(--primary, #8B6914);
    opacity: 0.15;
    line-height: 0.6;
    margin-bottom: -8px;
    user-select: none;
  }

  .tm-content {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.1rem, 2.5vw, 1.35rem);
    font-style: italic;
    font-weight: 300;
    line-height: 1.65;
    color: rgba(0,0,0,0.75);
    margin: 0;
    flex: 1;
  }

  .tm-author {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-top: 16px;
    border-top: 1px solid rgba(0,0,0,0.08);
    flex-wrap: wrap;
  }

  .tm-avatar {
    width: 44px; height: 44px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--primary, #8B6914);
    flex-shrink: 0;
  }

  .tm-name {
    font-size: 13px;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0;
  }
  .tm-loc {
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(0,0,0,0.4);
    margin: 2px 0 0;
  }

  /* Progress bar */
  .tm-progress {
    flex: 1;
    height: 2px;
    background: rgba(0,0,0,0.08);
    min-width: 40px;
    overflow: hidden;
    align-self: center;
  }
  @keyframes tm-progress {
    from { width: 0%; }
    to   { width: 100%; }
  }
  .tm-progress-bar {
    height: 100%;
    background: var(--primary, #8B6914);
    animation: tm-progress ${AUTOPLAY_DELAY}ms linear forwards;
  }
  @media (prefers-reduced-motion: reduce) { .tm-progress-bar { animation: none; width: 100%; } }

  /* ── Bottom nav ── */
  .tm-nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-top: 28px;
  }

  .tm-nav-btn {
    width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    border: 1px solid color-mix(in srgb, var(--primary,#8B6914) 40%, transparent);
    background: transparent;
    color: var(--primary, #8B6914);
    cursor: pointer;
    transition: background .2s, color .2s;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  @media (hover: hover) {
    .tm-nav-btn:hover { background: var(--primary, #8B6914); color: #fff; }
  }

  .tm-dots { display: flex; gap: 6px; align-items: center; }
  .tm-dot {
    height: 3px; width: 20px;
    border-radius: 1.5px;
    background: color-mix(in srgb, var(--primary,#8B6914) 25%, transparent);
    border: none; padding: 0; cursor: pointer;
    transition: width .3s ease, background .3s ease;
    -webkit-tap-highlight-color: transparent;
    /* touch area */
    position: relative;
  }
  .tm-dot::after {
    content: '';
    position: absolute;
    inset: -8px -4px;
  }
  .tm-dot--active { width: 36px; background: var(--primary, #8B6914); }
`

 