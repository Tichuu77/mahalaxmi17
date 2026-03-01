"use client"

import { useEffect, useState, useRef } from "react"
import { Award, Users, Building2, CheckCircle2, TrendingUp, Shield } from "lucide-react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState({ projects: 0, clients: 0, years: 0, sqft: 0 })
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            animateCounters()
          }
        })
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    const targets = { projects: 70, clients: 17000, years: 13, sqft: 500 }
    const duration = 2000
    const steps = 60
    const increment = duration / steps
    let current = { projects: 0, clients: 0, years: 0, sqft: 0 }
    const timer = setInterval(() => {
      current.projects = Math.min(current.projects + targets.projects / steps, targets.projects)
      current.clients = Math.min(current.clients + targets.clients / steps, targets.clients)
      current.years = Math.min(current.years + targets.years / steps, targets.years)
      current.sqft = Math.min(current.sqft + targets.sqft / steps, targets.sqft)
      setCounters({
        projects: Math.floor(current.projects),
        clients: Math.floor(current.clients),
        years: Math.floor(current.years),
        sqft: Math.floor(current.sqft)
      })
      if (current.projects >= targets.projects && current.clients >= targets.clients && current.years >= targets.years && current.sqft >= targets.sqft) {
        clearInterval(timer)
        setCounters(targets)
      }
    }, increment)
  }

  const features = [
    { icon: Award, text: "Premium Materials" },
    { icon: Users, text: "Expert Craftsmanship" },
    { icon: Shield, text: "Quality Assurance" },
    { icon: CheckCircle2, text: "Timely Delivery" },
    { icon: TrendingUp, text: "Value Appreciation" },
    { icon: Building2, text: "Modern Architecture" }
  ]

  const stats = [
    { value: counters.projects, suffix: "+", label: "Projects", sub: "Completed" },
    { value: counters.clients, suffix: "+", label: "Families", sub: "Happy" },
    { value: counters.years, suffix: "+", label: "Years", sub: "Experience" },
    { value: counters.sqft, suffix: "K+", label: "Sq.Ft", sub: "Delivered" }
  ]

  return (
    <section ref={sectionRef} id="about" className="relative py-16 md:py-28 bg-background overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        .about-font-display { font-family: 'Cormorant Garamond', serif; }
        .about-font-body { font-family: 'Montserrat', sans-serif; }

        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          transform: rotate(180deg);
        }

        .stat-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--primary-rgb, rgba(180,140,80,0.08)), transparent);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .stat-card:hover::before { opacity: 1; }

        .img-clip {
          clip-path: polygon(0 0, 88% 0, 100% 12%, 100% 100%, 12% 100%, 0 88%);
        }

        .feature-pill {
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }
        .feature-pill:hover {
          border-color: var(--primary);
          transform: translateX(6px);
        }

        .diagonal-divider {
          position: absolute;
          right: -1px;
          top: 0;
          bottom: 0;
          width: 80px;
          background: var(--background);
          clip-path: polygon(100% 0, 100% 100%, 0 100%);
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(3deg); }
        }
        .float-anim { animation: float-slow 8s ease-in-out infinite; }
        .float-anim-delay { animation: float-slow 10s ease-in-out infinite 2s; }

        @keyframes line-grow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .line-animate {
          transform-origin: left;
          animation: line-grow 1.2s ease forwards;
        }

        .reveal-up {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-left {
          opacity: 0;
          transform: translateX(-50px);
          transition: all 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-left.visible {
          opacity: 1;
          transform: translateX(0);
        }
        .reveal-right {
          opacity: 0;
          transform: translateX(50px);
          transition: all 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-right.visible {
          opacity: 1;
          transform: translateX(0);
        }
        .delay-1 { transition-delay: 0.1s; }
        .delay-2 { transition-delay: 0.2s; }
        .delay-3 { transition-delay: 0.3s; }
        .delay-4 { transition-delay: 0.4s; }
        .delay-5 { transition-delay: 0.5s; }
        .delay-6 { transition-delay: 0.6s; }
      `}</style>

      {/* Decorative geometry */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="float-anim absolute top-16 right-[10%] w-40 h-40 rounded-full border border-primary/10 opacity-40" />
        <div className="float-anim-delay absolute bottom-20 left-[5%] w-64 h-64 rounded-full border border-primary/8 opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/3 blur-3xl" />
        {/* Corner ornament top-left */}
        <svg className="absolute top-8 left-8 opacity-20" width="60" height="60" viewBox="0 0 60 60">
          <path d="M0 60 L0 0 L60 0" fill="none" stroke="var(--primary, #8B6914)" strokeWidth="1.5"/>
          <path d="M10 60 L10 10 L60 10" fill="none" stroke="var(--primary, #8B6914)" strokeWidth="0.8" opacity="0.5"/>
        </svg>
        {/* Corner ornament bottom-right */}
        <svg className="absolute bottom-8 right-8 opacity-20" width="60" height="60" viewBox="0 0 60 60">
          <path d="M60 0 L60 60 L0 60" fill="none" stroke="var(--primary, #8B6914)" strokeWidth="1.5"/>
          <path d="M50 0 L50 50 L0 50" fill="none" stroke="var(--primary, #8B6914)" strokeWidth="0.8" opacity="0.5"/>
        </svg>
      </div>

      <div className="about-font-body max-w-[90%] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── HEADER ── */}
        <div className={`reveal-up ${isVisible ? "visible" : ""} mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6`}>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-primary line-animate" />
              <span className="text-primary text-xs uppercase tracking-[4px] font-medium">Our Story</span>
            </div>
            <h2 className="about-font-display text-4xl md:text-6xl lg:text-7xl font-light text-primary leading-[1.05]">
              Where Luxury<br />
              <em className="text-transparent" style={{ WebkitTextStroke: "1.5px var(--primary, #8B6914)" }}>Meets</em>{" "}
              <span className="font-semibold">Craft</span>
            </h2>
          </div>
          <p className="text-black/70 text-sm md:text-base max-w-xs leading-relaxed md:text-right">
            Architectural landmarks blending luxury, sustainability & innovation in the heart of Nagpur.
          </p>
        </div>

        {/* ── MAIN GRID ── */}
        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 mb-16 md:mb-24 items-start">

          {/* Left: Image Column */}
          <div className={`reveal-left ${isVisible ? "visible" : ""} lg:col-span-5 relative`}>
            {/* RERA badge - floats outside image */}
            <div className="absolute -top-4 -right-4 z-20 bg-primary text-white px-4 py-2 text-xs font-semibold tracking-widest uppercase shadow-xl">
              RERA Approved
            </div>
            <div className="img-clip overflow-hidden w-full h-[320px] md:h-[480px] lg:h-[540px]">
              <img
                src="/aboutUs.webp"
                alt="Mahalaxmi Infra Premium Projects"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            {/* Vertical label */}
            <div className="absolute -left-6 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-2">
              <span className="vertical-text text-primary/40 text-[10px] tracking-[6px] uppercase font-medium">
                Since 2012
              </span>
              <div className="w-px h-24 bg-primary/20" />
            </div>
          </div>

          {/* Right: Content Column */}
          <div className={`reveal-right ${isVisible ? "visible" : ""} lg:col-span-7 flex flex-col gap-8`}>

            {/* Body text with left border accent */}
            <div className="border-l-2 border-primary/30 pl-6">
              <p className="about-font-display text-xl md:text-2xl text-black font-light italic leading-relaxed mb-3">
                "Building not just structures, but{" "}
                <span className="text-primary not-italic font-semibold">thriving communities</span>{" "}
                where families create lasting memories."
              </p>
              <p className="text-black/65 text-sm md:text-base leading-relaxed">
                With over a decade of excellence, Mahalaxmi Infra delivers architectural landmarks that redefine premium living in Nagpur — every detail engineered for those who demand the exceptional.
              </p>
            </div>

            {/* Features — horizontal pill list */}
            <div className="grid grid-cols-2 gap-2">
              {features.map((feature, idx) => {
                const Icon = feature.icon
                return (
                  <div
                    key={idx}
                    className="feature-pill flex items-center gap-3 px-4 py-3 rounded-sm bg-primary/5"
                    style={{ transitionDelay: `${idx * 60}ms` }}
                  >
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-primary" />
                    </div>
                    <span className="text-black/80 text-xs font-medium tracking-wide">{feature.text}</span>
                  </div>
                )
              })}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-2 md:gap-4 pt-4 border-t border-primary/15">
              {stats.map((stat, idx) => (
                <div key={idx} className={`stat-card relative text-center p-3 rounded-sm hover:bg-primary/5 transition-colors duration-300 delay-${idx + 2}`}>
                  <div className="about-font-display text-3xl md:text-4xl font-semibold text-primary leading-none mb-1">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-black/40 text-[9px] uppercase tracking-widest">{stat.sub}</div>
                  <div className="text-black/70 text-[11px] font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex items-center gap-6">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-white text-sm font-medium tracking-widest uppercase overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/30"
              >
                <span className="relative z-10">Explore Projects</span>
                <svg className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
              </a>
              <div className="flex items-center gap-2 text-black/50 text-xs">
                <div className="w-8 h-px bg-primary/40" />
                <span className="tracking-widest uppercase">RERA · NMRDA · ISO</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── TRUST STRIP ── */}
        <div className={`reveal-up delay-6 ${isVisible ? "visible" : ""} border-t border-primary/15 pt-8 flex flex-wrap justify-center gap-8 md:gap-16`}>
          {[
            { icon: Shield, label: "NMRDA Sanctioned" },
            { icon: CheckCircle2, label: "RERA Approved" },
            { icon: Award, label: "ISO Certified" }
          ].map(({ icon: Icon, label }, i) => (
            <div key={i} className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Icon size={14} className="text-primary" />
              </div>
              <span className="text-black/60 text-xs tracking-widest uppercase font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}