"use client"

import { useEffect, useState, useCallback } from "react"
import { ArrowRight, MapPin, Award } from "lucide-react"

const STATS = [
  { value: "70+",  label: "Projects"       },
  { value: "17K+", label: "Happy Families"  },
  { value: "13+",  label: "Years Experience"},
] as const

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => { setLoaded(true) }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }, [])

  return (
    <section className="hr-section" aria-label="Hero">
      <style>{CSS}</style>

      {/* ── VIDEO BG ── */}
      <div className="hr-bg" aria-hidden>
        <div className="hr-fallback" />
        <video
          className="hr-video"
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="/aboutUs.webp"
        >
          <source
            src={`https://res.cloudinary.com/dxujnm2sl/video/upload/q_auto,f_auto/Mahalaxmi_1_1_v6khvx.mp4`}
            type="video/mp4"
          />
        </video>
        <div className="hr-overlay" />
      </div>

      {/* ── CONTENT ── */}
      <div className="hr-content">
        <div className={`hr-inner${loaded ? " hr-loaded" : ""}`}>

          {/* Eyebrow */}
          <div className="hr-eyebrow hr-a hr-d0">
            <div className="hr-line" />
            <Award size={12} aria-hidden />
            <span>NMRDA · RERA Approved</span>
            <Award size={12} aria-hidden />
            <div className="hr-line" />
          </div>

          {/* Heading */}
          <h1 className="hr-h1 hr-a hr-d1">
            Your Dream Plot<br />
            <em className="hr-outline">Awaits</em>{" "}
            <span className="hr-gold">in Nagpur</span>
          </h1>

          {/* Subtitle */}
          <p className="hr-sub hr-a hr-d2">
            Premium residential &amp; commercial plots across Nagpur's most sought-after locations.
          </p>

          {/* Location */}
          <div className="hr-loc hr-a hr-d3">
            <MapPin size={12} className="hr-loc-pin" aria-hidden />
            <span>Besa · Wardha Road · Katol Road · Koradi Road · Samruddhi Circle &amp; more</span>
          </div>

          {/* CTAs */}
          <div className="hr-ctas hr-a hr-d4">
            <button className="hr-cta hr-cta-primary" onClick={() => scrollTo("contact")}>
              Contact Us <ArrowRight size={13} className="hr-arrow" aria-hidden />
            </button>
            <button className="hr-cta hr-cta-ghost" onClick={() => scrollTo("projects")}>
              View Projects
            </button>
          </div>

          {/* Stats */}
          <div className="hr-stats hr-a hr-d5">
            {STATS.map(s => (
              <div key={s.label} className="hr-stat">
                <span className="hr-stat-val">{s.value}</span>
                <span className="hr-stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Scroll dot */}
      <div className={`hr-scroll${loaded ? " hr-scroll-on" : ""}`} aria-hidden>
        <div className="hr-scroll-dot" />
      </div>
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  .hr-section {
    position: relative;
    min-height: 100svh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    font-family: 'Montserrat', sans-serif;
  }

  /* ── BG ── */
  .hr-bg { position: absolute; inset: 0; z-index: 0; }
  .hr-fallback {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, #1f3530 0%, #30534A 100%);
  }
  .hr-video {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    object-fit: cover;
    filter: brightness(.8);
  }
  .hr-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,.6) 0%, rgba(0,0,0,.35) 50%, rgba(0,0,0,.2) 100%);
  }

  /* ── Animations ── */
  .hr-a {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity .7s ease, transform .7s ease;
  }
  .hr-loaded .hr-a { opacity: 1; transform: none; }
  .hr-d0 { transition-delay: 0s;   }
  .hr-d1 { transition-delay: .1s;  }
  .hr-d2 { transition-delay: .2s;  }
  .hr-d3 { transition-delay: .3s;  }
  .hr-d4 { transition-delay: .4s;  }
  .hr-d5 { transition-delay: .5s;  }
  @media (prefers-reduced-motion: reduce) {
    .hr-a { opacity: 1 !important; transform: none !important; }
    .hr-scroll-dot { animation: none !important; }
  }

  /* ── Content ── */
  .hr-content {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    padding: 100px 20px 80px;
  }
  @media (min-width: 640px) { .hr-content { padding: 120px 32px 100px; } }

  .hr-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    text-align: center;
  }

  /* Eyebrow */
  .hr-eyebrow {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 9px;
    letter-spacing: 3px;
    text-transform: uppercase;
    font-weight: 600;
    color: rgba(255,255,255,.65);
  }
  .hr-eyebrow svg { color: #C9862b; }
  .hr-line { height: 1px; width: 16px; background: rgba(255,255,255,.25); flex-shrink: 0; }

  /* H1 */
  .hr-h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.8rem, 10vw, 6.5rem);
    font-weight: 300;
    line-height: 1.0;
    color: #fff;
    margin: 0;
  }
  .hr-outline {
    font-style: italic;
    color: transparent;
    -webkit-text-stroke: 1.5px rgba(255,255,255,.9);
  }
  .hr-gold { font-weight: 600; color: #C9862b; }

  /* Subtitle */
  .hr-sub {
    font-size: clamp(.85rem, 2.2vw, 1.05rem);
    color: rgba(255,255,255,.7);
    margin: 0;
    max-width: 480px;
    line-height: 1.6;
  }

  /* Location */
  .hr-loc {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    background: rgba(0,0,0,.28);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,.1);
    padding: 10px 16px;
    font-size: 11px;
    color: rgba(255,255,255,.65);
    max-width: 540px;
    line-height: 1.55;
    text-align: left;
  }
  .hr-loc-pin { color: #C9862b; flex-shrink: 0; margin-top: 2px; }

  /* CTAs */
  .hr-ctas { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
  .hr-cta {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 13px 26px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-family: 'Montserrat', sans-serif;
    border: none;
    cursor: pointer;
    min-height: 48px;
    white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition: opacity .2s;
  }
  .hr-cta-primary { background: #C9862b; color: #fff; }
  .hr-cta-ghost { background: transparent; color: #fff; border: 1px solid rgba(255,255,255,.35); }
  @media (hover: hover) {
    .hr-cta-primary:hover { opacity: .85; }
    .hr-cta-ghost:hover { border-color: #C9862b; color: #C9862b; }
    .hr-cta:hover .hr-arrow { transform: translateX(3px); }
  }
  .hr-arrow { transition: transform .25s ease; }

  /* Stats */
  .hr-stats {
    display: flex;
    background: rgba(0,0,0,.28);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,.12);
    overflow: hidden;
    margin-top: 4px;
    width: 100%;
    max-width: 420px;
  }
  .hr-stat {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 14px 8px;
    position: relative;
  }
  .hr-stat + .hr-stat::before {
    content: '';
    position: absolute; left: 0; top: 18%; bottom: 18%;
    width: 1px;
    background: rgba(255,255,255,.12);
  }
  .hr-stat-val {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.5rem, 5vw, 2.2rem);
    font-weight: 600;
    color: #C9862b;
    line-height: 1;
    margin-bottom: 3px;
  }
  .hr-stat-lbl {
    font-size: 8px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(255,255,255,.55);
  }

  /* Scroll indicator */
  .hr-scroll {
    position: absolute;
    bottom: 24px; left: 50%;
    transform: translateX(-50%);
    z-index: 3;
    width: 22px; height: 38px;
    border: 1.5px solid rgba(201,134,43,.5);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 5px;
    opacity: 0;
    transition: opacity .7s ease .6s;
  }
  .hr-scroll-on { opacity: 1; }
  @keyframes hr-dot {
    0%  { transform: translateY(0);    opacity: 1; }
    75% { transform: translateY(13px); opacity: 0; }
    100%{ transform: translateY(0);    opacity: 0; }
  }
  .hr-scroll-dot {
    width: 4px; height: 4px;
    border-radius: 50%;
    background: #C9862b;
    animation: hr-dot 2s ease-in-out infinite;
  }
`