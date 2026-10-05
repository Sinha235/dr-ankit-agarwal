import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, ChevronRight, Flag, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { aboutTimelineItems, nonSurgicalProcedureSections, surgicalProcedureSections } from '../data/siteContent'
import { slugify } from '../utils/routes'

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionShell({ id, sectionClass = '', panelClass = '', staticMode = false, children }) {
  if (staticMode) {
    return (
      <section id={id} className={`static-section ${sectionClass}`}>
        <div className={`chapter-panel ${panelClass}`}>{children}</div>
      </section>
    )
  }
  return (
    <section id={id} className={`scroll-section ${sectionClass}`}>
      <div className="sticky-frame">
        <div className={`chapter-panel ${panelClass}`}>{children}</div>
      </div>
    </section>
  )
}

function ProceduresOverlay({ mode, onClose }) {
  const sections = mode === 'surgical' ? surgicalProcedureSections : nonSurgicalProcedureSections

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div className="procedures-overlay" onClick={onClose}>
      <div className="procedures-panel" onClick={(event) => event.stopPropagation()}>
        <div className="procedures-panel-head">
          <p className="eyebrow">
            {mode === 'surgical' ? 'Surgical procedures' : 'Non-surgical treatments'}
          </p>
          <button className="procedures-close" type="button" aria-label="Close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="procedures-sections">
          {sections.map((section) => (
            <div key={section.title} className="procedures-section">
              <h3>{section.title}</h3>
              <ul className="procedures-list">
                {section.items.map((item) => (
                  <li key={item.title}>
                    <a href={`/procedure/${item.slug || slugify(item.title)}`} onClick={onClose}>
                      {item.title}
                      {item.note && <small>{item.note}</small>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProcedureBrowseButton({ label = 'Browse procedures', className = '' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mode, setMode] = useState(null)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onClickOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClickOutside)
    }
  }, [menuOpen])

  const choose = (nextMode) => {
    setMenuOpen(false)
    setMode(nextMode)
  }

  return (
    <span className="procedure-browse-wrap" ref={rootRef}>
      <button
        className={`button button-light procedure-browse-trigger ${className}`}
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {label}
        <ChevronDown size={16} className={menuOpen ? 'is-flipped' : ''} />
      </button>

      {menuOpen && (
        <div className="procedure-browse-menu" role="menu" aria-label="Browse procedures">
          <button type="button" role="menuitem" onClick={() => choose('surgical')}>
            <span className="procedure-browse-option">
              <span className="procedure-browse-label">Surgical</span>
              <span className="procedure-browse-sub">Face, breast, body &amp; hair</span>
            </span>
            <ChevronRight size={15} />
          </button>
          <button type="button" role="menuitem" onClick={() => choose('nonsurgical')}>
            <span className="procedure-browse-option">
              <span className="procedure-browse-label">Non-Surgical</span>
              <span className="procedure-browse-sub">Injectables, lasers &amp; skin</span>
            </span>
            <ChevronRight size={15} />
          </button>
        </div>
      )}

      {mode && <ProceduresOverlay mode={mode} onClose={() => setMode(null)} />}
    </span>
  )
}

function Topbar() {
  const [overlayMode, setOverlayMode] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <header className="topbar">
        <a className="brand" href="/" onClick={closeMobile}>
          <span className="brand-logo-frame">
            <img className="brand-mark" src="/logo_dark.jpeg" alt="Dr. Ankit Aggarwal logo" />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Dr. Ankit Aggarwal</span>
            <small>Plastic, Reconstructive &amp; Aesthetic Surgeon</small>
          </span>
        </a>

        <nav className="nav">
          <a href="/">Home</a>
          <a href="/about-me">About me</a>

          <div className={`nav-dropdown nav-dropdown-procedures ${overlayMode ? 'is-locked' : ''}`}>
            <button className="nav-dropdown-trigger" type="button">
              Procedures
              <ChevronDown size={14} />
            </button>
            <div className="nav-dropdown-menu nav-procedures-menu">
              <button
                className="nav-split-option"
                type="button"
                onClick={() => {
                  closeMobile()
                  setOverlayMode('surgical')
                }}
              >
                <span className="nav-split-copy">
                  <span className="nav-split-label">Surgical</span>
                  <span className="nav-split-sub">Face, breast, body &amp; hair</span>
                </span>
                <ChevronRight size={14} />
              </button>
              <button
                className="nav-split-option"
                type="button"
                onClick={() => {
                  closeMobile()
                  setOverlayMode('nonsurgical')
                }}
              >
                <span className="nav-split-copy">
                  <span className="nav-split-label">Non-Surgical</span>
                  <span className="nav-split-sub">Injectables, lasers &amp; skin</span>
                </span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <a href="/concerns">Concerns</a>

          <a href="#journey">Journey</a>
          <a href="/blog">Blog</a>
          <a href="#diabetic-foot">Diabetic Foot</a>
          <a href="contact">Contact</a>
        </nav>

        <button
          className={`nav-toggle ${mobileOpen ? 'is-open' : ''}`}
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {mobileOpen && (
          <div className="mobile-menu" role="navigation" aria-label="Mobile navigation">
            <a href="/" onClick={closeMobile}>
              Home
            </a>
            <a href="/about-me" onClick={closeMobile}>
              About me
            </a>

            <div className="mobile-menu-divider">Procedures</div>
            <button
              className="mobile-menu-option"
              type="button"
              onClick={() => {
                closeMobile()
                setOverlayMode('surgical')
              }}
            >
              <span>
                <span className="mobile-menu-label">Surgical</span>
                <span className="mobile-menu-sub">Face, breast, body &amp; hair</span>
              </span>
              <ChevronRight size={14} />
            </button>
            <button
              className="mobile-menu-option"
              type="button"
              onClick={() => {
                closeMobile()
                setOverlayMode('nonsurgical')
              }}
            >
              <span>
                <span className="mobile-menu-label">Non-Surgical</span>
                <span className="mobile-menu-sub">Injectables, lasers &amp; skin</span>
              </span>
              <ChevronRight size={14} />
            </button>

            <div className="mobile-menu-divider">Concerns</div>
              <a href="/concerns" onClick={closeMobile}>
              Explore all concerns
            </a>

            <div className="mobile-menu-divider">Explore</div>
            <a href="#journey" onClick={closeMobile}>
              Journey
            </a>
              <a href="/blog" onClick={closeMobile}>
              Blog
            </a>
            <a href="#diabetic-foot" onClick={closeMobile}>
              Diabetic Foot
            </a>
            <a href="contact" onClick={closeMobile}>
              Contact
            </a>
          </div>
        )}
      </header>

      {overlayMode && (
        <ProceduresOverlay mode={overlayMode} onClose={() => setOverlayMode(null)} />
      )}
    </>
  )
}

function ServiceSlideSection({ title, panelClass = 'panel-warm', children }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-200%'])

  return (
    <section ref={sectionRef} className="scroll-section service-slide-section">
      <div className="sticky-frame">
        <div className={`chapter-panel ${panelClass}`}>
          <div className="container">
            <h2 className="procedure-block-title">{title}</h2>
            <div className="service-slide-stage">
              <motion.div style={{ x }} className="service-slide-track">
                {children}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function RecoveryTimeline({ title = 'Recovery: A realistic timeline', panelClass = 'panel-warm', phases = [] }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'end 0.55'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section ref={sectionRef} className="recovery-timeline-section static-section">
      <div className={`chapter-panel ${panelClass}`}>
        <div className="container">
          <h2 className="procedure-block-title">{title}</h2>
          <div className="recovery-timeline-track">
            <div className="recovery-timeline-line" />
            <motion.div style={{ scaleY: lineScale }} className="recovery-timeline-line recovery-timeline-line-fill" />
            <span className="recovery-timeline-start">Start</span>
            {phases.map((phase, index) => {
              const side = index % 2 === 0 ? 'is-left' : 'is-right'
              const from = side === 'is-left' ? -44 : 44

              return (
                <div key={phase.phase} className={`recovery-timeline-item ${side}`}>
                  <motion.article
                    className="recovery-timeline-card"
                    initial={{ opacity: 0, x: from }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  >
<span className="step-pill recovery-timeline-phase">Phase {index + 1}</span>
                  <h3>{phase.phase}</h3>
                  <p>{phase.text}</p>
                  </motion.article>
                  <span className="recovery-timeline-marker" aria-hidden="true">
                    <Flag size={14} strokeWidth={2.4} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutTimeline() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  useEffect(() => {
    return scrollYProgress.on('change', (value) => {
      const nextIndex = Math.min(
        aboutTimelineItems.length - 1,
        Math.max(0, Math.floor(value * aboutTimelineItems.length)),
      )
      setActiveIndex(nextIndex)
    })
  }, [scrollYProgress])

  return (
    <section ref={sectionRef} className="about-timeline-shell">
      <div className="about-timeline-sticky">
        <div className="container">
          <div className="about-timeline-head">
            <p className="eyebrow">Journey</p>
            <h2>A Journey Shaped by Learning</h2>
          </div>

          <div className="about-timeline-track">
            <div className="about-timeline-line" />
            <motion.div style={{ scaleX: lineScale }} className="about-timeline-line about-timeline-line-fill" />
            <div className="about-timeline-grid">
              {aboutTimelineItems.map((item, index) => {
                const isActive = index <= activeIndex
                const isCurrent = index === activeIndex

                return (
                  <motion.article
                    key={item.title}
                    className={`about-timeline-card ${isActive ? 'is-active' : ''} ${isCurrent ? 'is-current' : ''} ${item.title === 'MCh' ? 'about-timeline-card-mch' : ''}`}
                    initial={{ opacity: 0.3, y: 36, scale: 0.94 }}
                    animate={{
                      opacity: isActive ? 1 : 0.35,
                      y: isActive ? 0 : 36,
                      scale: isCurrent ? 1.04 : isActive ? 1 : 0.94,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="about-timeline-dot" />
                    <span className="step-pill">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{item.title}</h3>
                    <p className="about-timeline-institution">{item.institution}</p>
                    {item.note && <span className="about-timeline-note">{item.note}</span>}
                    <p>{item.text}</p>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const footerNavigationLinks = [
  { label: "Dr's Desk", href: '/' },
  { label: 'Facilities & Infrastructure', href: '/' },
  { label: 'Blog', href: '#blog' },
  { label: 'News & Updates', href: '/' },
  { label: 'Career', href: '/' },
  { label: 'Contact', href: 'contact' },
  { label: 'Privacy Policy', href: '/' },
]

const footerContactItems = [
  {
    icon: MapPin,
    label: 'Location',
    lines: ['Chandigarh Tricity'],
  },
  {
    icon: Phone,
    label: 'Phone',
    lines: ['+91 94636 28269'],
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['ankitaggarwal5995@gmail.com'],
  },
]

function Footer() {
  return (
    <footer className="luxury-footer">
      <div className="container luxury-footer-inner">
        <div className="footer-brand-block">
          <div className="footer-eyebrow" aria-hidden="true">
            <span className="footer-eyebrow-line" />
            <span>✦ Plastic Surgeon · Chandigarh Tricity ✦</span>
            <span className="footer-eyebrow-line" />
          </div>

          <span className="footer-logo-frame">
            <img className="footer-logo" src="/logo.jpeg" alt="Dr. Ankit Aggarwal logo" />
          </span>

          <h2 className="footer-name">
            <span>Dr. Ankit </span> <span className="footer-name-gold">Aggarwal</span>
          </h2>

          <p className="footer-credentials">M.C<span className="footer-credentials-h">h</span>. Plastic Surgery · AIIMS, New Delhi</p>
        </div>

        <div className="footer-columns">
          <div className="footer-column footer-about">
            <h3 className="footer-heading">
              <span>About</span>
              <span className="footer-heading-line" />
            </h3>
            <p className="footer-about-lead">A practice built on precision.</p>
            <p className="footer-about-copy">
              Board-certified plastic, reconstructive and burns surgeon — a Gold Medalist of the
              M.Ch programme at AIIMS, New Delhi, and a member of the IAAPS, ISAPS, IWCA and APSI.
              Every consultation begins with listening — and every outcome is designed around your
              anatomy, your goals, and your vision of yourself.
            </p>
          </div>

          <div className="footer-column footer-navigation">
            <h3 className="footer-heading">
              <span>Navigation</span>
              <span className="footer-heading-line" />
            </h3>
            <ul className="footer-nav-list">
              {footerNavigationLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column footer-contact">
            <h3 className="footer-heading">
              <span>Contact</span>
              <span className="footer-heading-line" />
            </h3>
            <ul className="footer-contact-list">
              {footerContactItems.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="footer-contact-item">
                    <span className="footer-contact-icon">
                      <Icon size={16} strokeWidth={1.5} />
                    </span>
                    <span className="footer-contact-copy">
                      {item.lines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </span>
                  </li>
                )
              })}
              <li className="footer-contact-item">
                <span className="footer-contact-icon">
                  <MapPin size={16} strokeWidth={1.5} />
                </span>
                <span className="footer-contact-copy">
                  <a href="https://share.google/XMIlQsqL9wvrCfqOo" target="_blank" rel="noreferrer">
                    Google Profile
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export {
  AboutTimeline,
  ProcedureBrowseButton,
  RecoveryTimeline,
  Reveal,
  SectionShell,
  ServiceSlideSection,
  Topbar,
  Footer,
}
