import { Mail, Phone, MapPin } from "lucide-react"

const NAV_LINKS = [
  { href: "#about",     label: "About"     },
  { href: "#amenities", label: "Amenities" },
  { href: "#projects",  label: "Projects"  },
  { href: "#gallery",   label: "Gallery"   },
]

const RESOURCE_LINKS = [
  { href: "#why-choose-us", label: "Why Choose Us" },
  { href: "#testimonials",  label: "Testimonials"  },
  { href: "#contact",       label: "Contact"       },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="ft-footer">
      <style>{CSS}</style>

      {/* Top decorative line */}
      <div className="ft-top-bar" aria-hidden />

      <div className="ft-container">

        {/* ── MAIN GRID ── */}
        <div className="ft-grid">

          {/* Brand col */}
          <div className="ft-brand">
            <a href="#" className="ft-logo-wrap" aria-label="Mahalaxmi Infra home">
              <img src="/Malaxmi-Final-Logo.-2png.png" alt="Mahalaxmi Infra logo" className="ft-logo-img" width={72} height={72} />
            </a>
            <div className="ft-brand-text">
              <span className="ft-brand-name">Mahalaxmi Infra</span>
              <p className="ft-brand-desc">
                Delivering premium residential layouts with excellence, transparency, and innovation across Nagpur.
              </p>
              <span className="ft-rera">MAHA RERA NO. A50500037527</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="ft-col">
            <h4 className="ft-col-title">Navigation</h4>
            <ul className="ft-links">
              {NAV_LINKS.map(l => (
                <li key={l.href}>
                  <a href={l.href} className="ft-link">
                    <span className="ft-link-dash" aria-hidden>—</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="ft-col">
            <h4 className="ft-col-title">Resources</h4>
            <ul className="ft-links">
              {RESOURCE_LINKS.map(l => (
                <li key={l.href}>
                  <a href={l.href} className="ft-link">
                    <span className="ft-link-dash" aria-hidden>—</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="ft-col">
            <h4 className="ft-col-title">Contact</h4>
            <ul className="ft-contact-list">
              <li className="ft-contact-name">Liladhar Dhoke</li>
              <li>
                <a href="tel:+918600711157" className="ft-contact-item">
                  <Phone size={13} className="ft-contact-icon" aria-hidden />
                  <span>+91 8600711157</span>
                </a>
              </li>
              <li>
                <a href="mailto:liladhar.mahalaxmiinfra@gmail.com" className="ft-contact-item">
                  <Mail size={13} className="ft-contact-icon" aria-hidden />
                  <span>liladhar.mahalaxmiinfra@gmail.com</span>
                </a>
              </li>
              <li className="ft-contact-item ft-contact-addr">
                <MapPin size={13} className="ft-contact-icon" aria-hidden style={{ marginTop: 2, flexShrink: 0 }} />
                <span>Flat 103–104, Laxmivihar Apartment, Beside Hotel Airport Centre Point, Wardha Road, Somalwada, Nagpur – 440025</span>
              </li>
            </ul>
          </div>

        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="ft-bottom">
          <span className="ft-copy">© {year} Mahalaxmi Infra. All rights reserved.</span>
          <div className="ft-bottom-badges">
            <span className="ft-badge">NMRDA Approved</span>
            <span className="ft-badge-sep" aria-hidden>·</span>
            <span className="ft-badge">RERA Certified</span>
            <span className="ft-badge-sep" aria-hidden>·</span>
            <span className="ft-badge">ISO Certified</span>
          </div>
        </div>

      </div>
    </footer>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  /* ── Footer ── */
  .ft-footer {
    position: relative;
    background: var(--primary, #8B6914);
    font-family: 'Montserrat', sans-serif;
    overflow: hidden;
  }

  /* top accent line */
  .ft-top-bar {
    height: 3px;
    background: linear-gradient(90deg,
      transparent 0%,
      rgba(255,255,255,.15) 20%,
      rgba(255,255,255,.35) 50%,
      rgba(255,255,255,.15) 80%,
      transparent 100%
    );
  }

  /* Large watermark text */
  .ft-footer::before {
    content: 'Mahalaxmi';
    position: absolute;
    bottom: -20px;
    right: -20px;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(5rem, 18vw, 14rem);
    font-weight: 600;
    font-style: italic;
    color: rgba(255,255,255,.04);
    line-height: 1;
    pointer-events: none;
    user-select: none;
    white-space: nowrap;
  }

  /* ── Container ── */
  .ft-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 48px 16px 28px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .ft-container { padding: 56px 24px 32px; } }

  /* ── Main grid ── */
  .ft-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px 20px;
    margin-bottom: 40px;
  }
  @media (min-width: 768px) {
    .ft-grid {
      grid-template-columns: 2fr 1fr 1fr 2fr;
      gap: 0;
    }
  }

  /* ── Brand ── */
  .ft-brand {
    grid-column: 1 / -1;
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding-bottom: 28px;
    border-bottom: 1px solid rgba(255,255,255,.12);
    margin-bottom: 0;
  }
  @media (min-width: 768px) {
    .ft-brand {
      grid-column: auto;
      flex-direction: column;
      gap: 12px;
      padding-bottom: 0;
      border-bottom: none;
      padding-right: 32px;
      border-right: 1px solid rgba(255,255,255,.1);
    }
  }

  .ft-logo-wrap { display: block; flex-shrink: 0; }
  .ft-logo-img {
    width: 56px; height: 56px;
    object-fit: contain;
    display: block;
  }
  @media (min-width: 768px) { .ft-logo-img { width: 68px; height: 68px; } }

  .ft-brand-text { display: flex; flex-direction: column; gap: 8px; }

  .ft-brand-name {
    display: block;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.3rem;
    font-weight: 600;
    color: #fff;
    line-height: 1;
  }
  @media (min-width: 768px) { .ft-brand-name { font-size: 1.5rem; } }

  .ft-brand-desc {
    font-size: 11px;
    line-height: 1.65;
    color: rgba(255,255,255,.55);
    margin: 0;
    max-width: 240px;
  }

  .ft-rera {
    display: inline-block;
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(255,255,255,.4);
    border: 1px solid rgba(255,255,255,.15);
    padding: 3px 8px;
    font-weight: 500;
  }

  /* ── Column ── */
  .ft-col {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  @media (min-width: 768px) {
    .ft-col { padding: 0 24px; border-right: 1px solid rgba(255,255,255,.08); }
    .ft-col:last-child { border-right: none; padding-right: 0; }
  }

  .ft-col-title {
    font-size: 9px;
    letter-spacing: 3px;
    text-transform: uppercase;
    font-weight: 600;
    color: rgba(255,255,255,.9);
    margin: 0;
  }

  /* ── Links ── */
  .ft-links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }

  .ft-link {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: rgba(255,255,255,.5);
    text-decoration: none;
    transition: color .2s;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) { .ft-link:hover { color: #fff; } }
  @media (hover: hover) { .ft-link:hover .ft-link-dash { opacity: 1; } }

  .ft-link-dash {
    font-size: 10px;
    opacity: 0.3;
    transition: opacity .2s;
    flex-shrink: 0;
  }

  /* ── Contact ── */
  .ft-contact-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }

  .ft-contact-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.05rem;
    font-weight: 600;
    font-style: italic;
    color: rgba(255,255,255,.85);
    letter-spacing: .02em;
  }

  .ft-contact-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 11px;
    color: rgba(255,255,255,.5);
    text-decoration: none;
    line-height: 1.5;
    transition: color .2s;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) { a.ft-contact-item:hover { color: rgba(255,255,255,.9); } }
  .ft-contact-icon { color: rgba(255,255,255,.6); flex-shrink: 0; }
  .ft-contact-addr { align-items: flex-start; }

  /* ── Bottom bar ── */
  .ft-bottom {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 24px;
    border-top: 1px solid rgba(255,255,255,.1);
    align-items: flex-start;
  }
  @media (min-width: 640px) {
    .ft-bottom { flex-direction: row; align-items: center; justify-content: space-between; }
  }

  .ft-copy {
    font-size: 10px;
    letter-spacing: 1px;
    color: rgba(255,255,255,.35);
    text-transform: uppercase;
  }

  .ft-bottom-badges {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .ft-badge {
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(255,255,255,.4);
    font-weight: 500;
  }
  .ft-badge-sep { color: rgba(255,255,255,.2); font-size: 11px; }
`