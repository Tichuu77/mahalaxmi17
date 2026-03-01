"use client"

import { useState, useRef, useEffect, useMemo, memo, useCallback } from "react"
import { ArrowUpRight, MapPin, Phone } from "lucide-react"

// ── Types ──────────────────────────────────────────────────────
type Status = "completed" | "ongoing" | "upcoming"
type Project = {
  id: number
  title: string
  image: string
  description: string
  location: string
  status: Status
}

// ── Static data (outside component) ───────────────────────────
const projects: Project[] = [
  { id: 2,  title: "Mahalaxmi Nagar-31",   image: "/ongoingProject8.webp",   description: "Ready to move residential layout on Besa-Pipla Road, opposite Zudio & Croma. Prime location with up to 90% bank finance.",                          location: "MOUZA - BESA",         status: "ongoing"    },
  { id: 3,  title: "Mahalaxmi Nagar-39",   image: "/ongoingProject5.webp",   description: "New project on Katol Road, Fetri (Chicholi), touching Outer Ring Road. Fully developed NMRDA & RL sanctioned.",                                       location: "MOUZA - FETRI",        status: "ongoing"    },
  { id: 4,  title: "Mahalaxmi Nagar-41",   image: "/ongoingProject3.webp",   description: "Premium layout near Samruddhi Mahamarg with clubhouse & swimming pool. NMRDA + RL approved. Up to 90% finance.",                                        location: "MOUZA - GOMGAON",      status: "ongoing"    },
  { id: 5,  title: "Mahalaxmi Nagar-42",   image: "/ongoingProject2.webp",   description: "Well-connected plots near Jamtha, Wardha Road. NMRDA & RL sanctioned with excellent amenities.",                                                         location: "MOUZA - JAMTHA",       status: "ongoing"    },
  { id: 6,  title: "Mahalaxmi Nagar-43",   image: "/ongoingProject10.webp",  description: "Ready-to-move plots behind Royal Gondwana School, Shankarpur. Fully developed with 90% finance.",                                                        location: "MOUZA - SHANKARPUR",   status: "ongoing"    },
  { id: 7,  title: "Mahalaxmi Nagar-45",   image: "/project_M-45.webp",      description: "Premium plotted development near Samruddhi Mahamarg, close to AIIMS, IIM, MIHAN & D-Mart.",                                                              location: "MOUZA - SUMTHANA",     status: "ongoing"    },
  { id: 8,  title: "Mahalaxmi Nagar-46",   image: "/ongoingProject11.webp",  description: "Premium plotted development near Samruddhi Mahamarg, close to AIIMS, IIM, MIHAN & D-Mart.",                                                              location: "MOUZA - SUMTHANA",     status: "ongoing"    },
  { id: 11, title: "Mahalaxmi Nagar-47",   image: "/ongoingProject12.jpg",   description: "New launch behind Haldiram & AM Cinema on Koradi Road. NMRDA & RL approved with 90% finance.",                                                           location: "KORADI ROAD",          status: "ongoing"    },
  { id: 12, title: "Mahalaxmi Nagar-37",   image: "/completedProject1.webp", description: "NMRDA & RL sanctioned layout in Kotewada. 75–80% bank loan approved.",                                                                                    location: "MOUZA - KOTEWADA",     status: "completed"  },
  { id: 13, title: "Mahalaxmi Nagar-35",   image: "/completedProject2.webp", description: "Fully delivered premium layout with all amenities completed.",                                                                                             location: "MOUZA - KOTEWADA",     status: "completed"  },
  { id: 14, title: "Mahalaxmi Nagar-34",   image: "/completedProject3.webp", description: "Successfully delivered project with high appreciation value.",                                                                                             location: "MOUZA - BAHADURA",     status: "completed"  },
  { id: 15, title: "Mahalaxmi Nagar-48",   image: "/plotDef.avif",           description: "",                                                                                                                                                          location: "",                     status: "upcoming"   },
  { id: 16, title: "Mahalaxmi Nagar-49",   image: "/plotDef.avif",           description: "",                                                                                                                                                          location: "",                     status: "upcoming"   },
  { id: 17, title: "Mahalaxmi Nagar-50",   image: "/plotDef.avif",           description: "",                                                                                                                                                          location: "",                     status: "upcoming"   },
]

const TABS = [
  { value: "all",       label: "All",       num: projects.length },
  { value: "ongoing",   label: "Ongoing",   num: projects.filter(p => p.status === "ongoing").length },
  { value: "completed", label: "Completed", num: projects.filter(p => p.status === "completed").length },
  { value: "upcoming",  label: "Upcoming",  num: projects.filter(p => p.status === "upcoming").length },
] as const

const STATUS_META: Record<Status, { dot: string; label: string }> = {
  ongoing:   { dot: "#3B82F6", label: "Ongoing"   },
  completed: { dot: "#22C55E", label: "Completed" },
  upcoming:  { dot: "#C9862b", label: "Upcoming"  },
}

// ── Memoised card ──────────────────────────────────────────────
const ProjectCard = memo(({ project, idx }: { project: Project; idx: number }) => {
  const meta = STATUS_META[project.status]

  const handleWhatsApp = useCallback(() => {
    const msg = `Hi, I'm interested in "${project.title}"${project.location ? ` at ${project.location}` : ""}. Could you share more details?`
    window.open(`https://wa.me/918600711157?text=${encodeURIComponent(msg)}`, "_blank")
  }, [project.title, project.location])

  return (
    <article
      className="pj-card"
      style={{ animationDelay: `${idx * 55}ms` }}
    >
      {/* Image */}
      <div className="pj-img-wrap">
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          loading="lazy"
          width={400}
          height={260}
          className="pj-img"
        />
        <div className="pj-img-overlay" />

        {/* Status pill */}
        <span className="pj-status">
          <i className="pj-dot" style={{ background: meta.dot }} />
          {meta.label}
        </span>

        {/* Number */}
        <span className="pj-num">0{project.id > 9 ? project.id : "0" + project.id}</span>
      </div>

      {/* Body */}
      <div className="pj-body">
        <h3 className="pj-title">{project.title}</h3>

        {project.location && (
          <div className="pj-loc">
            <MapPin size={11} className="pj-loc-icon" aria-hidden />
            <span>{project.location}</span>
          </div>
        )}

        {project.description && (
          <p className="pj-desc">{project.description}</p>
        )}

        <div className="pj-footer">
          {project.description && (
            <div className="pj-tags">
              <span className="pj-tag pj-tag--gold">NMRDA</span>
              <span className="pj-tag pj-tag--green">Bank Finance</span>
            </div>
          )}
          <button onClick={handleWhatsApp} className="pj-cta" aria-label={`Contact us about ${project.title}`}>
            <Phone size={13} aria-hidden />
            <span>Enquire</span>
            <ArrowUpRight size={13} className="pj-cta-arrow" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  )
})
ProjectCard.displayName = "ProjectCard"

// ── Main component ─────────────────────────────────────────────
export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<"all" | Status>("all")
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

  const handleTab = useCallback((v: typeof activeTab) => setActiveTab(v), [])

  const filtered = useMemo(
    () => activeTab === "all" ? projects : projects.filter(p => p.status === activeTab),
    [activeTab]
  )

  return (
    <section ref={sectionRef} id="projects" className={`pj-section${visible ? " pj-visible" : ""}`}>
      <style>{CSS}</style>

      {/* BG geometry */}
      <div className="pj-bg" aria-hidden="true">
        <div className="pj-blob pj-blob-tl" />
        <div className="pj-blob pj-blob-br" />
        <svg className="pj-corner pj-corner-tl" width="64" height="64" viewBox="0 0 64 64">
          <path d="M0 64L0 0L64 0" fill="none" stroke="#30534A" strokeWidth="1" opacity=".15"/>
        </svg>
        <svg className="pj-corner pj-corner-br" width="64" height="64" viewBox="0 0 64 64">
          <path d="M64 0L64 64L0 64" fill="none" stroke="#C9862b" strokeWidth="1" opacity=".15"/>
        </svg>
      </div>

      <div className="pj-container">

        {/* ── HEADER ── */}
        <header className="pj-header pj-reveal">
          <div>
            <div className="pj-eyebrow">
              <div className="pj-eyebrow-line" />
              <span>Our Portfolio</span>
            </div>
            <h2 className="pj-heading">
              <em className="pj-heading-outline">Our</em>{" "}
              Projects
            </h2>
          </div>
          <p className="pj-subhead">
            Explore completed, ongoing and upcoming developments across Nagpur.
          </p>
        </header>

        {/* ── TABS ── */}
        <nav className="pj-tabs pj-reveal pj-reveal-d1" aria-label="Filter projects" role="tablist">
          {TABS.map(t => (
            <button
              key={t.value}
              role="tab"
              aria-selected={activeTab === t.value}
              className={`pj-tab${activeTab === t.value ? " pj-tab--active" : ""}`}
              onClick={() => handleTab(t.value)}
            >
              <span>{t.label}</span>
              <span className="pj-tab-count">{t.num}</span>
            </button>
          ))}
        </nav>

        {/* ── GRID ── */}
        {filtered.length > 0 ? (
          <div className="pj-grid" role="tabpanel">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} idx={i} />
            ))}
          </div>
        ) : (
          <div className="pj-empty">
            <span>🏗️</span>
            <p>No projects in this category yet.</p>
          </div>
        )}

        {/* ── STRIP ── */}
        <div className="pj-strip pj-reveal pj-reveal-d2">
          <span className="pj-strip-count">
            <strong>{filtered.length}</strong>
            {activeTab === "all" ? " Total Projects" : ` ${TABS.find(t => t.value === activeTab)?.label} Projects`}
          </span>
          <div className="pj-strip-dots">
            {(["ongoing","completed","upcoming"] as Status[]).map(s => (
              <span key={s} className="pj-strip-item">
                <i style={{ background: STATUS_META[s].dot }} className="pj-dot" />
                {STATUS_META[s].label}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  /* ── Section ── */
  .pj-section {
    position: relative;
    padding: 52px 0;
    background: #fff;
    overflow: hidden;
    contain: layout style;
    font-family: 'Montserrat', sans-serif;
  }
  @media (min-width: 768px) { .pj-section { padding: 88px 0; } }

  /* ── Reveal ── */
  .pj-reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
  .pj-reveal-d1 { transition-delay: .1s; }
  .pj-reveal-d2 { transition-delay: .2s; }
  .pj-visible .pj-reveal { opacity: 1; transform: none; }
  @media (prefers-reduced-motion: reduce) {
    .pj-reveal { opacity: 1 !important; transform: none !important; }
    .pj-card { animation: none !important; opacity: 1 !important; }
  }

  /* ── Background ── */
  .pj-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .pj-blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(72px);
  }
  .pj-blob-tl { top: -60px; left: -60px; width: 340px; height: 340px; background: rgba(48,83,74,.06); }
  .pj-blob-br { bottom: -60px; right: -60px; width: 300px; height: 300px; background: rgba(201,134,43,.07); }
  .pj-corner { position: absolute; }
  .pj-corner-tl { top: 16px; left: 16px; }
  .pj-corner-br { bottom: 16px; right: 16px; }

  /* ── Container ── */
  .pj-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .pj-container { padding: 0 24px; } }

  /* ── Header ── */
  .pj-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 36px;
  }
  @media (min-width: 768px) {
    .pj-header { flex-direction: row; align-items: flex-end; justify-content: space-between; margin-bottom: 48px; }
  }

  .pj-eyebrow {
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
  .pj-eyebrow-line { height: 1px; width: 28px; background: #C9862b; flex-shrink: 0; }

  .pj-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.2rem, 7vw, 4.4rem);
    font-weight: 600;
    line-height: 1.0;
    color: #30534A;
    margin: 0;
  }
  .pj-heading-outline {
    font-style: italic;
    font-weight: 300;
    color: transparent;
    -webkit-text-stroke: 1.5px #30534A;
  }

  .pj-subhead {
    font-size: 13px;
    line-height: 1.6;
    color: rgba(48,83,74,.55);
    max-width: 260px;
    margin: 0;
  }
  @media (min-width: 768px) { .pj-subhead { text-align: right; } }

  /* ── Tabs ── */
  .pj-tabs {
    display: flex;
    width: 100%;
    border: 1px solid rgba(48,83,74,.15);
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 32px;
  }
  @media (min-width: 480px) { .pj-tabs { width: auto; } }

  .pj-tab {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 0 12px;
    height: 44px;
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-weight: 500;
    font-family: 'Montserrat', sans-serif;
    cursor: pointer;
    border: none;
    outline: none;
    background: transparent;
    color: rgba(48,83,74,.5);
    transition: background .2s, color .2s;
    white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  @media (min-width: 480px) { .pj-tab { flex: none; padding: 0 18px; } }
  .pj-tab + .pj-tab { border-left: 1px solid rgba(48,83,74,.12); }
  .pj-tab--active { background: #30534A !important; color: #fff !important; }
  @media (hover: hover) {
    .pj-tab:not(.pj-tab--active):hover { background: rgba(48,83,74,.06); color: #30534A; }
  }

  .pj-tab-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    border-radius: 9px;
    font-size: 9px;
    font-weight: 600;
    background: rgba(201,134,43,.18);
    color: #C9862b;
  }
  .pj-tab--active .pj-tab-count { background: rgba(255,255,255,.2); color: #fff; }

  /* ── Grid ── */
  .pj-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  @media (min-width: 560px) { .pj-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .pj-grid { grid-template-columns: repeat(3, 1fr); gap: 20px; } }

  /* ── Card ── */
  @keyframes pj-up {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .pj-card {
    display: flex;
    flex-direction: column;
    border: 1px solid rgba(48,83,74,.12);
    background: #fff;
    overflow: hidden;
    animation: pj-up .5s ease both;
    transition: border-color .25s, box-shadow .25s;
  }
  @media (hover: hover) {
    .pj-card:hover {
      border-color: rgba(201,134,43,.45);
      box-shadow: 0 8px 32px rgba(48,83,74,.12);
    }
    .pj-card:hover .pj-img { transform: scale(1.06); }
    .pj-card:hover .pj-cta-arrow { transform: translate(2px,-2px); }
  }

  /* Image */
  .pj-img-wrap { position: relative; overflow: hidden; flex-shrink: 0; height: 200px; background: #eee; }
  @media (min-width: 768px) { .pj-img-wrap { height: 220px; } }

  .pj-img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; display: block; }
  .pj-img-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,.6) 0%, rgba(0,0,0,.15) 50%, transparent 100%);
  }

  .pj-status {
    position: absolute;
    top: 10px; right: 10px;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    background: rgba(0,0,0,.55);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border: 1px solid rgba(255,255,255,.12);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #fff;
    font-family: 'Montserrat', sans-serif;
  }

  .pj-dot {
    display: block;
    width: 6px; height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
    font-style: normal;
  }

  .pj-num {
    position: absolute;
    bottom: 10px; left: 12px;
    font-family: 'Cormorant Garamond', serif;
    font-size: 2rem;
    font-weight: 600;
    color: rgba(255,255,255,.18);
    line-height: 1;
    letter-spacing: -1px;
    user-select: none;
  }

  /* Body */
  .pj-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
  @media (min-width: 640px) { .pj-body { padding: 20px; } }

  .pj-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.25rem;
    font-weight: 600;
    color: #30534A;
    margin: 0;
    line-height: 1.15;
    transition: color .2s;
  }
  @media (hover: hover) { .pj-card:hover .pj-title { color: #C9862b; } }

  .pj-loc {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(48,83,74,.5);
    font-weight: 500;
  }
  .pj-loc-icon { color: #C9862b; flex-shrink: 0; }

  .pj-desc {
    font-size: 12px;
    line-height: 1.6;
    color: rgba(48,83,74,.58);
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Footer */
  .pj-footer {
    margin-top: auto;
    padding-top: 12px;
    border-top: 1px solid rgba(48,83,74,.08);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
  }

  .pj-tags { display: flex; gap: 5px; flex-wrap: wrap; }
  .pj-tag {
    padding: 2px 8px;
    font-size: 8px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    border: 1px solid;
  }
  .pj-tag--gold { color: #C9862b; border-color: rgba(201,134,43,.35); background: rgba(201,134,43,.08); }
  .pj-tag--green { color: #22C55E; border-color: rgba(34,197,94,.3); background: rgba(34,197,94,.07); }

  .pj-cta {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 14px;
    background: #30534A;
    color: #fff;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-family: 'Montserrat', sans-serif;
    border: none;
    cursor: pointer;
    transition: background .2s;
    white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    min-height: 36px;
  }
  @media (hover: hover) { .pj-cta:hover { background: #C9862b; } }
  .pj-cta-arrow { transition: transform .25s ease; }

  /* Empty state */
  .pj-empty {
    text-align: center;
    padding: 64px 0;
    color: rgba(48,83,74,.5);
  }
  .pj-empty span { font-size: 3rem; display: block; margin-bottom: 12px; }
  .pj-empty p { font-size: 14px; }

  /* Strip */
  .pj-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 32px;
    padding-top: 20px;
    border-top: 1px solid rgba(48,83,74,.1);
  }

  .pj-strip-count {
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: rgba(48,83,74,.45);
  }
  .pj-strip-count strong {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.6rem;
    font-weight: 600;
    color: #30534A;
    margin-right: 4px;
    vertical-align: middle;
  }

  .pj-strip-dots { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
  .pj-strip-item {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(48,83,74,.45);
  }
`