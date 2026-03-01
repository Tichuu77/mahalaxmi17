"use client"

import { useState, useCallback } from "react"
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react"

type FormState = { name: string; email: string; subject: string; message: string }
type Status = "idle" | "success" | "error"

const INITIAL: FormState = { name: "", email: "", subject: "", message: "" }

const contactItems = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8600711157",
    sub: "Mon–Sat, 9am–6pm",
    href: "tel:+918600711157",
  },
  {
    icon: Mail,
    label: "Email",
    value: "liladhar.mahalaxmiinfra@gmail.com",
    sub: "Response within 24 hours",
    href: "mailto:liladhar.mahalaxmiinfra@gmail.com",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Flat 103–104, Laxmivihar Apartment, Beside Hotel Airport Centre Point, Wardha Road, Somalwada, Nagpur – 440025",
    sub: null,
    href: null,
  },
] as const

const FIELDS = [
  { id: "name",    label: "Full Name",      type: "text",  placeholder: "Your full name",       col: 1 },
  { id: "email",   label: "Email Address",  type: "email", placeholder: "your@email.com",        col: 1 },
  { id: "subject", label: "Subject",        type: "text",  placeholder: "How can we help?",      col: 2 },
] as const

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<Status>("idle")

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus("error"); setTimeout(() => setStatus("idle"), 3500); return
    }
    setSending(true)
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "3582cb02-f89e-44e7-9e8a-8e4cd2ac7619",
          ...form,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus("success"); setForm(INITIAL); setTimeout(() => setStatus("idle"), 5000)
      } else { setStatus("error"); setTimeout(() => setStatus("idle"), 3500) }
    } catch { setStatus("error"); setTimeout(() => setStatus("idle"), 3500) }
    finally { setSending(false) }
  }

  return (
    <section id="contact" className="ct-section">
      <style>{CSS}</style>

      {/* BG */}
      <div className="ct-bg" aria-hidden>
        <div className="ct-blob ct-blob-tr" />
        <div className="ct-blob ct-blob-bl" />
        <svg className="ct-corner ct-corner-tl" width="56" height="56" viewBox="0 0 56 56">
          <path d="M0 56L0 0L56 0" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
        <svg className="ct-corner ct-corner-br" width="56" height="56" viewBox="0 0 56 56">
          <path d="M56 0L56 56L0 56" fill="none" stroke="var(--primary,#8B6914)" strokeWidth="1" opacity=".15"/>
        </svg>
      </div>

      <div className="ct-container">

        {/* ── HEADER ── */}
        <header className="ct-header">
          <div>
            <div className="ct-eyebrow">
              <div className="ct-eyebrow-line" />
              <span>Get in Touch</span>
            </div>
            <h2 className="ct-heading">
              <em className="ct-heading-outline">Let's</em>{" "}
              <strong>Talk</strong>
            </h2>
          </div>
          <p className="ct-subhead">
            Ready to find your perfect plot? Our team is here to guide you through every step.
          </p>
        </header>

        {/* ── BODY GRID ── */}
        <div className="ct-grid">

          {/* LEFT — contact info */}
          <aside className="ct-info">
            {contactItems.map(item => {
              const Icon = item.icon
              const inner = (
                <div key={item.label} className="ct-info-card">
                  <div className="ct-info-icon">
                    <Icon size={16} strokeWidth={1.5} aria-hidden />
                  </div>
                  <div className="ct-info-body">
                    <span className="ct-info-label">{item.label}</span>
                    <p className="ct-info-value">{item.value}</p>
                    {item.sub && <span className="ct-info-sub">{item.sub}</span>}
                  </div>
                </div>
              )
              return item.href
                ? <a key={item.label} href={item.href} className="ct-info-link">{inner}</a>
                : <div key={item.label}>{inner}</div>
            })}

            {/* Trust row */}
            <div className="ct-trust">
              {["Quick Response", "Free Consultation", "RERA Approved"].map(t => (
                <div key={t} className="ct-trust-item">
                  <CheckCircle size={12} className="ct-trust-icon" aria-hidden />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </aside>

          {/* RIGHT — form */}
          <div className="ct-form-wrap">
            {status === "success" ? (
              <div className="ct-success">
                <div className="ct-success-icon">✓</div>
                <h3 className="ct-success-title">Message Sent!</h3>
                <p className="ct-success-sub">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <input type="hidden" name="from_name" value="Contact Form Website" />
                <input type="checkbox" name="botcheck" className="ct-honeypot" aria-hidden tabIndex={-1} />

                {/* Name + Email row */}
                <div className="ct-row">
                  {FIELDS.filter(f => f.col === 1).map(f => (
                    <div key={f.id} className="ct-field">
                      <label htmlFor={f.id} className="ct-label">{f.label} <span className="ct-req">*</span></label>
                      <input
                        id={f.id}
                        name={f.id}
                        type={f.type}
                        value={form[f.id as keyof FormState]}
                        onChange={handleChange}
                        placeholder={f.placeholder}
                        required
                        className="ct-input"
                        autoComplete={f.id === "email" ? "email" : f.id === "name" ? "name" : "off"}
                      />
                    </div>
                  ))}
                </div>

                {/* Subject */}
                {FIELDS.filter(f => f.col === 2).map(f => (
                  <div key={f.id} className="ct-field ct-field-full">
                    <label htmlFor={f.id} className="ct-label">{f.label} <span className="ct-req">*</span></label>
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type}
                      value={form[f.id as keyof FormState]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      required
                      className="ct-input"
                    />
                  </div>
                ))}

                {/* Message */}
                <div className="ct-field ct-field-full">
                  <label htmlFor="message" className="ct-label">Message <span className="ct-req">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about the project you're interested in…"
                    required
                    className="ct-input ct-textarea"
                  />
                </div>

                {/* Error */}
                {status === "error" && (
                  <p className="ct-error" role="alert">Please fill in all required fields and try again.</p>
                )}

                {/* Submit */}
                <button type="submit" disabled={sending} className="ct-submit">
                  {sending ? (
                    <><span className="ct-spinner" aria-hidden /> Sending…</>
                  ) : (
                    <><span>Send Message</span><Send size={14} aria-hidden /></>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,400&family=Montserrat:wght@400;500;600&display=swap');

  /* ── Section ── */
  .ct-section {
    position: relative;
    padding: 52px 0;
    background: var(--background, #fff);
    overflow: hidden;
    contain: layout style;
    font-family: 'Montserrat', sans-serif;
  }
  @media (min-width: 768px) { .ct-section { padding: 88px 0; } }

  /* ── BG ── */
  .ct-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .ct-blob { position: absolute; border-radius: 50%; filter: blur(72px); }
  .ct-blob-tr { top: -40px; right: -40px; width: 320px; height: 320px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .ct-blob-bl { bottom: -40px; left: -40px; width: 280px; height: 280px; background: color-mix(in srgb, var(--primary,#8B6914) 5%, transparent); }
  .ct-corner { position: absolute; }
  .ct-corner-tl { top: 16px; left: 16px; }
  .ct-corner-br { bottom: 16px; right: 16px; }

  /* ── Container ── */
  .ct-container {
    max-width: 90%;
    margin: 0 auto;
    padding: 0 16px;
    position: relative;
    z-index: 1;
  }
  @media (min-width: 640px) { .ct-container { padding: 0 24px; } }

  /* ── Header ── */
  .ct-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 36px;
  }
  @media (min-width: 768px) {
    .ct-header { flex-direction: row; align-items: flex-end; justify-content: space-between; margin-bottom: 52px; }
  }

  .ct-eyebrow {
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
  .ct-eyebrow-line { height: 1px; width: 28px; background: var(--primary, #8B6914); flex-shrink: 0; }

  .ct-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.2rem, 7vw, 4.4rem);
    font-weight: 600;
    line-height: 1.0;
    color: var(--primary, #8B6914);
    margin: 0;
  }
  .ct-heading strong { font-weight: 600; }
  .ct-heading-outline {
    font-style: italic;
    font-weight: 300;
    color: transparent;
    -webkit-text-stroke: 1.5px var(--primary, #8B6914);
  }

  .ct-subhead {
    font-size: 13px;
    line-height: 1.65;
    color: rgba(0,0,0,0.48);
    max-width: 260px;
    margin: 0;
  }
  @media (min-width: 768px) { .ct-subhead { text-align: right; } }

  /* ── Body grid ── */
  .ct-grid {
    display: grid;
    grid-template-columns: 1fr;
    border: 1px solid rgba(0,0,0,0.08);
    gap: 0;
  }
  @media (min-width: 768px) { .ct-grid { grid-template-columns: 5fr 7fr; } }

  /* ── Info sidebar ── */
  .ct-info {
    padding: 28px 20px;
    border-bottom: 1px solid rgba(0,0,0,0.08);
    display: flex;
    flex-direction: column;
    gap: 0;
  }
  @media (min-width: 768px) {
    .ct-info {
      padding: 40px 32px;
      border-bottom: none;
      border-right: 1px solid rgba(0,0,0,0.08);
    }
  }

  .ct-info-link { text-decoration: none; display: block; }
  @media (hover: hover) { .ct-info-link:hover .ct-info-icon { background: var(--primary, #8B6914); color: #fff; } }

  .ct-info-card {
    display: flex;
    gap: 14px;
    padding: 16px 0;
    border-bottom: 1px solid rgba(0,0,0,0.06);
    align-items: flex-start;
  }
  .ct-info-card:last-child { border-bottom: none; }

  .ct-info-icon {
    flex-shrink: 0;
    width: 36px; height: 36px;
    display: flex; align-items: center; justify-content: center;
    border: 1px solid rgba(0,0,0,0.12);
    color: var(--primary, #8B6914);
    transition: background .25s, color .25s;
  }

  .ct-info-body { flex: 1; min-width: 0; }

  .ct-info-label {
    display: block;
    font-size: 9px;
    letter-spacing: 3px;
    text-transform: uppercase;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin-bottom: 4px;
  }

  .ct-info-value {
    font-size: 12px;
    color: rgba(0,0,0,0.7);
    margin: 0;
    line-height: 1.5;
    word-break: break-word;
  }
  @media (min-width: 640px) { .ct-info-value { font-size: 13px; } }

  .ct-info-sub {
    display: block;
    font-size: 10px;
    color: rgba(0,0,0,0.38);
    margin-top: 3px;
  }

  /* Trust row */
  .ct-trust {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid rgba(0,0,0,0.06);
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .ct-trust-item {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 9px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(0,0,0,0.45);
    font-weight: 500;
  }
  .ct-trust-icon { color: var(--primary, #8B6914); flex-shrink: 0; }

  /* ── Form panel ── */
  .ct-form-wrap {
    padding: 28px 20px;
  }
  @media (min-width: 768px) { .ct-form-wrap { padding: 40px 36px; } }

  /* Row (name + email) */
  .ct-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 16px;
  }
  @media (min-width: 480px) { .ct-row { grid-template-columns: 1fr 1fr; } }

  .ct-field { display: flex; flex-direction: column; gap: 6px; }
  .ct-field-full { margin-bottom: 16px; }

  .ct-label {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    font-weight: 600;
    color: var(--primary, #8B6914);
  }
  .ct-req { color: #ef4444; }

  .ct-input {
    width: 100%;
    padding: 11px 14px;
    border: 1px solid rgba(0,0,0,0.12);
    background: transparent;
    color: rgba(0,0,0,0.8);
    font-size: 13px;
    font-family: 'Montserrat', sans-serif;
    outline: none;
    transition: border-color .2s;
    border-radius: 0;
    -webkit-appearance: none;
    /* 16px prevents iOS zoom */
    font-size: 16px;
  }
  @media (min-width: 640px) { .ct-input { font-size: 13px; } }
  .ct-input::placeholder { color: rgba(0,0,0,0.28); }
  .ct-input:focus { border-color: var(--primary, #8B6914); }
  .ct-textarea { resize: vertical; min-height: 120px; }

  /* Honeypot */
  .ct-honeypot { position: absolute; opacity: 0; pointer-events: none; height: 0; width: 0; }

  /* Error */
  .ct-error {
    font-size: 11px;
    color: #ef4444;
    border: 1px solid rgba(239,68,68,.3);
    padding: 10px 14px;
    margin-bottom: 14px;
    background: rgba(239,68,68,.05);
  }

  /* Submit */
  .ct-submit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 14px 24px;
    background: var(--primary, #8B6914);
    color: #fff;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    font-family: 'Montserrat', sans-serif;
    border: none;
    cursor: pointer;
    transition: opacity .2s;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    min-height: 48px;
  }
  .ct-submit:disabled { opacity: .65; cursor: not-allowed; }
  @media (hover: hover) { .ct-submit:not(:disabled):hover { opacity: .85; } }

  /* Spinner */
  @keyframes ct-spin { to { transform: rotate(360deg); } }
  .ct-spinner {
    display: inline-block;
    width: 14px; height: 14px;
    border: 2px solid rgba(255,255,255,.35);
    border-top-color: #fff;
    border-radius: 50%;
    animation: ct-spin .7s linear infinite;
  }

  /* ── Success ── */
  .ct-success {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 48px 24px;
    gap: 12px;
  }
  .ct-success-icon {
    width: 56px; height: 56px;
    display: flex; align-items: center; justify-content: center;
    background: var(--primary, #8B6914);
    color: #fff;
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 4px;
  }
  .ct-success-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.6rem;
    font-weight: 600;
    color: var(--primary, #8B6914);
    margin: 0;
  }
  .ct-success-sub { font-size: 12px; color: rgba(0,0,0,0.5); margin: 0; }
`