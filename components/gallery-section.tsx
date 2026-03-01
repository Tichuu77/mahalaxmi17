"use client"

import { useEffect, useState, useRef, useCallback, memo } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

// ── Static data ────────────────────────────────────────────────
const galleryItems = [
  { id: 1,  src: "/gallery1.jpg",  alt: "Morning View",      category: "Exterior"   },
  { id: 2,  src: "/gallery2.jpg",  alt: "Maintained Square", category: "Amenities"  },
  { id: 3,  src: "/gallery3.jpg",  alt: "Grand Entrance",    category: "Exterior"   },
  { id: 4,  src: "/gallery4.jpg",  alt: "Tree Canopy",       category: "Landscape"  },
  { id: 5,  src: "/gallery5.jpg",  alt: "Night View",        category: "Exterior"   },
  { id: 6,  src: "/gallery6.jpg",  alt: "Cozy Living",       category: "Interior"   },
  { id: 7,  src: "/gallery7.jpg",  alt: "Designer Interiors",category: "Interior"   },
  { id: 8,  src: "/gallery8.jpg",  alt: "Premium Amenities", category: "Amenities"  },
  { id: 9,  src: "/gallery9.jpg",  alt: "Swimming Pool",     category: "Amenities"  },
  { id: 10, src: "/gallery10.jpg", alt: "Evening View",      category: "Exterior"   },
  { id: 11, src: "/gallery11.jpg", alt: "Playground",        category: "Amenities"  },
  { id: 12, src: "/gallery12.jpg", alt: "Aerial View",       category: "Exterior"   },
] as const

type Item = typeof galleryItems[number]

// Desktop grid layout config — define once, never re-created
const LAYOUT: { col: string; row: string }[] = [
  { col: "gl-c-6", row: "gl-r-2" }, // 0 — hero
  { col: "gl-c-3", row: "gl-r-2" }, // 1 — tall
  { col: "gl-c-3", row: "gl-r-1" }, // 2
  { col: "gl-c-3", row: "gl-r-1" }, // 3
  { col: "gl-c-6", row: "gl-r-1" }, // 4 — wide
  { col: "gl-c-3", row: "gl-r-1" }, // 5
  { col: "gl-c-3", row: "gl-r-1" }, // 6
  { col: "gl-c-3", row: "gl-r-1" }, // 7
  { col: "gl-c-3", row: "gl-r-1" }, // 8
  { col: "gl-c-4", row: "gl-r-1" }, // 9
  { col: "gl-c-4", row: "gl-r-1" }, // 10
  { col: "gl-c-4", row: "gl-r-1" }, // 11
]

// ── Lightbox ───────────────────────────────────────────────────
const Lightbox = memo(({ id, onClose }: { id: number; onClose: () => void }) => {
  const idx = galleryItems.findIndex(i => i.id === id)
  const [cur, setCur] = useState(idx)

  const prev = useCallback(() => setCur(c => (c - 1 + galleryItems.length) % galleryItems.length), [])
  const next = useCallback(() => setCur(c => (c + 1) % galleryItems.length), [])

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next()
      else if (e.key === "ArrowLeft") prev()
      else if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", fn)
    return () => window.removeEventListener("keydown", fn)
  }, [next, prev, onClose])

  const item = galleryItems[cur]

  return (
    <div className="gl-lb-backdrop" onClick={onClose} role="dialog" aria-modal aria-label="Image viewer">
      <div className="gl-lb-inner" onClick={e => e.stopPropagation()}>
        {/* Image */}
        <img src={item.src} alt={item.alt} className="gl-lb-img" />

        {/* Info bar */}
        <div className="gl-lb-bar">
          <div>
            <p className="gl-lb-title">{item.alt}</p>
            <span className="gl-lb-cat">{item.category}</span>
          </div>
          <span className="gl-lb-counter">{cur + 1} / {galleryItems.length}</span>
        </div>

        {/* Nav */}
        <button onClick={prev} className="gl-lb-nav gl-lb-nav-l" aria-label="Previous">
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} className="gl-lb-nav gl-lb-nav-r" aria-label="Next">
          <ChevronRight size={20} />
        </button>

        {/* Close */}
        <button onClick={onClose} className="gl-lb-close" aria-label="Close">
          <X size={18} />
        </button>
      </div>
    </div>
  )
})
Lightbox.displayName = "Lightbox"

// ── Gallery tile ───────────────────────────────────────────────
const Tile = memo(({ item, layout, onClick }: { item: Item; layout: typeof LAYOUT[number]; onClick: (id: number) => void }) => (
  <div
    className={`gl-tile ${layout.col} ${layout.row}`}
    onClick={() => onClick(item.id)}
    role="button"
    tabIndex={0}
    aria-label={`View ${item.alt}`}
    onKeyDown={e => e.key === "Enter" && onClick(item.id)}
  >
    <img src={item.src} alt={item.alt} loading="lazy" width={600} height={400} className="gl-tile-img" />
    <div className="gl-tile-overlay" />
    <div className="gl-tile-info">
      <span className="gl-tile-cat">{item.category}</span>
      <p className="gl-tile-title">{item.alt}</p>
    </div>
    <div className="gl-tile-zoom" aria-hidden>+</div>
  </div>
))
Tile.displayName = "Tile"

// ── Main component ─────────────────────────────────────────────
export function GallerySection() {
  const [lightboxId, setLightboxId] = useState<number | null>(null)
  const [slide, setSlide] = useState(0)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !animated.current) { setVisible(true); animated.current = true } },
      { threshold: 0.08, rootMargin: "80px" }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const openLightbox = useCallback((id: number) => setLightboxId(id), [])
  const closeLightbox = useCallback(() => setLightboxId(null), [])
  const prevSlide = useCallback(() => setSlide(s => (s - 1 + galleryItems.length) % galleryItems.length), [])
  const nextSlide = useCallback(() => setSlide(s => (s + 1) % galleryItems.length), [])

  return (
    <section ref={sectionRef} id="gallery" className={`gl-section${visible ? " gl-visible" : ""}`}>
      <style>{CSS}</style>

      {/* BG */}
      <div className="gl-bg" aria-hidden>
        <div className="gl-blob gl-blob-tr" />
        <div className="gl-blob gl-blob-bl" />
        <svg className="gl-corner gl-corner-tl" width="56" height="56" viewBox="0 0 56 56">
          <path d="M0 56L0 0L56 0" fill="none" stroke="#30534A" strokeWidth="1" opacity=".15"/>
        </svg>
        <svg className="gl-corner gl-corner-br" width="56" height="56" viewBox="0 0 56 56">
          <path d="M56 0L56 56L0 56" fill="none" stroke="#C9862b" strokeWidth="1" opacity=".15"/>
        </svg>
      </div>

      <div className="gl-container">

        {/* ── HEADER ── */}
        <header className="gl-header gl-reveal">
          <div>
            <div className="gl-eyebrow">
              <div className="gl-eyebrow-line" />
              <span>Visual Showcase</span>
            </div>
            <h2 className="gl-heading">
              <em className="gl-heading-outline">Visual</em>{" "}
              Inspiration
            </h2>
          </div>
          <p className="gl-subhead">
            A curated glimpse into the spaces, landscapes and amenities that define our projects.
          </p>
        </header>

        {/* ── MOBILE SLIDER ── */}
        <div className="gl-slider gl-reveal gl-reveal-d1">
          <div className="gl-slider-track-wrap">
            <div className="gl-slider-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
              {galleryItems.map(item => (
                <div key={item.id} className="gl-slide" onClick={() => openLightbox(item.id)}>
                  <img src={item.src} alt={item.alt} loading="lazy" width={600} height={320} className="gl-slide-img" />
                  <div className="gl-slide-overlay" />
                  <div className="gl-slide-info">
                    <span className="gl-tile-cat">{item.category}</span>
                    <p className="gl-slide-title">{item.alt}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={prevSlide} className="gl-sl-btn gl-sl-btn-l" aria-label="Previous">
              <ChevronLeft size={18} />
            </button>
            <button onClick={nextSlide} className="gl-sl-btn gl-sl-btn-r" aria-label="Next">
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dots */}
          <div className="gl-dots" role="tablist">
            {galleryItems.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={slide === i}
                aria-label={`Slide ${i + 1}`}
                className={`gl-dot${slide === i ? " gl-dot--active" : ""}`}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
        </div>

        {/* ── DESKTOP MASONRY ── */}
        <div className="gl-grid gl-reveal gl-reveal-d1">
          {galleryItems.map((item, i) => (
            <Tile key={item.id} item={item} layout={LAYOUT[i]} onClick={openLightbox} />
          ))}
        </div>

        {/* ── STRIP ── */}
        <div className="gl-strip gl-reveal gl-reveal-d2">
          <span className="gl-strip-count">
            <strong>{galleryItems.length}</strong> Photos
          </span>
          <span className="gl-strip-hint">Click any image to view full size · Use ← → keys to navigate</span>
        </div>

      </div>

      {lightboxId !== null && <Lightbox id={lightboxId} onClose={closeLightbox} />}
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  /* ── Section ── */
  .gl-section {
    position: relative;
    padding: 52px 0;
    background: #fff;
    overflow: hidden;
    contain: layout style;
    font-family: 'Montserrat', sans-serif;
  }
  @media (min-width: 768px) { .gl-section { padding: 88px 0; } }

  /* ── Reveal ── */
  .gl-reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
  .gl-reveal-d1 { transition-delay: .12s; }
  .gl-reveal-d2 { transition-delay: .22s; }
  .gl-visible .gl-reveal { opacity: 1; transform: none; }
  @media (prefers-reduced-motion: reduce) {
    .gl-reveal { opacity: 1 !important; transform: none !important; }
    .gl-tile-img { transition: none !important; }
  }

  /* ── BG ── */
  .gl-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .gl-blob { position: absolute; border-radius: 50%; filter: blur(72px); }
  .gl-blob-tr { top: -40px; right: -40px; width: 320px; height: 320px; background: rgba(201,134,43,.07); }
  .gl-blob-bl { bottom: -40px; left: -40px; width: 280px; height: 280px; background: rgba(48,83,74,.06); }
  .gl-corner { position: absolute; }
  .gl-corner-tl { top: 16px; left: 16px; }
  .gl-corner-br { bottom: 16px; right: 16px; }

  /* ── Container ── */
  .gl-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .gl-container { padding: 0 24px; } }

  /* ── Header ── */
  .gl-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 36px;
  }
  @media (min-width: 768px) {
    .gl-header { flex-direction: row; align-items: flex-end; justify-content: space-between; margin-bottom: 48px; }
  }

  .gl-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    font-weight: 500;
    color: #30534A;
  }
  .gl-eyebrow-line { height: 1px; width: 28px; background: #C9862b; flex-shrink: 0; }

  .gl-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.2rem, 7vw, 4.4rem);
    font-weight: 600;
    line-height: 1.0;
    color: #30534A;
    margin: 0;
  }
  .gl-heading-outline {
    font-style: italic;
    font-weight: 300;
    color: transparent;
    -webkit-text-stroke: 1.5px #30534A;
  }

  .gl-subhead {
    font-size: 13px;
    line-height: 1.6;
    color: rgba(48,83,74,.5);
    max-width: 260px;
    margin: 0;
  }
  @media (min-width: 768px) { .gl-subhead { text-align: right; } }

  /* ── Mobile Slider ── */
  .gl-slider { display: block; margin-bottom: 0; }
  @media (min-width: 768px) { .gl-slider { display: none; } }

  .gl-slider-track-wrap {
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(48,83,74,.12);
    height: 280px;
  }
  @media (min-width: 480px) { .gl-slider-track-wrap { height: 320px; } }

  .gl-slider-track {
    display: flex;
    height: 100%;
    transition: transform .45s cubic-bezier(0.22,1,0.36,1);
    will-change: transform;
  }

  .gl-slide {
    min-width: 100%;
    position: relative;
    cursor: pointer;
    overflow: hidden;
  }
  .gl-slide-img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .gl-slide-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,.7) 0%, rgba(0,0,0,.15) 55%, transparent 100%);
  }
  .gl-slide-info {
    position: absolute;
    bottom: 14px; left: 14px; right: 14px;
  }
  .gl-slide-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.3rem;
    font-weight: 600;
    color: #fff;
    margin: 4px 0 0;
    line-height: 1.1;
  }

  .gl-sl-btn {
    position: absolute;
    top: 50%; transform: translateY(-50%);
    width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    background: rgba(48,83,74,.85);
    color: #fff;
    border: none; cursor: pointer;
    transition: background .2s;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    z-index: 2;
  }
  .gl-sl-btn-l { left: 0; }
  .gl-sl-btn-r { right: 0; }
  @media (hover: hover) { .gl-sl-btn:hover { background: #30534A; } }

  /* Dots */
  .gl-dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-top: 14px;
  }
  .gl-dot {
    height: 4px;
    width: 16px;
    border-radius: 2px;
    background: rgba(48,83,74,.2);
    border: none;
    cursor: pointer;
    padding: 0;
    transition: width .3s ease, background .3s ease;
    -webkit-tap-highlight-color: transparent;
    min-height: 20px; /* touch target via padding trick */
    min-width: 20px;
    position: relative;
  }
  .gl-dot::after {
    content: '';
    position: absolute;
    left: 50%; top: 50%;
    transform: translate(-50%,-50%);
    width: 100%; height: 4px;
    border-radius: 2px;
    background: inherit;
  }
  .gl-dot--active { width: 32px; background: #C9862b; }

  /* ── Desktop Grid ── */
  .gl-grid {
    display: none;
    grid-template-columns: repeat(12, 1fr);
    grid-auto-rows: 180px;
    gap: 4px;
  }
  @media (min-width: 768px) { .gl-grid { display: grid; gap: 5px; } }
  @media (min-width: 1024px) { .gl-grid { grid-auto-rows: 200px; gap: 6px; } }

  /* Column spans */
  .gl-c-3 { grid-column: span 3; }
  .gl-c-4 { grid-column: span 4; }
  .gl-c-6 { grid-column: span 6; }
  /* Row spans */
  .gl-r-1 { grid-row: span 1; }
  .gl-r-2 { grid-row: span 2; }

  /* ── Tile ── */
  .gl-tile {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    background: #eee;
    outline-offset: 2px;
  }
  .gl-tile:focus-visible { outline: 2px solid #C9862b; }

  .gl-tile-img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
    transition: transform .6s cubic-bezier(0.22,1,0.36,1);
  }
  @media (hover: hover) { .gl-tile:hover .gl-tile-img { transform: scale(1.07); } }

  .gl-tile-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,.65) 0%, rgba(0,0,0,.05) 60%, transparent 100%);
    transition: opacity .3s;
  }
  @media (hover: hover) { .gl-tile:hover .gl-tile-overlay { opacity: .85; } }

  .gl-tile-info {
    position: absolute;
    bottom: 10px; left: 10px; right: 10px;
  }
  @media (min-width: 1024px) { .gl-tile-info { bottom: 14px; left: 14px; right: 14px; } }

  .gl-tile-cat {
    display: inline-block;
    font-size: 8px;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-weight: 600;
    color: #C9862b;
    margin-bottom: 3px;
    background: rgba(0,0,0,.4);
    padding: 2px 6px;
  }

  .gl-tile-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1rem;
    font-weight: 600;
    color: #fff;
    margin: 0;
    line-height: 1.1;
    text-shadow: 0 1px 4px rgba(0,0,0,.5);
  }
  .gl-r-2 .gl-tile-title { font-size: 1.3rem; }

  .gl-tile-zoom {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%,-50%) scale(0);
    width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    background: rgba(201,134,43,.9);
    color: #fff;
    font-size: 1.4rem;
    font-weight: 300;
    transition: transform .3s cubic-bezier(0.22,1,0.36,1);
    pointer-events: none;
  }
  @media (hover: hover) { .gl-tile:hover .gl-tile-zoom { transform: translate(-50%,-50%) scale(1); } }

  /* ── Strip ── */
  .gl-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid rgba(48,83,74,.1);
  }

  .gl-strip-count {
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(48,83,74,.45);
  }
  .gl-strip-count strong {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.6rem;
    font-weight: 600;
    color: #30534A;
    margin-right: 4px;
    vertical-align: middle;
  }
  .gl-strip-hint {
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(48,83,74,.35);
    display: none;
  }
  @media (min-width: 768px) { .gl-strip-hint { display: block; } }

  /* ── Lightbox ── */
  .gl-lb-backdrop {
    position: fixed; inset: 0; z-index: 60;
    background: rgba(0,0,0,.96);
    display: flex; align-items: center; justify-content: center;
    padding: 16px;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }

  .gl-lb-inner {
    position: relative;
    max-width: 1000px;
    width: 100%;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
  }

  .gl-lb-img {
    width: 100%;
    max-height: 75vh;
    object-fit: contain;
    display: block;
    flex: 1;
  }

  .gl-lb-bar {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 14px;
    background: rgba(48,83,74,.9);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    margin-top: 2px;
  }

  .gl-lb-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem;
    font-weight: 600;
    color: #fff;
    margin: 0 0 2px;
    line-height: 1;
  }
  .gl-lb-cat {
    font-size: 9px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #C9862b;
    font-weight: 600;
  }
  .gl-lb-counter {
    font-size: 11px;
    letter-spacing: 2px;
    color: rgba(255,255,255,.5);
    flex-shrink: 0;
    align-self: center;
    font-family: 'Montserrat', sans-serif;
  }

  .gl-lb-nav {
    position: absolute;
    top: 50%;
    transform: translateY(calc(-50% - 24px));
    width: 44px; height: 44px;
    display: flex; align-items: center; justify-content: center;
    background: rgba(48,83,74,.8);
    color: #fff;
    border: none; cursor: pointer;
    transition: background .2s;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  .gl-lb-nav-l { left: 0; }
  .gl-lb-nav-r { right: 0; }
  @media (hover: hover) { .gl-lb-nav:hover { background: #C9862b; } }

  .gl-lb-close {
    position: absolute;
    top: 0; right: 0;
    width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    background: rgba(0,0,0,.6);
    color: #fff;
    border: none; cursor: pointer;
    transition: background .2s;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) { .gl-lb-close:hover { background: #C9862b; } }
`