import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowLeftRight,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  ClipboardList,
  Dna,
  Droplets,
  Eye,
  Focus,
  Heart,
  Hourglass,
  Leaf,
  Lightbulb,
  Network,
  PenTool,
  PhoneCall,
  Plus,
  ScanFace,
  ShieldCheck,
  Slice,
  Sparkles,
  Star,
  Syringe,
  UserCheck,
  Users,
  Waves,
} from 'lucide-react'
import './App.css'
import { AboutTimeline, ProcedureBrowseButton, RecoveryTimeline, Reveal, SectionShell, Topbar, Footer } from './components/siteSections'
import BeforeAfter from './components/BeforeAfter'
import NonSurgicalProcedurePage from './components/NonSurgicalProcedurePage'
import { useBooking } from './components/BookingModal'
import { nonSurgicalProcedurePages } from './data/nonSurgicalProcedurePages'
import {
  aboutAwards,
  aboutBookChapters,
  aboutExpectations,
  aboutGalleryImages,
  aboutMemberships,
  aboutPatents,
  aboutPublications,
  beforeAfterCases,
  blogPosts,
  buildDefaultDetails,
  contactTiles,
  philosophyCards,
  procedureDetails,
  serviceCategories,
} from './data/siteContent'
import { concernCategories, whyChooseUs } from './data/concernsData'
import { concernBySlug, concernPages } from './data/concernPagesData'
import { referenceConcernBySlug } from './data/referenceConcernPages'
import { maleConcernBySlug } from './data/referenceConcernPages'
import { scarConcernBySlug } from './data/referenceConcernPages'
import { additionalScarConcernBySlug } from './data/referenceConcernPages'
import { additionalSkinConcernBySlug } from './data/referenceConcernPages'
import { additionalHairConcernBySlug } from './data/referenceConcernPages'
import { extractedConcernSlugs } from './data/extractedConcernPages'
import { getRoute } from './utils/routes'
import { getRouteSEO } from './utils/seoData'
import { updateSEO } from './utils/seo'
import { buildPageSchemas } from './utils/structuredData'
import { blogPostBodies } from './data/blogContent'
import googleReviews from './data/googleReviews.json'

function BeforeAfterSlider({ before, after, alt }) {
  const [position, setPosition] = useState(50)

  return (
    <div className="ba-slider">
      <img className="ba-img ba-after" src={after} alt={alt} draggable="false" />
      <div className="ba-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <img className="ba-img" src={before} alt={`${alt} before`} draggable="false" />
      </div>
      <div className="ba-divider" style={{ left: `${position}%` }}>
        <span className="ba-handle" />
      </div>
      <span className="ba-badge ba-badge-before">Before</span>
      <span className="ba-badge ba-badge-after">After</span>
      <input
        className="ba-range"
        type="range"
        min="0"
        max="100"
        step="1"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Before and after comparison for ${alt}`}
      />
    </div>
  )
}

function ReviewCard({ review }) {
  const initial = review.name.charAt(0)

  return (
    <article className="review-card">
      <div className="review-card-head">
        <div className="review-avatar" aria-hidden="true">
          {initial}
        </div>
        <div className="review-meta">
          <h3>{review.name}</h3>
          <p>{review.meta}</p>
        </div>
      </div>

      <div className="review-rating" aria-label={`${review.rating} out of 5 stars`}>
        <span className="review-stars">{'★'.repeat(review.rating)}</span>
        <span>{review.timeAgo}</span>
      </div>

      <p className="review-copy">{review.review}</p>
    </article>
  )
}

const philosophyImages = {
  'Natural Results': '/naturalResults.webp',
  'Personalised Care': '/PersonalisedCare.png',
  'Safety First': '/safetyFirst.webp',
}

const researchTabs = [
  { key: 'publications', label: 'Publications', count: aboutPublications.length },
  { key: 'chapters', label: 'Book Chapters', count: aboutBookChapters.length },
  { key: 'patent', label: 'Patent', count: aboutPatents.length },
]

const publicationPreviewCount = 5

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.46 1.72 6.4L3.2 28.8l6.56-1.68a12.74 12.74 0 0 0 6.24 1.6h.004c7.056 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.636-3.752-9.052A12.7 12.7 0 0 0 16.004 3.2Zm0 23.392h-.004a10.63 10.63 0 0 1-5.408-1.48l-.388-.232-4.02 1.032 1.072-3.92-.252-.404a10.58 10.58 0 0 1-1.624-5.668c0-5.868 4.776-10.64 10.652-10.64 2.844 0 5.516 1.108 7.524 3.12a10.57 10.57 0 0 1 3.116 7.528c-.004 5.868-4.78 10.664-10.668 10.664Zm5.848-7.98c-.32-.16-1.892-.932-2.184-1.04-.292-.108-.504-.16-.716.16-.212.32-.824 1.04-1.008 1.252-.184.212-.372.24-.692.08-.32-.16-1.352-.498-2.572-1.588-.95-.848-1.592-1.894-1.78-2.214-.184-.32-.02-.494.14-.652.144-.144.32-.372.48-.556.16-.188.212-.32.32-.532.108-.212.056-.396-.028-.556-.084-.16-.716-1.724-.98-2.36-.258-.62-.52-.536-.716-.548l-.608-.01c-.212 0-.556.08-.848.396-.292.32-1.112 1.088-1.112 2.652s1.14 3.076 1.296 3.288c.16.212 2.244 3.424 5.436 4.8.76.328 1.352.524 1.816.672.764.24 1.456.208 2.004.128.612-.092 1.888-.772 2.156-1.516.264-.748.264-1.388.184-1.524-.076-.132-.288-.212-.608-.372Z" />
    </svg>
  )
}

function InstagramIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function FloatingContacts() {
  return (
    <div className="floating-contacts">
      <a className="floating-btn floating-call" href="tel:+919463628269" aria-label="Call us">
        <PhoneCall size={21} />
      </a>
      <a
        className="floating-btn floating-instagram"
        href="https://www.instagram.com/dr_ankitaggarwal_/"
        target="_blank"
        rel="noreferrer"
        aria-label="Follow on Instagram"
      >
        <InstagramIcon size={22} />
      </a>
      <a
        className="floating-btn floating-whatsapp"
        href="https://wa.me/919463628269"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>
    </div>
  )
}

function AboutMePage() {
  const [activeTab, setActiveTab] = useState('publications')
  const [showAllPublications, setShowAllPublications] = useState(false)
  const { openBooking } = useBooking()

  const visiblePublications = showAllPublications
    ? aboutPublications
    : aboutPublications.slice(0, publicationPreviewCount)

  return (
    <div className="page-shell">
      <Topbar />
      <main className="about-page-main">
        <section className="about-page-section about-hero-band">
          <img src="/about_me.png" alt="Dr. Ankit Aggarwal portrait" />
          <div className="container about-hero-overlay-shell">
            <motion.div
              className="about-hero-lockup"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow">About Me</p>
              <h1>Crafting Confidence Through</h1>
              <h2>Precision and Compassion.</h2>
            </motion.div>
          </div>
        </section>

<section className="about-page-section about-intro-band">
          <div className="container about-intro-inner">
            <Reveal className="about-intro-copy">
              <p className="eyebrow">About Me</p>
              <h2>A practices built on listening.</h2>
              <p>
                Plastic surgery, to me, is not about changing who you are. It is about refining
                what already belongs to you — restoring confidence, improving quality of life, and
                helping you feel more at ease in your own skin.
              </p>
              <p>
                Over the years, I have trained at some of India&rsquo;s leading medical
                institutions, gaining extensive clinical experience in wound reconstruction,
                diabetic foot management, burn care, hand surgery, extremity salvage, soft-tissue
                defect coverage, and aesthetic surgery. This broad foundation allows me to
                approach aesthetic surgery not merely from the surface, but with a deep
                understanding of anatomy, structure, function, and healing.
              </p>
              <div className="about-intro-cards">
                <Reveal className="about-summary-card about-intro-card">
                  <span className="step-pill">01 · Research & Publications</span>
                  <h3>Evidence, Innovation & Discovery</h3>
                  <p>
                    {aboutPublications.length} scientific publications, {aboutBookChapters.length}{' '}
                    book chapters, and a patented surgical innovation — the academic side of the
                    practice.
                  </p>
                  <a className="about-summary-link" href="#about-research">
                    Explore research <ChevronRight size={16} />
                  </a>
                </Reveal>

                <Reveal delay={0.08} className="about-summary-card about-intro-card">
                  <span className="step-pill">02 · Awards</span>
                  <h3>Awards & Achievements</h3>
                  <p>
                    Recognised with {aboutAwards.length} honours — including a Best Paper award at
                    DAPSICON and a WHO travel grant.
                  </p>
                  <a className="about-summary-link" href="#about-awards">
                    View awards <ChevronRight size={16} />
                  </a>
                </Reveal>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="about-intro-photo">
              <img src="/doctor_photo.jpeg" alt="Dr. Ankit Aggarwal" />
            </Reveal>
          </div>
        </section>

        <section className="about-page-section about-membership-band" id="about-memberships">
          <div className="container">
            <Reveal className="about-membership-head">
              <p className="eyebrow">Memberships</p>
              <h2>Professional Affiliations</h2>
            </Reveal>
            <div className="about-membership-grid">
              {aboutMemberships.map((m, index) => (
                <Reveal key={m.name} delay={index * 0.06} className="about-membership-card">
                  <img src={m.logo} alt={`${m.name} logo`} />
                  <h3>{m.name}</h3>
                  <p>{m.full}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <AboutTimeline />

        <section className="about-page-section about-philosophy-band">
          <div className="container">
            <Reveal className="about-philosophy-head">
              <h2>My Philosophy</h2>
              <blockquote className="philosophy-quote">
                &ldquo;Plastic surgery is not about changing who you are.
                It is about helping you become the
                most confident version of yourself.&rdquo;
              </blockquote>
            </Reveal>

            <div className="about-philosophy-grid">
              {philosophyCards.map((card, index) => (
                <Reveal key={card} delay={index * 0.08} className="about-philosophy-card">
                  <img
                    className="about-philosophy-bg"
                    src={philosophyImages[card]}
                    alt=""
                    aria-hidden="true"
                  />
                  <span className="step-pill">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{card}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="about-page-section about-awards-band" id="about-awards">
          <div className="container">
            <Reveal className="about-awards-head">
              <p className="eyebrow">Recognition</p>
              <h2>Awards &amp; Achievements</h2>
            </Reveal>
            <div className="about-awards-grid">
              {aboutAwards.map((award, index) => (
                <Reveal key={award.title} delay={index * 0.06} className="about-award-card">
                  <span className="about-award-year">{award.year}</span>
                  <h3>{award.title}</h3>
                  {award.event && <p className="about-award-event">{award.event}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="about-page-section about-research-band" id="about-research">
          <div className="container">
            <Reveal className="about-research-head">
              <p className="eyebrow">Research &amp; Publications</p>
              <h2>Evidence, Innovation &amp; Discovery</h2>
              <p>
                Alongside clinical practice, I have remained actively involved in academic
                research and innovation. My work includes scientific publications, contributions
                to book chapters, presentations at professional forums, and the development of a
                patented surgical innovation — reflecting a belief that good surgery should
                continually evolve through evidence, curiosity, and refinement.
              </p>
            </Reveal>

            <div className="about-research-tabs">
              {researchTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`about-research-tab ${activeTab === tab.key ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                  <span className="about-research-tab-count">{tab.count}</span>
                </button>
              ))}
            </div>

            <div className="about-research-pane">
              {activeTab === 'publications' && (
                <ul className="about-research-list">
                  {visiblePublications.map((pub, index) => (
                    <li key={pub.citation} className="about-research-item">
                      <Reveal delay={index * 0.02} className="about-research-item-inner">
                        <span className="about-research-index">{String(index + 1).padStart(2, '0')}</span>
                        <div className="about-research-body">
                          <p>{pub.citation}</p>
                          <span>{pub.source}</span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              )}

              {aboutPublications.length > publicationPreviewCount && activeTab === 'publications' && (
                <button
                  className="about-research-more"
                  type="button"
                  onClick={() => setShowAllPublications((show) => !show)}
                >
                  {showAllPublications ? 'Show less' : `Show more (${aboutPublications.length - publicationPreviewCount} more)`}
                  <ChevronDown size={15} className={showAllPublications ? 'is-rotated' : ''} />
                </button>
              )}

              {activeTab === 'chapters' && (
                <ul className="about-research-list">
                  {aboutBookChapters.map((chapter, index) => (
                    <li key={chapter.citation} className="about-research-item">
                      <Reveal delay={index * 0.02} className="about-research-item-inner">
                        <span className="about-research-index">{String(index + 1).padStart(2, '0')}</span>
                        <div className="about-research-body">
                          <p>{chapter.citation}</p>
                          <span>{chapter.source}</span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'patent' && (
                <ul className="about-research-list">
                  {aboutPatents.map((patent, index) => (
                    <li key={patent.title} className="about-research-item">
                      <Reveal delay={index * 0.02} className="about-research-item-inner">
                        <span className="about-research-index">{String(index + 1).padStart(2, '0')}</span>
                        <div className="about-research-body">
                          <p>{patent.title}</p>
                          <span>{patent.inventors}</span>
                          <span>{patent.ref}</span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <section className="about-page-section about-expect-band">
          <div className="container about-expect-inner">
            <Reveal className="about-expect-copy">
              <p className="eyebrow">What You Can Expect</p>
              <h2>The standard of care behind every result.</h2>
              <ul className="about-expect-list">
                {aboutExpectations.map((item, index) => (
                  <li key={item}>
                    <Reveal delay={index * 0.05} className="about-expect-item">
                      <span className="about-expect-check">✓</span>
                      <span>{item}</span>
                    </Reveal>
                  </li>
                ))}
              </ul>
              <button className="button button-dark" type="button" onClick={() => openBooking()}>
                Book your Journey
              </button>
            </Reveal>
            <Reveal delay={0.12} className="about-expect-photo">
              <img src="/surgeon.jpeg" alt="Dr. Ankit Aggarwal in the operating room" />
            </Reveal>
          </div>
        </section>

        <section className="about-page-section about-gallery-band">
          <div className="container">
            <div className="about-gallery-head">
              <p className="eyebrow">Beyond the Operating Room</p>
              <h2>The person behind the precision.</h2>
              <p>
                Away from the operating room, the same discipline shows in training, travel and
                daily life — the experiences that quietly shape the surgeon people trust.
              </p>
            </div>

            <div className="about-gallery-bento">
              {aboutGalleryImages.map((image, index) => (
                <Reveal
                  key={image}
                  delay={index * 0.05}
                  className={`about-gallery-card about-gallery-card-${index + 1}`}
                >
                  <img
                    src={image}
                    alt={`Beyond the operating room ${index + 1}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'low'}
                    width="400"
                    height="400"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}

function ServicePage({ route }) {
  const [openStep, setOpenStep] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)
  const { openBooking } = useBooking()
  const category = serviceCategories.find((cat) => cat.slug === route.category)
  const service = category?.services.find((s) => s.slug === route.slug)

  if (!category || !service) {
    return (
      <div className="page-shell">
        <Topbar />
        <main className="service-main">
          <div className="container service-container">
            <a className="service-back" href="/">
              <ArrowLeft size={16} /> Back to home
            </a>
            <h1 className="service-not-found">Service not found</h1>
          </div>
        </main>
        <Footer />
      <FloatingContacts />
      </div>
    )
  }

  const details = procedureDetails[service.slug] || buildDefaultDetails(service)
  const gallery = details.photos || (details.photo ? [details.photo] : [])
  const multiImage = gallery.length > 1
  const heroGallery = multiImage ? [gallery[0]] : gallery
  const optionImages = multiImage ? gallery.slice(1) : []
  const leftoverImages = multiImage ? optionImages.slice(details.options.length) : []

  return (
    <div className="page-shell">
      <Topbar />
      <main className="service-main">
        <SectionShell staticMode sectionClass="service-static" panelClass="panel-soft">
          <div className="container">
            <div className="service-hero-head">
              <a className="service-back" href="/">
                <ArrowLeft size={16} /> Back to home
              </a>
              <p className="eyebrow">{category.label}</p>
              <h1 className="procedure-title">{service.title}</h1>
              <p className="service-tagline">{service.tagline}</p>
            </div>
            <div className="service-hero-layout">
              <div className="service-hero-text">
                <p className="procedure-definition-text">{details.definition}</p>
                <button
                  className="button button-dark"
                  type="button"
                  onClick={() => openBooking({ procedure: service.title })}
                >
                  Book a consultation
                </button>
              </div>
              {heroGallery.length > 0 && (
                <div className={`service-hero-photo ${details.photosWide ? 'wide' : ''}`}>
                  {heroGallery.map((src) => (
                    <img key={src} src={src} alt={service.title} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </SectionShell>

        <SectionShell staticMode sectionClass="service-static" panelClass="panel-warm">
          <div className="container">
            <div className="service-section-content">
              <h2 className="procedure-block-title">Procedure at a glance</h2>
              <div className="glance-grid">
                {details.glance.map((item) => (
                  <div key={item.label} className="glance-card">
                    <span className="card-label">{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionShell>

        {details.whyNeeded && (
          <SectionShell staticMode sectionClass="service-static" panelClass="panel-soft">
            <div className="container">
              <div className="service-section-content">
                <h2 className="procedure-block-title">{details.whyNeeded.title}</h2>
                <p className="why-needed-intro">{details.whyNeeded.content}</p>
                {details.whyNeeded.label && <p className="why-needed-label">{details.whyNeeded.label}</p>}
                <ul className="why-needed-list">
                  {details.whyNeeded.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="why-needed-closing">{details.whyNeeded.closing}</p>
              </div>
            </div>
          </SectionShell>
        )}

        {details.options.length > 0 && (
          <SectionShell staticMode sectionClass="service-static" panelClass="panel-soft">
            <div className="container">
              <div className="service-section-content">
                <h2 className="procedure-block-title">Understand your options</h2>
                <div className="service-option-list">
                  {details.options.map((option, index) => (
                    <article key={option.title} className="service-option-card">
                      <span className="step-pill">Option {index + 1}</span>
                      <h3>{option.title}</h3>
                      <div className="option-section">
                        <strong>The Problem</strong>
                        <p>{option.problem}</p>
                      </div>
                      {option.techniques ? (
                        <div className="option-section">
                          <strong>The Techniques</strong>
                          {option.techniques.map((technique) => (
                            <div key={technique.name} className="option-technique">
                              <h4>{technique.name}</h4>
                              <p>{technique.text}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="option-section">
                          <strong>The Technique</strong>
                          <p>{option.technique}</p>
                        </div>
                      )}
                      <div className="option-section">
                        <strong>The Result</strong>
                        <p>{option.result}</p>
                      </div>
                      {(option.image || optionImages[index]) && (
                        <figure className="option-image">
                          <img
                            src={option.image || optionImages[index]}
                            alt={option.title}
                          />
                        </figure>
                      )}
                    </article>
                  ))}
                </div>
                {leftoverImages.length > 0 && (
                  <div className={`procedure-photo-strip ${details.photosWide ? 'wide' : ''}`}>
                    {leftoverImages.map((src) => (
                      <img key={src} src={src} alt={service.title} />
                    ))}
                  </div>
                )}
                {details.optionsImage && (
                  <figure className="options-image">
                    <img src={details.optionsImage} alt={`${service.title} techniques`} />
                  </figure>
                )}
              </div>
            </div>
          </SectionShell>
        )}

        {details.comparisonTable && (
          <SectionShell staticMode sectionClass="service-static" panelClass="panel-soft">
            <div className="container">
              <div className="service-section-content">
                <h2 className="procedure-block-title">{details.comparisonTable.title}</h2>
                <p className="comparison-subtitle">{details.comparisonTable.subtitle}</p>
                <div className="comparison-table-wrapper">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        {details.comparisonTable.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {details.comparisonTable.rows.map((row) => (
                        <tr key={row.feature}>
                          <td className="comparison-feature">{row.feature}</td>
                          <td>{row.fatGrafting}</td>
                          <td>{row.fillers}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </SectionShell>
        )}

        <SectionShell staticMode sectionClass="service-static" panelClass="panel-dark">
          <div className="container">
            <div className="service-section-content">
              <h2 className="procedure-block-title procedure-block-title-light">Step-by-step procedure</h2>
              <div className="procedure-steps procedure-steps-dark">
                {details.steps.map((step, index) => (
                  <div key={step.title} className="procedure-step procedure-step-dark">
                    <button
                      className={`procedure-step-trigger ${openStep === index ? 'is-open' : ''}`}
                      type="button"
                      onClick={() => setOpenStep(openStep === index ? null : index)}
                    >
                      <span className="step-pill">{String(index + 1).padStart(2, '0')}</span>
                      <span>{step.title}</span>
                      <ChevronDown size={16} />
                    </button>
                    <div className={`procedure-step-body ${openStep === index ? 'open' : ''}`}>
                      <div>
                        <p>{step.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {details.stepsImage && (
                <figure className="steps-image">
                  <img src={details.stepsImage} alt={`${service.title} procedure`} />
                </figure>
              )}
            </div>
          </div>
        </SectionShell>

        <RecoveryTimeline phases={details.timeline} />

        <SectionShell staticMode sectionClass="service-static" panelClass="panel-soft">
          <div className="container">
            <div className="service-section-content">
              <h2 className="procedure-block-title">Risk: An honest disclosure</h2>
              <p className="risk-intro">{details.riskIntro}</p>
              <ul className="risk-grid">
                {details.risks.map((risk) => (
                  <li key={risk}>{risk}</li>
                ))}
              </ul>
            </div>
          </div>
        </SectionShell>

        {details.faqs.length > 0 && (
          <SectionShell staticMode sectionClass="service-static service-faq-section" panelClass="panel-warm">
            <div className="container">
              <div className="service-section-content">
                <h2 className="procedure-block-title">FAQ</h2>
                <div className="spectrum-faq-container">
                  {details.faqs.map((item, index) => (
                    <div key={item.q} className="spectrum-faq-item">
                      <button
                        className={`spectrum-faq-question ${openFaq === index ? 'is-active' : ''}`}
                        type="button"
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={16}
                          className={`spectrum-faq-chevron ${openFaq === index ? 'rotated' : ''}`}
                        />
                      </button>
                      <div className={`spectrum-faq-answer ${openFaq === index ? 'open' : ''}`}>
                        <p>{item.a}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionShell>
        )}

        <SectionShell staticMode sectionClass="service-static" panelClass="panel-contact">
          <div className="container">
            <div className="service-section-content">
              <div className="service-cta">
                <h2>Begin your journey: Book a consultation</h2>
                <p>
                  Every treatment plan begins with a comprehensive consultation, including a detailed
                  medical history, thorough examination, appropriate imaging, and clear, honest
                  guidance to determine the most effective course of treatment.
                </p>
                <button
                  className="button button-dark"
                  type="button"
                  onClick={() => openBooking({ procedure: service.title })}
                >
                  Book a consultation
                </button>
              </div>
            </div>
          </div>
        </SectionShell>
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}

function BlogPage() {
  return (
    <div className="page-shell">
      <Topbar />
      <main className="blog-page-main">
        <section className="blog-page-section blog-page-hero">
          <div className="container">
            <Reveal className="blog-page-hero-lockup">
              <p className="eyebrow">Blog</p>
              <h1>The Latest Insights &amp; Updates</h1>
              <p>
                Editorial-style reading for treatment planning, recovery guidance, and subtle
                aesthetic decision-making.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="blog-page-section blog-listing-band">
          <div className="container">
            <div className="blog-listing-grid">
              {blogPosts.map((post, index) => (
                <Reveal
                  key={post.id}
                  delay={index * 0.06}
                  className={`blog-listing-card ${index === 0 ? 'blog-listing-card-featured' : ''}`}
                >
                  <a href={`/blog/${post.slug}`} className="blog-listing-link">
                    <div className="blog-listing-image">
                      <img src={post.image} alt={post.title} />
                    </div>
                    <div className="blog-listing-content">
                      <div className="blog-meta-row">
                        <span className="blog-tag">{post.category}</span>
                        <span className="blog-read-time">{post.readTime}</span>
                      </div>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                      <div className="blog-footer-row">
                        <span className="blog-date">{post.date}</span>
                        <span className="inline-link blog-inline-link">
                          Read article <ChevronRight size={16} />
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="page-shell">
      <Topbar />
      <main className="not-found-page">
        <div className="container not-found-content">
          <p className="eyebrow">404 · Page not found</p>
          <h1>This page has moved or doesn&rsquo;t exist.</h1>
          <p>
            The page you&rsquo;re looking for may have been removed, renamed, or typed incorrectly.
          </p>
          <a className="button button-dark" href="/">
            Return home
          </a>
        </div>
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}

function BlogPostBlock({ block }) {
  const { openBooking } = useBooking()

  switch (block.type) {
    case 'heading':
      return <h2 className="blog-block-heading">{block.text}</h2>
    case 'subheading':
      return <h3 className="blog-block-subheading">{block.text}</h3>
    case 'paragraph':
      return <p className="blog-block-paragraph">{block.text}</p>
    case 'list':
      return (
        <ul className="blog-block-list">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'numbered':
      return (
        <ol className="blog-block-numbered">
          {block.items.map((item, index) => (
            <li key={item.title}>
              <span className="step-pill">{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      )
    case 'image':
      return (
        <figure className="blog-block-figure">
          <img src={block.src} alt={block.alt} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    case 'myth':
      return (
        <div className="blog-block-myth">
          <span className="blog-block-myth-label">Myth</span>
          <p className="blog-block-myth-claim">{block.myth}</p>
          <div className="blog-block-myth-fact">
            <span className="blog-block-myth-label blog-block-myth-label-fact">Fact</span>
            <p>{block.answer}</p>
          </div>
        </div>
      )
    case 'faq':
      return (
        <div className="blog-block-faq">
          <strong>{block.q}</strong>
          <p>{block.a}</p>
        </div>
      )
    case 'cta':
      return (
        <div className="blog-block-cta">
          <h3>{block.title}</h3>
          <p>{block.text}</p>
          <button className="button button-dark" type="button" onClick={() => openBooking({ procedure: 'Gynecomastia' })}>
            Book a consultation
          </button>
        </div>
      )
    case 'refs':
      return (
        <ol className="blog-block-refs">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )
    case 'disclaimer':
      return <p className="blog-block-disclaimer">{block.text}</p>
    default:
      return null
  }
}

function BlogPostPage({ slug }) {
  const post = blogPosts.find((p) => p.slug === slug)
  const body = blogPostBodies[slug]

  if (!post || !body) {
    return (
      <div className="page-shell">
        <Topbar />
        <main className="blog-page-main">
          <div className="container blog-not-found">
            <a className="service-back" href="/blog">
              <ArrowLeft size={16} /> Back to blog
            </a>
            <h1>Article not found</h1>
          </div>
        </main>
        <Footer />
      <FloatingContacts />
      </div>
    )
  }

  return (
    <div className="page-shell">
      <Topbar />
      <main className="blog-page-main">
        <section className="blog-page-section blog-article-hero">
          <div className="blog-article-cover">
            <img src={post.image} alt={post.title} />
            <div className="blog-article-cover-shade" />
          </div>
          <div className="container">
            <div className="blog-article-lockup">
              <div className="blog-meta-row">
                <span className="blog-tag">{post.category}</span>
                <span className="blog-read-time">{post.readTime}</span>
              </div>
              <h1>{post.title}</h1>
              <h2>{body.subtitle}</h2>
              <div className="blog-footer-row">
                <span className="blog-date">{post.date}</span>
                <span className="blog-author">By Dr. Ankit Aggarwal</span>
              </div>
            </div>
          </div>
        </section>

        <section className="blog-page-section blog-article-band">
          <div className="container blog-article-container">
            <div className="blog-article-body">
              <div className="blog-article-lead">
                <img src={body.heroImage} alt="Gynecomastia awareness" />
              </div>
              {body.content.map((block, index) => (
                <BlogPostBlock key={index} block={block} />
              ))}
            </div>

            <aside className="blog-article-aside">
              <div className="blog-aside-sticky">
                <p className="eyebrow">Related reading</p>
                <div className="blog-aside-list">
                  {blogPosts
                    .filter((p) => p.slug !== slug)
                    .map((related) => (
                      <a key={related.id} href={`/blog/${related.slug}`} className="blog-aside-card">
                        <img src={related.image} alt={related.title} />
                        <div>
                          <h4>{related.title}</h4>
                          <span>{related.readTime}</span>
                        </div>
                      </a>
                    ))}
                </div>
                <div className="blog-aside-cta">
                  <h4>Considering surgery?</h4>
                  <p>Every plan starts with a detailed consultation.</p>
                  <a className="button button-dark" href="/procedure/gynecomastia">
                    Gynecomastia surgery
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}


const concernDetailSlugs = {
  'Upper eyelid heaviness': 'upper-eyelid-heaviness',
  'Under-eye bags': 'under-eye-bags',
  'Fine lines / crow\u2019s feet': 'fine-lines-crows-feet',
  'Dark circles': 'dark-circles',
  'Low or drooping eyebrows': 'low-or-drooping-brows',
  'Forehead or frown lines': 'forehead-lines',
  'Brow asymmetry': 'brow-asymmetry',
  'Torn or split earlobes': 'torn-or-split-earlobe',
  'Thin lips with poor definition': 'thin-lips-poor-definition',
  'Prominent or protruding ears': 'prominent-protruding-ears',
  'Congenital ear deformities': 'microtia-underdeveloped-ear',
  'Marionette lines': 'marionette-lines',
  'Lip asymmetry': 'lip-asymmetry',
  'Gummy smile': 'gummy-smile',
  'Downturned mouth corners': 'downturned-mouth-corners',
  'Uneven facial contours': 'uneven-facial-contours',
  'Nasolabial folds': 'nasolabial-fold',
  'Nasal asymmetry': 'nasal-asymmetry',
  'Flat or poorly defined cheeks': 'flat-poorly-defined-cheeks',
  'Facial hollowing': 'facial-hollowing',
  'Drooping or bulbous nasal tip': 'drooping-bulbous-nasal-tip',
  'Dorsal hump': 'dorsal-nose',
  'Broad nose': 'broad-nose',
  'Uneven texture': 'uneven-texture',
  'Post-acne marks': 'post-acne-marks',
  'Melasma': 'melasma',
  'Fine lines': 'fine-lines-or-wrinkles',
  'Enlarged pores': 'enlarged-pores',
  'Early skin laxity': 'early-skin-laxity',
  'Dull and dehydrated skin': 'dull-dehydrated-skin',
  'Weak jawline': 'weak-jawline',
  'Prominent neck bands': 'prominent-neck-bands',
  'Poor chin projection': 'poor-chin-projection',
  'Jowls': 'jowls',
  'Double chin': 'double-chin',
  'Broad lower face / prominent masseters': 'broad-lower-face-prominent-masseters',
  'Mons pubis fullness': 'mons-pubis-fullness',
  'Mons / suprapubic fat': 'mons-suprapubic-fat-in-males',
  'Genital pigmentation': 'genital-pigmentation',
  'Post-pregnancy changes': 'post-pregnancy-genital-area-changes',
  'Phimosis / tight foreskin': 'phimosis-tight-foreskin',
  'Buried penis': 'buried-penis',
  'Erectile dysfunction': 'erectile-dysfunction',
  'Surgical scars': 'surgical-scars',
  'Burn scars': 'burn-scars',
  'Hypertrophic scars': 'hypertrophic-scars',
  'Widened scars': 'widened-scars',
  'Keloids': 'keloids',
  'Depressed scars': 'depressed-scars',
  'Stretch marks': 'stretch-marks',
  'Scar contractures': 'scar-contractures',
  'Pigmented scars': 'pigmented-scars',
  'Hair thinning': 'hair-thinning',
  'Hairline recession': 'hairline-recession',
  'Excessive hair shedding': 'excessive-hair-shedding',
  ...extractedConcernSlugs,
}

function ConcernInlineText({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>
    return <span key={index}>{part}</span>
  })
}

function parseConcernContent(content) {
  const sections = []
  let section = null
  let subsection = null
  let paragraph = []

  const flushParagraph = () => {
    if (paragraph.length && section) {
      section.blocks.push({ type: 'paragraph', text: paragraph.join(' ') })
      paragraph = []
    }
  }
  const ensureSection = () => {
    if (!section) {
      section = { title: 'More about this concern', blocks: [] }
      sections.push(section)
    }
  }
  const flushSubsection = () => {
    flushParagraph()
    subsection = null
  }

  content.split('\n').forEach((rawLine) => {
    const line = rawLine.trim()
    if (!line || /^-{3,}$/.test(line) || /^={3,}$/.test(line)) {
      flushParagraph()
      return
    }
    if (/^\*\*(Breadcrumb|Category):/i.test(line)) return
    if (line.startsWith('## ')) {
      flushSubsection()
      section = { title: line.slice(3), blocks: [] }
      sections.push(section)
      return
    }
    if (line.startsWith('### ')) {
      ensureSection()
      flushSubsection()
      subsection = { title: line.slice(4), items: [], paragraphs: [] }
      section.blocks.push({ type: 'subsection', content: subsection })
      return
    }
    ensureSection()
    const target = subsection || section
    if (/^[-*]\s+/.test(line)) {
      flushParagraph()
      target.items = target.items || []
      target.items.push(line.replace(/^[-*]\s+/, ''))
      return
    }
    if (/^\d+\.\s+/.test(line)) {
      flushParagraph()
      target.items = target.items || []
      target.ordered = true
      target.items.push(line.replace(/^\d+\.\s+/, ''))
      return
    }
    if (target === section && /\s+-\s+/.test(line)) {
      const inlineItems = line.split(/\s+-\s+(?=\*\*|[A-Z])/)
      if (inlineItems.length > 1) {
        flushParagraph()
        target.items = target.items || []
        if (inlineItems[0].trim()) target.blocks.push({ type: 'paragraph', text: inlineItems.shift().trim() })
        target.items.push(...inlineItems.map((item) => item.trim()).filter(Boolean))
        return
      }
    }
    if (line.startsWith('> ')) {
      flushParagraph()
      target.note = line.slice(2)
      return
    }
    if (subsection) {
      if (subsection.paragraphs.length && !line.startsWith('**')) subsection.paragraphs[subsection.paragraphs.length - 1] += ` ${line}`
      else subsection.paragraphs.push(line)
    } else {
      paragraph.push(line)
    }
  })
  flushParagraph()
  return sections.filter((item) => item.blocks.length > 0 || item.items?.length > 0 || item.note)
}

function ConcernContentBlock({ block }) {
  if (block.type === 'paragraph') return <p>{<ConcernInlineText text={block.text} />}</p>
  const content = block.content
  return (
    <article className="cd-content-card">
      <h3>{<ConcernInlineText text={content.title} />}</h3>
      {content.paragraphs?.map((text, index) => <p key={`${text}-${index}`}>{<ConcernInlineText text={text} />}</p>)}
      {content.items?.length > 0 && (
        <ul className={content.ordered ? 'cd-content-list cd-content-list-ordered' : 'cd-content-list'}>
          {content.items.map((item, index) => <li key={`${item}-${index}`}>{<ConcernInlineText text={item} />}</li>)}
        </ul>
      )}
      {content.note && <p className="cd-content-note">{<ConcernInlineText text={content.note} />}</p>}
    </article>
  )
}

function ExtractedConcernContent({ content, excludeTitles = [], showFirstHeading = false }) {
  const sections = parseConcernContent(content).filter((section) => !excludeTitles.includes(section.title))
  if (!sections.length) return null
  return (
    <section className="cd-section cd-extracted-section">
      <div className="cd-container cd-extracted-content">
        {sections.map((section, index) => {
          const isIntro = index === 0
          return (
            <section className={`cd-content-section ${isIntro ? 'cd-content-intro' : ''}`} key={`${section.title}-${index}`}>
              {(!isIntro || showFirstHeading) && <header className="cd-section-head cd-section-head-center"><p className="eyebrow">Patient information</p><h2>{section.title}</h2><div className="cd-rule cd-rule-center" /></header>}
              <div className={`cd-content-blocks cd-content-blocks-${Math.min(section.blocks.length, 3)}`}>
                {section.items?.length > 0 && (
                  <ul className={section.ordered ? 'cd-content-list cd-content-list-ordered' : 'cd-content-list'}>
                    {section.items.map((item, itemIndex) => <li key={`${item}-${itemIndex}`}>{<ConcernInlineText text={item} />}</li>)}
                  </ul>
                )}
                {section.blocks.map((block, blockIndex) => <ConcernContentBlock block={block} key={`${section.title}-${blockIndex}`} />)}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}

function EditorialConcernContent({ variant = 'puffy' }) {
  const isInverted = variant === 'inverted'
  const content = isInverted
    ? {
        definitionTitle: 'What are inverted nipples?',
        definition: 'Inverted nipples are nipples that are pulled inward instead of protruding outward. The degree of inversion can vary from mild, where the nipple comes out with stimulation, to severe, where it remains inverted. They may affect one or both nipples.',
        causesIntro: 'Inverted nipples can be:',
        causes: [
          ['Congenital anatomy', 'Present from birth due to short or tight milk ducts', Dna],
          ['Acquired later in life', 'May follow infection, trauma, surgery or scarring', ClipboardList],
          ['Hormonal changes', 'May occur during puberty or pregnancy', Waves],
          ['No specific cause', 'Sometimes no underlying cause is identified', CircleDot],
        ],
        effectsIntro: 'Inverted nipples are usually harmless, but they may:',
        effects: [
          ['Affect self-confidence or body image', Heart],
          ['Make breastfeeding difficult in some cases', Users],
          ['Lead to hygiene concerns', Droplets],
          ['Need assessment if newly developed', ScanFace],
        ],
        treatmentIntro: 'The right treatment depends on the type, cause and your personal goals.',
        treatments: [
          ['Non-surgical measures', 'For mild cases', 'Nipple stimulation techniques, special devices or suction therapy.', Waves],
          ['Minimally invasive', 'In some cases', 'Release of tight tissues or nipple-everting sutures.', Syringe],
          ['Surgical correction', 'For moderate to severe cases', 'Release of tethering ducts and reshaping of nipple tissue.', ScanFace],
          ['Combination approaches', 'In selected cases', 'Tailored to individual anatomy and the underlying cause.', Focus],
        ],
        faqs: [
          'Are inverted nipples a health problem?',
          'Will there be visible scars after surgery?',
          'Can inverted nipples affect breastfeeding?',
          'How long does recovery take?',
          'Is surgery the only option for treatment?',
          'Can inverted nipples recur after treatment?',
        ],
      }
    : {
        definitionTitle: 'What are puffy nipples in men?',
        definition: 'Puffy nipples (also called prominent nipples) occur when the nipple and areola appear more raised or enlarged than usual. This can be due to excess glandular tissue, fat, or skin, or a combination of these factors. In some men, the nipples are simply more prominent without an underlying cause and are part of normal variation.',
        causesIntro: 'Puffy nipples can occur due to:',
        causes: [
          ['Hormonal changes', 'e.g. during puberty, certain medical conditions', Dna],
          ['Weight gain', 'increased fat around the chest', Users],
          ['Certain medications', 'e.g. steroids, anti-androgens, some psychiatric drugs', ClipboardList],
          ['Use of substances', 'e.g. anabolic steroids, marijuana', Waves],
          ['No specific cause', 'In many cases, no specific cause is identified (idiopathic)', CircleDot],
        ],
        effectsIntro: 'Puffy nipples are usually harmless, but they can:',
        effects: [
          ['Affects chest appearance', ScanFace],
          ['Causes self-consciousness in social or intimate situations', Heart],
          ['Makes tight-fitting clothes difficult', Focus],
          ['May be associated with underlying hormonal conditions', Dna],
        ],
        treatmentIntro: 'Treatment depends on the underlying cause, the extent of prominence and your personal goals.',
        treatments: [
          ['Treat the underlying cause', 'If identified', 'Hormonal imbalances or medication-related causes may be addressed medically.', Dna],
          ['Lifestyle measures', 'In selected cases', 'Weight loss, exercise and avoiding certain substances may help if excess fat is a factor.', Users],
          ['Surgical correction', 'For persistent cases', 'Minor surgery can remove excess glandular tissue, fat and/or skin to create a more natural chest contour.', Syringe],
        ],
        faqs: [
          'Are puffy nipples in men a sign of gynaecomastia?',
          'Will there be visible scars after surgery?',
          'Can weight loss improve puffy nipples?',
          'How long does it take to recover?',
          'Is surgery the only option?',
          'Can puffy nipples come back after treatment?',
        ],
      }
  const { definitionTitle, definition, causesIntro, causes, effectsIntro, effects, treatmentIntro, treatments, faqs } = content

  return (
    <section className={`cd-section cd-puffy-content-section ${isInverted ? 'cd-inverted-content-section' : ''}`}>
      <div className="cd-container cd-puffy-content">
        <div className="cd-puffy-overview-grid">
          <article className="cd-puffy-panel cd-puffy-definition">
            <header className="cd-puffy-panel-head">
              <span className="cd-puffy-panel-rule" />
              <h2>{definitionTitle}</h2>
            </header>
            <p>{definition}</p>
          </article>

          <article className="cd-puffy-panel cd-puffy-causes">
            <header className="cd-puffy-panel-head">
              <span className="cd-puffy-panel-rule" />
              <h2>Common causes</h2>
            </header>
            <p className="cd-puffy-panel-intro">{causesIntro}</p>
            <div className="cd-puffy-cause-list">
              {causes.map(([title, detail, Icon]) => (
                <div className="cd-puffy-cause" key={title}>
                  <span className="cd-puffy-small-icon"><Icon size={16} /></span>
                  <span><strong>{title}</strong><small>{detail}</small></span>
                </div>
              ))}
            </div>
          </article>
        </div>

        <article className="cd-puffy-panel cd-puffy-effects">
          <header className="cd-puffy-panel-head cd-puffy-panel-head-center">
            <span className="cd-puffy-panel-rule" />
            <h2>How can it affect you?</h2>
            <span className="cd-puffy-panel-rule" />
          </header>
          <p className="cd-puffy-panel-intro cd-puffy-effects-intro">{effectsIntro}</p>
          <div className="cd-puffy-effect-grid">
            {effects.map(([label, Icon]) => (
              <div className="cd-puffy-effect" key={label}>
                <span className="cd-puffy-effect-icon"><Icon size={20} /></span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="cd-puffy-panel cd-puffy-treatments">
          <header className="cd-puffy-panel-head cd-puffy-panel-head-center">
            <span className="cd-puffy-panel-rule" />
            <h2>Treatment options</h2>
            <span className="cd-puffy-panel-rule" />
          </header>
          <p className="cd-puffy-treatment-intro">{treatmentIntro}</p>
          <div className="cd-puffy-treatment-grid">
            {treatments.map(([title, subtitle, detail, Icon]) => (
              <article className="cd-puffy-treatment-card" key={title}>
                <span className="cd-puffy-treatment-icon"><Icon size={22} /></span>
                <div><h3>{title}</h3><span>{subtitle}</span></div>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </article>

        <article className="cd-puffy-panel cd-puffy-faq" id="puffy-faq">
          <header className="cd-puffy-panel-head cd-puffy-panel-head-center">
            <span className="cd-puffy-panel-rule" />
            <h2>Frequently asked questions</h2>
            <span className="cd-puffy-panel-rule" />
            <a href="#puffy-faq">View all FAQs <ArrowRight size={13} /></a>
          </header>
          <div className="cd-puffy-faq-grid">
            {faqs.map((question) => (
              <div className="cd-puffy-faq-item" key={question}>
                <span>{question}</span><Plus size={14} />
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

function MonsPubisExtras() {
  const benefits = [
    ['A flatter, more contoured lower abdominal profile', Focus],
    ['Improved confidence in clothing and swimwear', Heart],
    ['Greater comfort during daily activities', Users],
    ['Personalised and natural-looking results', Leaf],
  ]
  const faqs = [
    'Is mons pubis fullness a common concern?',
    'Will there be visible scars?',
    'What causes mons pubis fullness?',
    'How long is the recovery time?',
    'What treatment is right for me?',
    'Will the results look natural?',
  ]

  return (
    <section className="cd-section cd-mons-extras">
      <div className="cd-container">
        <section className="cd-mons-benefits-panel">
          <header className="cd-section-head cd-section-head-center">
            <p className="eyebrow">Patient information</p>
            <h2>Benefits of treatment</h2>
            <div className="cd-rule cd-rule-center" />
          </header>
          <div className="cd-mons-benefits-grid">
            {benefits.map(([label, Icon]) => (
              <div className="cd-mons-benefit" key={label}>
                <Icon size={28} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="cd-mons-faq-panel">
          <header className="cd-section-head cd-section-head-center">
            <p className="eyebrow">Patient information</p>
            <h2>Frequently asked questions</h2>
            <div className="cd-rule cd-rule-center" />
          </header>
          <div className="cd-mons-faq-grid">
            {faqs.map((question) => (
              <div className="cd-mons-faq-item" key={question}>
                <span>{question}</span>
                <Plus size={14} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

function ConcernsPage() {
  const [activeSlug, setActiveSlug] = useState(concernCategories[0].slug)
  const [detailedExpanded, setDetailedExpanded] = useState(false)
  const [detailedOverflows, setDetailedOverflows] = useState(false)
  const { openBooking } = useBooking()
  const explorerRef = useRef(null)
  const detailInnerRef = useRef(null)

  const routableCategories = concernCategories
    .map((category) => ({
      ...category,
      groups: category.groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => concernDetailSlugs[item] && concernBySlug[concernDetailSlugs[item]]),
        }))
        .filter((group) => group.items.length > 0),
    }))
    .filter((category) => category.groups.length > 0)
  const activeCategory = routableCategories.find((cat) => cat.slug === activeSlug) || routableCategories[0]

  const selectCategory = (slug) => {
    setActiveSlug(slug)
    explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const measure = () => {
      const el = detailInnerRef.current
      if (!el) return
      setDetailedExpanded(false)
      setDetailedOverflows(el.scrollHeight > 560 + 8)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [activeSlug])

  return (
    <div className="page-shell">
      <Topbar />
      <main className="concerns-page-main">
        <section className="concerns-page-section concerns-hero-band">
          <div className="container concerns-hero-inner">
            <motion.div
              className="concerns-hero-lockup"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow">Aesthetics &amp; Concerns</p>
              <h1>Aesthetic concerns, understood first.</h1>
              <p>
                Every face, body and scar is different — and so is every treatment. Explore the
                concerns patients bring to us, how each one is assessed, and the honest options
                for addressing it.
              </p>
              <div className="concerns-hero-actions">
                <button className="button button-dark" type="button" onClick={() => openBooking()}>
                  Book a consultation
                </button>
                <a className="button button-light" href="#concerns-grid">
                  Browse concerns
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="concerns-grid" className="concerns-page-section concerns-grid-section">
          <div className="container">
            <Reveal className="concerns-section-head">
              <p className="eyebrow">What brings you in?</p>
              <h2>Explore by area of concern</h2>
              <p>
                Select a part of the face or body to see the specific concerns we treat and how
                each is approached.
              </p>
            </Reveal>

            <div className="concerns-grid">
              {routableCategories.map((cat, index) => {
                const Icon = cat.icon
                const count = cat.groups.reduce((total, group) => total + group.items.length, 0)
                return (
                  <Reveal key={cat.slug} delay={index * 0.04} className="concerns-grid-card">
                    <button
                      type="button"
                      className={cat.slug === activeSlug ? 'is-selected' : ''}
                      aria-pressed={cat.slug === activeSlug}
                      onClick={() => selectCategory(cat.slug)}
                    >
                      <span className="concerns-card-icon">
                        <Icon size={22} />
                      </span>
                      <span className="concerns-card-body">
                        <span className="concerns-card-title">{cat.title}</span>
                        <span className="concerns-card-tagline">{cat.tagline}</span>
                        <span className="concerns-card-count">
                          {count} concerns <ChevronRight size={14} />
                        </span>
                      </span>
                    </button>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        <section
          id="concern-explorer"
          ref={explorerRef}
          className="concerns-page-section concerns-explorer-section"
        >
          <div className="container">
            <Reveal className="concerns-section-head">
              <p className="eyebrow">How we address each concern</p>
              <h2>Choose a concern. See how we approach it.</h2>
              <p>
                A genuine diagnosis comes before any treatment. Select a category to see the common
                concerns and the assessment-first approach behind each.
              </p>
            </Reveal>

            <div className="concerns-explorer">
              <nav className="concerns-explorer-nav" aria-label="Concern categories">
                {routableCategories.map((cat) => {
                  const Icon = cat.icon
                  const active = cat.slug === activeSlug
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      className={active ? 'is-active' : ''}
                      onClick={() => setActiveSlug(cat.slug)}
                    >
                      <Icon size={18} />
                      <span>{cat.title}</span>
                      <ChevronRight size={16} className="concerns-nav-arrow" />
                    </button>
                  )
                })}
              </nav>

              <div className="concerns-explorer-panel">
                {activeCategory && (
                  <motion.div
                    key={activeCategory.slug}
                    className="concerns-explorer-detail"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div
                      ref={detailInnerRef}
                      className={`concerns-explorer-scroll ${detailedOverflows && !detailedExpanded ? 'is-collapsed' : ''}`}
                    >
                      <div className="concerns-explorer-heading">
                        <div>
                          <p className="eyebrow">Selected area</p>
                          <h3>{activeCategory.title}</h3>
                        </div>
                        <span className="concerns-explorer-count">
                          {activeCategory.groups.reduce((total, group) => total + group.items.length, 0)} concerns
                        </span>
                      </div>
                      <p className="concerns-explorer-tagline">{activeCategory.tagline}</p>
                      <p className="concerns-explorer-blurb">{activeCategory.blurb}</p>

                      <div className="concerns-groups">
                        {activeCategory.groups.map((group) => (
                          <article key={group.title} className="concerns-group">
                            <h4>{group.title}</h4>
                            <ul className="concerns-group-items">
                              {group.items.map((item) => {
                                const detailSlug = concernDetailSlugs[item]
                                return (
                                  <li key={item}>
                                    {detailSlug ? (
                                      <a href={`/concern/${detailSlug}`} className="concern-detail-link">
                                        <Check size={14} />
                                        {item} <ChevronRight size={13} />
                                      </a>
                                    ) : (
                                      <>
                                        <Check size={14} />
                                        {item}
                                      </>
                                    )}
                                  </li>
                                )
                              })}
                            </ul>
                          </article>
                        ))}
                      </div>
                    </div>

                    {detailedOverflows && (
                      <div className="concerns-explorer-viewmore">
                        <button
                          type="button"
                          onClick={() => setDetailedExpanded((expanded) => !expanded)}
                        >
                          {detailedExpanded ? 'View less' : 'View more'}
                          <ChevronDown
                            size={15}
                            className={detailedExpanded ? 'is-flipped' : ''}
                          />
                        </button>
                      </div>
                    )}

                    <button
                      className="button button-dark concerns-explorer-cta"
                      type="button"
                      onClick={() => openBooking()}
                    >
                      Discuss this with the surgeon
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="concerns-page-section concerns-why-section">
          <div className="container">
            <Reveal className="concerns-section-head">
              <p className="eyebrow">Why choose us</p>
              <h2>Care built on training, honesty and follow-through</h2>
              <p>
                The same principles guide every consultation, whether the answer is surgical,
                minimally invasive or simply reassurance.
              </p>
            </Reveal>

            <div className="concerns-why-grid">
              {whyChooseUs.map((item, index) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.title} delay={index * 0.05} className="concerns-why-card">
                    <span className="concerns-why-icon">
                      <Icon size={22} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        <section className="concerns-page-section concerns-closing-section">
          <div className="container">
            <Reveal className="concerns-closing">
              <p className="eyebrow">Begin your journey</p>
              <h2>Not sure which concern to start with?</h2>
              <p>
                A consultation begins with listening. We map your concerns, examine the
                contributing anatomy, and recommend an honest, personalised plan — whether that
                plan is a treatment or a thoughtful “surgery is not the answer yet.”
              </p>
              <div className="concerns-closing-actions">
                <button className="button button-dark" type="button" onClick={() => openBooking()}>
                  Book a consultation
                </button>
                <ProcedureBrowseButton label="Browse procedures" />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}

const concernCauseIcons = { clock: Hourglass, waves: Waves, dna: Dna, brow: Eye, droplets: Droplets, sparkles: Sparkles }
const concernTreatmentIcons = { sparkles: Sparkles, droplets: Droplets, scalpel: Slice, user: UserCheck, waves: Waves }
const concernProcessIcons = [Users, ClipboardList, Syringe, ScanFace]
const concernBenefitIcons = [Eye, CircleDot, ScanFace, Leaf]
const concernNoticingIcons = [Eye, Focus, ScanFace, PenTool, ArrowLeftRight]
const concernTrustItems = [
  { icon: UserCheck, title: 'Expert Surgeons', detail: 'Highly trained specialists in aesthetic eye care.' },
  { icon: Lightbulb, title: 'Advanced Technology', detail: 'World-class equipment for safe, effective results.' },
  { icon: Network, title: 'Personalised Plans', detail: 'Solutions tailored to your unique needs.' },
  { icon: Leaf, title: 'Natural Results', detail: 'Refining your features, not changing you.' },
  { icon: Heart, title: 'Care You Can Rely On', detail: 'Guided care at every step of your journey.' },
]

const concernNavigatorGroups = concernPages.reduce((groups, page) => {
  ;(groups[page.category] = groups[page.category] || []).push(page)
  return groups
}, {})

function ConcernNavigator({ currentSlug }) {
  const [activeCategory, setActiveCategory] = useState(Object.keys(concernNavigatorGroups)[0])

  const categoryOrder = [
    'EYES', 'FOREHEAD & BROWS', 'FACE', 'NOSE', 'EARS', 'LIPS & MOUTH', 'SKIN QUALITY',
    'CHIN & JAWLINE', 'NECK', 'CHEST & BREASTS', 'ABDOMEN & WAIST', 'ARMS & UNDERARMS',
    'BUTTOCKS & THIGHS', 'LEGS & HANDS', 'HAIR & SCALP', 'INTIMATE & GENITAL CONCERNS',
    'SCARS & SKIN MARKS',
  ]

  return (
    <section className="cd-navigator-section">
      <div className="cd-container">
        <header className="cd-section-head cd-section-head-center">
          <p className="eyebrow">Explore more</p>
          <h2>Browse other concerns</h2>
          <p>
            Choose a category to navigate to the related concern pages. Every concern is diagnosed and treated on its own merits.
          </p>
        </header>

        <div className="cd-navigator">
          <nav className="cd-navigator-nav" aria-label="Concern categories">
            {categoryOrder
              .filter((cat) => concernNavigatorGroups[cat])
              .map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={cat === activeCategory ? 'is-active' : ''}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  <ChevronRight size={15} />
                </button>
              ))}
          </nav>

          <div className="cd-navigator-panel">
            {(concernNavigatorGroups[activeCategory] || []).map((page) => (
              <a
                key={page.slug}
                className={page.slug === currentSlug ? 'is-current' : ''}
                href={`/concern/${page.slug}`}
              >
                <span>{page.title}</span>
                <ChevronRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ReferenceConcernPage({ page }) {
  const { openBooking } = useBooking()
  const renderIcon = (Icon) => <Icon size={30} strokeWidth={1.7} />
  return (
    <div className={`page-shell reference-concern-page ${page.scar ? 'scar-concern-page' : ''}`}>
      <Topbar />
      <main className="reference-concern-main">
        <nav className="reference-breadcrumb container" aria-label="Breadcrumb">
          <a href="/">Home</a><ChevronRight size={14} />
          {page.breadcrumb.map((crumb, index) => <span key={crumb} className={index === page.breadcrumb.length - 1 ? 'current' : ''}><ChevronRight size={14} />{crumb}</span>)}
        </nav>

        <section className="reference-hero container">
          <div className="reference-hero-copy">
            <p className="reference-eyebrow">{page.category}</p><span className="reference-short-rule" />
            <h1>{page.title}</h1><h2>{page.tagline}</h2><p className="reference-description">{page.description}</p>
          </div>
          <aside className="reference-hero-card">
            <p className="reference-quote">“{page.quote}”</p><span className="reference-short-rule center" />
            <div className="reference-highlights">{page.highlights.map(([text, Icon]) => <div key={text}>{renderIcon(Icon)}<span>{text}</span></div>)}</div>
          </aside>
        </section>

          <ReferencePanel title={page.noticingTitle || 'What you may be noticing'} className="noticing-panel">
          <div className="reference-noticing-grid">{page.noticing.map((item) => { const [text, detail, MaybeIcon] = item; const Icon = MaybeIcon || detail; return <div key={text}>{renderIcon(Icon)}<span><strong>{text}</strong>{MaybeIcon && <small>{detail}</small>}</span></div> })}</div>
        </ReferencePanel>

        <section className="reference-two-col container">
          <ReferencePanel title="Why it happens">
            <p className="reference-panel-intro">{page.title} can occur due to a combination of factors, including:</p>
            <div className="reference-cause-grid">{page.causes.map((item) => { const [text, detail, MaybeIcon] = item; const Icon = MaybeIcon || detail; return <div key={text}>{renderIcon(Icon)}<span><strong>{text}</strong>{MaybeIcon && <small>{detail}</small>}</span></div> })}</div>
            <p className="reference-note">{page.causeNote}</p>
          </ReferencePanel>
          <ReferencePanel title="Treatment options">
            <p className="reference-panel-intro">Treatment is tailored to your individual concerns, anatomy and goals. Options include:</p>
            <div className="reference-treatment-list">{page.treatments.map(([title, text, Icon]) => <div key={title}>{renderIcon(Icon)}<p><strong>{title}</strong><span>{text}</span></p></div>)}</div>
            <p className="reference-note">{page.treatmentNote}</p>
          </ReferencePanel>
        </section>

        <ReferencePanel title={page.journeyTitle} className="journey-panel">
          <div className="reference-process-grid">{page.process.map(([title, text, Icon], index) => <div key={title}><div className="reference-process-top"><b>{index + 1}</b>{renderIcon(Icon)}</div><strong>{title}</strong><span>{text}</span></div>)}</div>
        </ReferencePanel>

        {page.benefits.length > 0 && <ReferencePanel title="Benefits of treatment" className="benefits-panel"><div className="reference-benefits-grid">{page.benefits.map(([text, Icon]) => <div key={text}>{renderIcon(Icon)}<span>{text}</span></div>)}</div></ReferencePanel>}

        <ReferencePanel title="Frequently asked questions" className="faq-panel"><div className="reference-faq-grid">{page.faqs.map((question) => <button type="button" key={question}><span>{question}</span><Plus size={17} /></button>)}</div></ReferencePanel>

        <section className="reference-cta container"><CalendarDays size={42} /><div><p>{page.cta}</p><span>Book a private and personalised consultation with our experts.</span></div><button type="button" onClick={() => openBooking()}>Book a consultation <ArrowRight size={18} /></button></section>
        <section className="reference-trust container">{[['Expert Care', 'Specialists in aesthetic and reconstructive procedures', UserCheck], ['Your Privacy', 'Confidential and discreet consultations', ShieldCheck], ['Support at Every Step', 'From consultation to recovery and beyond', Heart], ['Personalised Approach', 'Treatment tailored to your needs, anatomy and goals', Leaf]].map(([title, text, Icon]) => <div key={title}>{renderIcon(Icon)}<p><strong>{title}</strong><span>{text}</span></p></div>)}</section>
      </main><Footer /><FloatingContacts />
    </div>
  )
}

function MaleConcernPage({ page }) {
  const { openBooking } = useBooking()
  const icon = (Icon, size = 30) => <Icon size={size} strokeWidth={1.7} />
  const itemList = (items, className = 'reference-cause-grid') => <div className={className}>{items.map((item) => {
    const title = item[0]
    const detail = item[2] ? item[1] : ''
    const Icon = item[2] || item[1]
    return <div key={title}>{icon(Icon)}<span><strong>{title}</strong>{detail && <small>{detail}</small>}</span></div>
  })}</div>
  return (
    <div className={`page-shell reference-concern-page male-concern-page ${page.compact ? 'male-compact-page' : ''}`}><Topbar /><main className="reference-concern-main">
      <nav className="reference-breadcrumb container" aria-label="Breadcrumb"><a href="/">Home</a><ChevronRight size={14} />{page.breadcrumb.map((crumb, index) => <span key={crumb} className={index === page.breadcrumb.length - 1 ? 'current' : ''}><ChevronRight size={14} />{crumb}</span>)}</nav>
      <section className="reference-hero container"><div className="reference-hero-copy"><p className="reference-eyebrow">{page.category}</p><span className="reference-short-rule" /><h1>{page.title}</h1><h2>{page.tagline}</h2><p className="reference-description">{page.description}</p></div><aside className="reference-hero-card"><p className="reference-quote">“{page.quote}”</p><span className="reference-short-rule center" /><div className="reference-highlights">{page.highlights.map(([text, Icon]) => <div key={text}>{icon(Icon)}<span>{text}</span></div>)}</div></aside></section>
      <ReferencePanel title={page.compact ? 'Common signs and symptoms' : 'What you may be noticing'} className="noticing-panel"><div className="reference-noticing-grid">{page.noticing.map(([text, Icon]) => <div key={text}>{icon(Icon)}<span>{text}</span></div>)}</div></ReferencePanel>
      {page.intro && <section className="reference-two-col container male-intro-row"><ReferencePanel title={page.intro[0]}><p className="reference-body-copy">{page.intro[1]}</p></ReferencePanel><ReferencePanel title="Common signs and symptoms"><ul className="reference-bullet-list">{page.noticing.map(([text]) => <li key={text}>{text}</li>)}</ul></ReferencePanel></section>}
      <section className="reference-two-col container"><ReferencePanel title={page.causesTitle}><p className="reference-panel-intro">{page.causesDescription}</p>{itemList(page.causes)}{page.causeNote && <p className="reference-note">{page.causeNote}</p>}</ReferencePanel><ReferencePanel title="Treatment options"><p className="reference-panel-intro">{page.treatmentIntro}</p><div className="reference-treatment-list">{page.treatments.map(([title, text, Icon]) => <div key={title}>{icon(Icon)}<p><strong>{title}</strong><span>{text}</span></p></div>)}</div>{page.treatmentNote && <p className="reference-note">{page.treatmentNote}</p>}</ReferencePanel></section>
      <ReferencePanel title={page.processTitle} className="journey-panel"><div className="reference-process-grid">{page.process.map(([title, text, Icon], index) => <div key={title}><div className="reference-process-top"><b>{index + 1}</b>{icon(Icon)}</div><strong>{title}</strong><span>{text}</span></div>)}</div></ReferencePanel>
      {page.benefits && <ReferencePanel title="Benefits of treatment" className="benefits-panel"><div className="reference-benefits-grid">{page.benefits.map(([text, Icon]) => <div key={text}>{icon(Icon)}<span>{text}</span></div>)}</div></ReferencePanel>}
      <ReferencePanel title="Frequently asked questions" className="faq-panel"><div className="reference-faq-grid">{page.faqs.map((question) => <button type="button" key={question}><span>{question}</span><Plus size={17} /></button>)}</div></ReferencePanel>
      <section className="reference-cta container"><CalendarDays size={42} /><div><p>{page.cta}</p><span>Book a confidential consultation with our experts.</span></div><button type="button" onClick={() => openBooking()}>Book a consultation <ArrowRight size={18} /></button></section>
      <section className="reference-trust container">{[['Expert Care', 'Specialists in male intimate health and reconstructive surgery', UserCheck], ['Evidence-Based Approach', 'Safe, modern and effective treatments', Lightbulb], ['Privacy and Confidentiality', 'Your comfort and trust are our priority', ShieldCheck], ['Support at Every Step', 'From consultation to complete recovery', Heart]].map(([title, text, Icon]) => <div key={title}>{icon(Icon, 30)}<p><strong>{title}</strong><span>{text}</span></p></div>)}</section>
    </main><Footer /><FloatingContacts /></div>
  )
}

function ReferencePanel({ title, className = '', children }) {
  return <section className={`reference-panel container ${className}`}><header><span /><h2>{title}</h2><span /></header>{children}</section>
}

function ConcernDetailPage({ concernSlug }) {
  const page = concernBySlug[concernSlug]
  const { openBooking } = useBooking()

  if (referenceConcernBySlug[concernSlug]) return <ReferenceConcernPage page={referenceConcernBySlug[concernSlug]} />
  if (maleConcernBySlug[concernSlug]) return <MaleConcernPage page={maleConcernBySlug[concernSlug]} />
  if (scarConcernBySlug[concernSlug]) return <ReferenceConcernPage page={scarConcernBySlug[concernSlug]} />
  if (additionalScarConcernBySlug[concernSlug]) return <ReferenceConcernPage page={additionalScarConcernBySlug[concernSlug]} />
  if (additionalSkinConcernBySlug[concernSlug]) return <ReferenceConcernPage page={additionalSkinConcernBySlug[concernSlug]} />
  if (additionalHairConcernBySlug[concernSlug]) return <ReferenceConcernPage page={additionalHairConcernBySlug[concernSlug]} />

  if (!page) {
    return (
      <div className="page-shell">
        <Topbar />
        <main className="cd-main cd-404">
          <div className="cd-container">
            <p className="cd-eyebrow">Concerns</p>
            <h1 className="cd-hero-title">Concern not found</h1>
          </div>
        </main>
        <Footer />
        <FloatingContacts />
      </div>
    )
  }

  const pageData = page
  const hasCauses =
    (pageData.causes || []).length > 0 &&
    !pageData.causes.every((cause) => ['Individual anatomy', 'Life changes', 'Skin and tissue quality'].includes(cause.label))
  const visibleTreatments = (pageData.treatments || []).filter(
    (treatment) =>
      (treatment.items || []).length > 0 &&
      !(treatment.key === 'extracted' && treatment.items.length === 1 && treatment.items[0].startsWith('See the complete')),
  )
  const hasTreatments = visibleTreatments.length > 0

  return (
    <div className="page-shell">
      <Topbar />
        <main className={`cd-main ${['puffy-nipples-in-men', 'inverted-nipples'].includes(pageData.slug) ? 'cd-puffy-nipples-page' : ''} ${['enlarged-asymmetric-labia', 'labial-laxity', 'mons-pubis-fullness'].includes(pageData.slug) ? 'cd-labia-page' : ''} ${pageData.slug === 'mons-pubis-fullness' ? 'cd-mons-page' : ''}`}>
        <nav className="cd-breadcrumb cd-container" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span className="cd-breadcrumb-item">
            <ChevronRight size={13} className="cd-breadcrumb-chev" />
            <a href="/concerns">Concerns</a>
          </span>
          {pageData.breadcrumb.slice(1).map((crumb) => (
            <span key={crumb} className="cd-breadcrumb-item">
              <ChevronRight size={13} className="cd-breadcrumb-chev" />
              <span>{crumb}</span>
            </span>
          ))}
          <span className="cd-breadcrumb-item">
            <ChevronRight size={13} className="cd-breadcrumb-chev" />
            <span className="cd-breadcrumb-current">{pageData.title}</span>
          </span>
        </nav>

        {/* HERO */}
        <section className="cd-hero cd-container">
          <div className="cd-hero-left">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <p className="cd-eyebrow">{pageData.category}</p>
              <div className="cd-rule" />
              <h1 className="cd-hero-title">{pageData.title}</h1>
              <p className="cd-hero-desc">{pageData.description}</p>
            </motion.div>

            <div className="cd-benefits">
              {pageData.benefits.map((benefit, i) => {
                const Icon = concernBenefitIcons[i % concernBenefitIcons.length]
                return (
                  <div className="cd-benefit" key={benefit.title}>
                    <span className="cd-benefit-icon">
                      <Icon size={20} />
                    </span>
                    <div className="cd-benefit-text">
                      <strong>{benefit.title}</strong>
                      <span>{benefit.detail}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <motion.div
            className="cd-hero-right"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {['enlarged-asymmetric-labia', 'labial-laxity'].includes(pageData.slug) ? (
              <div className="cd-labia-hero-card">
                <span className="cd-labia-quote-mark">“</span>
                <p>
                  {pageData.slug === 'labial-laxity' ? <>Greater comfort.<br />Confidence in everyday life.</> : pageData.slug === 'mons-pubis-fullness' ? <>It’s a personal concern,<br />but you are not alone.<br />There are effective solutions.</> : <>Every body is different.<br />If it bothers you, there are<br />safe and effective options<br />to help.</>}
                </p>
                <span className="cd-rule cd-rule-center" />
                <span className="cd-labia-hero-note">Private, respectful and personalised care</span>
              </div>
            ) : ['puffy-nipples-in-men', 'inverted-nipples'].includes(pageData.slug) ? (
              <div className="cd-puffy-hero-card">
                <div className="cd-puffy-hero-orbit cd-puffy-hero-orbit-one" />
                <div className="cd-puffy-hero-orbit cd-puffy-hero-orbit-two" />
                <span className="cd-puffy-hero-icon"><ScanFace size={34} /></span>
                <span className="cd-puffy-hero-kicker">Private, precise assessment</span>
                <strong>Understand the cause.<br />Choose the right plan.</strong>
                <span className="cd-puffy-hero-note">
                  {pageData.slug === 'inverted-nipples' ? 'Nipple correction planned around your anatomy and goals.' : 'Chest contouring planned around your anatomy and goals.'}
                </span>
              </div>
            ) : (
              <BeforeAfter
                beforeImage={pageData.heroImage.before}
                afterImage={pageData.heroImage.after}
                alt={pageData.title}
              />
            )}
          </motion.div>
        </section>

        {/* WHAT YOU MAY BE NOTICING */}
        {pageData.noticing?.length > 0 && (
          <section className="cd-section cd-noticing">
            <div className="cd-container">
              <header className="cd-section-head cd-section-head-center">
                <h2>What you may be noticing</h2>
                <div className="cd-rule cd-rule-center" />
              </header>
              <Reveal className="cd-noticing-grid">
                {pageData.noticing.map((item, i) => {
                  const Icon = concernNoticingIcons[i % concernNoticingIcons.length]
                  return (
                    <article className="cd-card cd-noticing-card" key={item}>
                      <span className="cd-card-icon">
                        <Icon size={22} />
                      </span>
                      <p>{item}</p>
                    </article>
                  )
                })}
              </Reveal>
            </div>
          </section>
        )}

        {/* WHY IT HAPPENS + TREATMENT OPTIONS */}
        {(hasCauses || hasTreatments) && (
          <section className="cd-section cd-causes-section">
            <div
              className={`cd-container cd-causes-grid ${hasCauses && hasTreatments ? '' : hasCauses ? 'cd-causes-only' : 'cd-treatment-only'}`}
            >
              {hasCauses && (
                <div className="cd-causes-left">
                  <header className="cd-section-head cd-section-head-center">
                    <h2>Why it happens</h2>
                    <div className="cd-rule cd-rule-center" />
                  </header>
                  {pageData.causesDescription && <p className="cd-causes-desc">{pageData.causesDescription}</p>}
                  <Reveal className="cd-causes-grid-inner">
                    {pageData.causes.map((cause) => {
                      const Icon = concernCauseIcons[cause.icon] || Sparkles
                      return (
                        <div className="cd-cause" key={cause.label}>
                          <span className="cd-cause-icon">
                            <Icon size={24} />
                          </span>
                          <span>{cause.label}</span>
                        </div>
                      )
                    })}
                  </Reveal>
                </div>
              )}

              {hasTreatments && (
                <div className="cd-treatment-col">
                  <header className="cd-section-head cd-section-head-center">
                    <h2>Treatment options</h2>
                    <div className="cd-rule cd-rule-center" />
                  </header>
                  <Reveal className={`cd-treatment-grid cd-treatment-grid-${visibleTreatments.length}`}>
                    {visibleTreatments.map((treatment) => {
                      const Icon = concernTreatmentIcons[treatment.icon] || Sparkles
                      return (
                        <article className="cd-card cd-treatment-card" key={treatment.key}>
                          <span className="cd-card-icon">
                            <Icon size={22} />
                          </span>
                          <h3>{treatment.title}</h3>
                          <ul>
                            {treatment.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </article>
                      )
                    })}
                  </Reveal>
                </div>
              )}
            </div>
          </section>
        )}

        {/* HOW TREATMENT WORKS */}
        {pageData.process?.length > 0 && (
          <section className="cd-section cd-process-section">
            <div className="cd-container">
              <header className="cd-section-head cd-section-head-center">
                <p className="cd-section-kicker">Your journey, simplified</p>
                <h2>How treatment works</h2>
                <div className="cd-rule cd-rule-center" />
                <p className="cd-process-intro">
                  From your first conversation to your follow-up, every step is planned around your goals, comfort and safety.
                </p>
              </header>
              <Reveal className={`cd-process-grid cd-process-grid-${pageData.process.length}`}>
                {pageData.process.map((step, i) => {
                  const Icon = concernProcessIcons[i % concernProcessIcons.length]
                  return (
                    <div className="cd-process-step" key={step.title}>
                      <div className="cd-process-marker">
                        <span className="cd-process-num">{String(i + 1).padStart(2, '0')}</span>
                        <span className="cd-process-icon">
                          <Icon size={21} />
                        </span>
                      </div>
                      <div className="cd-process-copy">
                        <span className="cd-process-label">Step {i + 1}</span>
                        <h3>{step.title}</h3>
                        <p>{step.detail}</p>
                      </div>
                    </div>
                  )
                })}
              </Reveal>
            </div>
          </section>
        )}

        {pageData.slug === 'mons-pubis-fullness' ? (
          <MonsPubisExtras />
        ) : ['puffy-nipples-in-men', 'inverted-nipples'].includes(pageData.slug) ? (
          <EditorialConcernContent variant={pageData.slug === 'inverted-nipples' ? 'inverted' : 'puffy'} />
        ) : pageData.extractedContent && (
          <ExtractedConcernContent
            content={pageData.extractedContent}
            showFirstHeading={['enlarged-asymmetric-labia', 'labial-laxity'].includes(pageData.slug)}
            excludeTitles={[pageData.title, 'What you may be noticing', 'Why it happens', 'Treatment options', 'How treatment works', 'Consultation CTA', 'Call to action', 'Care principles']}
          />
        )}

        {/* CONSULTATION CTA */}
        <section className="cd-cta-section">
          <div className="cd-container cd-cta">
            <div className="cd-cta-icon-wrap">
              <span className="cd-cta-icon">
                <CalendarCheck size={27} />
              </span>
              <span className="cd-cta-line" />
            </div>
            <div className="cd-cta-text">
              <span className="cd-cta-kicker">Let’s find your best next step</span>
              <h2>Not sure which treatment is right for you?</h2>
              <p>Book a personalised consultation with our experts.</p>
            </div>
            <div className="cd-cta-action">
              <button className="cd-cta-button" type="button" onClick={() => openBooking()}>
                Book a consultation <ArrowRight size={15} />
              </button>
              <span className="cd-cta-note">No pressure · Personalised advice</span>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="cd-section cd-trust-section">
          <div className="cd-container cd-trust-grid">
            {concernTrustItems.map((item) => {
              const Icon = item.icon
              return (
                <div className="cd-trust-item" key={item.title}>
                  <span className="cd-trust-icon">
                    <Icon size={22} />
                  </span>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
              )
            })}
          </div>
        </section>

        {/* BROWSE OTHER CONCERNS */}
        <ConcernNavigator currentSlug={page.slug} />
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}
function ContactPage() {
  const { openBooking } = useBooking()
  const tileLinks = {
    Call: 'tel:+919463628269',
    Email: 'mailto:ankitaggarwal5995@gmail.com',
  }

  return (
    <div className="page-shell">
      <Topbar />
      <main className="blog-page-main">
        <section className="blog-page-section blog-page-hero">
          <div className="container">
            <Reveal className="blog-page-hero-lockup">
              <p className="eyebrow">Contact</p>
              <h1>Get in Touch</h1>
              <p>
                Call the clinic, send a message or book a consultation. We will confirm your
                slot and share the pre-visit checklist.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="blog-page-section">
          <div className="container">
            <div className="bento-grid contact-bento">
              {contactTiles.map((item, index) => {
                const Icon = item.icon
                const href = tileLinks[item.label]
                return (
                  <Reveal key={item.label} delay={index * 0.06} className="bento-card contact-card">
                    <Icon size={20} />
                    <div className="contact-card-copy">
                      <span className="card-label">{item.label}</span>
                      <h3>{href ? <a href={href}>{item.value}</a> : item.value}</h3>
                    </div>
                  </Reveal>
                )
              })}

              <Reveal delay={0.24} className="bento-card contact-cta span-wide">
                <Star size={18} />
                <h3>Book a consultation</h3>
                <p>Fill a short form and our team will get back to you to confirm your appointment.</p>
                <button className="button button-dark" type="button" onClick={() => openBooking()}>
                  Book a Consultation
                </button>
                <div className="hero-actions">
                  <a className="button button-dark" href="tel:+919463628269">Call now</a>
                  <a className="button button-dark" href="https://wa.me/919463628269" target="_blank" rel="noreferrer">WhatsApp</a>
                  <a className="button button-dark" href="https://share.google/XMIlQsqL9wvrCfqOo" target="_blank" rel="noreferrer">Google Profile</a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}
function App() {
  const [route, setRoute] = useState(getRoute)
  const reviewsSliderRef = useRef(null)
  const { openBooking } = useBooking()

  const slideReviews = (direction) => {
    const slider = reviewsSliderRef.current
    if (!slider) return

    const card = slider.querySelector('.reviews-slide')
    const gap = 22
    const slideWidth = card ? card.getBoundingClientRect().width + gap : slider.clientWidth * 0.85

    slider.scrollBy({
      left: direction * slideWidth,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const onRouteChange = () => setRoute(getRoute())
    const onHashChange = () => setRoute(getRoute())
    window.addEventListener('popstate', onRouteChange)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('popstate', onRouteChange)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  useEffect(() => {
    const seo = getRouteSEO(route, { blogPosts, concernBySlug, serviceCategories, nonSurgicalProcedurePages })
    const breadcrumbs = []
    if (route.type === 'service' && seo.title.includes('|')) {
      breadcrumbs.push(
        { name: 'Home', url: 'https://www.drankitaggarwal.com/' },
        { name: 'Procedures', url: 'https://www.drankitaggarwal.com/' },
        { name: seo.title.split(' in Chandigarh |')[0], url: `https://www.drankitaggarwal.com${seo.path}` },
      )
    } else if (route.type === 'concern' && !seo.noindex) {
      breadcrumbs.push(
        { name: 'Home', url: 'https://www.drankitaggarwal.com/' },
        { name: 'Concerns', url: 'https://www.drankitaggarwal.com/concerns' },
        { name: seo.title.split(' |')[0], url: `https://www.drankitaggarwal.com${seo.path}` },
      )
    } else if (route.type === 'blog-post' && !seo.noindex) {
      breadcrumbs.push(
        { name: 'Home', url: 'https://www.drankitaggarwal.com/' },
        { name: 'Blog', url: 'https://www.drankitaggarwal.com/blog' },
        { name: seo.title.split(' |')[0], url: `https://www.drankitaggarwal.com${seo.path}` },
      )
    }
    updateSEO({ ...seo, jsonLd: buildPageSchemas({ article: seo.article, breadcrumbs }) })
  }, [route])

  useEffect(() => {
    if (route.type === 'home' && route.anchor) {
      const el = document.getElementById(route.anchor)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [route])

  const isNonSurgicalRoute =
    route.type === 'service' &&
    Object.values(nonSurgicalProcedurePages).some(
      (page) => page.slug === route.slug || page.treatments.some((treatment) => treatment.id === route.slug),
    )

  if (isNonSurgicalRoute) {
    return <NonSurgicalProcedurePage slug={route.slug} />
  }

  if (route.type === 'service') {
    return <ServicePage route={route} />
  }

  if (route.type === 'concern') {
    return <ConcernDetailPage concernSlug={route.slug} />
  }

  if (route.type === 'about-me') {
    return <AboutMePage />
  }

  if (route.type === 'concerns') {
    return <ConcernsPage />
  }
  if (route.type === 'contact') {
    return <ContactPage />
  }
  if (route.type === 'blog') {
    return <BlogPage />
  }

  if (route.type === 'blog-post') {
    return <BlogPostPage slug={route.slug} />
  }

  if (route.type === 'not-found') {
    return <NotFoundPage />
  }

  return (
    <div className="page-shell">
      <Topbar />

      <main>
        <SectionShell id="hero" sectionClass="section-hero no-pin" panelClass="panel-hero">
          <Reveal className="hero-stage">
            <picture>
              <source media="(min-width: 761px)" srcSet="/doctor_landscape.jpeg" />
              <img src="/surgeon.jpeg" alt="Surgical consultation" />
            </picture>
            <div className="container hero-overlay-shell">
              <div className="hero-overlay">
                <h2 className="hero-name">Dr. Ankit Aggarwal</h2>
                <h3 className="hero-title">Plastic, Reconstructive & Aesthetic Surgeon</h3>
                <h3 className="hero-tagline">Exceptional, Yet You.</h3>
                <h5 className="hero-text">
                  Transforming lives through exceptional surgical expertise, personalised
                  care &amp; meticulous attention to detail.
                </h5>
                <div className="hero-actions">
                  <button className="button button-dark" type="button" onClick={() => openBooking()}>
                    Book a Consultation
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </SectionShell>

        <SectionShell id="about" sectionClass="section-cream no-pin" panelClass="panel-soft">
          <div className="container">
            <div className="about-a-layout">
              <Reveal className="about-a-text">
                <p className="eyebrow">About me</p>
                <h2>Every Journey begins somewhere.</h2>
                <p>
                  I grew up in Punjab believing that dedication and hard work could open doors far
                  beyond one&rsquo;s beginnings. That belief has guided every step of my medical
                  journey.
                </p>
                <p>
                  I completed my undergraduate medical training at <span className="text-highlight">GMC,
                  Patiala</span>, and General Surgery residency from{' '}
                  <span className="text-highlight">PGIMER, Chandigarh</span>. Driven by an
                  unwavering passion for reconstructive and aesthetic surgery, I then joined the
                  MCh Plastic Surgery programme at{' '}
                  <span className="text-highlight">AIIMS, New Delhi</span>, graduating First and
                  receiving the <span className="text-highlight">Gold Medal</span>.
                </p>
                <p>
                  My academic journey also led to opportunities for advanced training beyond
                  residency, including a clinical observership at{' '}
                  <span className="text-highlight">Brigham and Women&rsquo;s Hospital, Harvard Medical
                  School</span>, and the MRCS Part I examination of the Royal College of Surgeons
                  of England, followed by{' '}
                  <span className="text-highlight">two distinct IAAPS fellowships</span>.
                </p>
              </Reveal>

              <Reveal delay={0.12} className="about-a-photo">
                <img src="/doctor_photo.jpeg" alt="Dr. Ankit Aggarwal" />
              </Reveal>
            </div>
          </div>
        </SectionShell>

        <SectionShell staticMode id="journey" sectionClass="section-cream" panelClass="panel-soft">
          <div className="container">
            <Reveal className="philosophy-head">
              <p className="eyebrow">The Practice Philosophy</p>
              <h2>Precision, balance, and results that feel like you.</h2>
              <p>
                Where surgical precision, personalisation, and meticulous attention to detail
                come together to create results that feel natural, balanced, and distinctly you.
              </p>
              <div className="philosophy-cta">
                <a className="inline-link philosophy-link" href="#contact">
                  Explore Our procedures --&gt;
                </a>
                <h3>Start your journey</h3>
                <p>Explore your options with a personalised consultation</p>
              </div>
            </Reveal>

            <div className="ba-grid">
              {beforeAfterCases.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06} className="ba-card">
                  <BeforeAfterSlider before={item.before} after={item.after} alt={item.title} />
                  <h3>{item.title}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </SectionShell>

        <SectionShell id="diabetic-foot" sectionClass="section-cream no-pin" panelClass="panel-soft">
          <div className="container">
            <div className="about-a-layout">
              <Reveal className="about-a-text">
                <p className="eyebrow">Specialised Care</p>
                <h2>Diabetic Foot Management.</h2>
                <p>
                  Comprehensive care for diabetic foot complications, from early-stage wound prevention
                  to advanced reconstructive surgery. Expert management of ulcers, infections, and
                  limb-threatening conditions.
                </p>
                <p>
                  With specialized training in wound care and limb salvage, we offer personalised
                  treatment plans that combine surgical precision with long-term recovery strategies
                  to help patients regain mobility and quality of life.
                </p>
                <div className="philosophy-cta">
                  <button
                    className="button button-dark"
                    type="button"
                    onClick={() => openBooking()}
                  >
                    Book a Consultation
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </SectionShell>

        <SectionShell staticMode sectionClass="section-cream" panelClass="panel-reviews-dark">
          <div className="container">
            <Reveal className="reviews-band">
              <p className="eyebrow">Google Reviews</p>
              <h2>Experiences shared by patients who trusted us with their care</h2>
              <p>
                Read what patients have shared about their experience, results, and care journey.
              </p>
            </Reveal>

            <div className="reviews-slider-shell">
              <button
                className="reviews-nav reviews-nav-prev"
                type="button"
                onClick={() => slideReviews(-1)}
                aria-label="Show previous reviews"
              >
                <ChevronLeft size={18} />
              </button>

              <div ref={reviewsSliderRef} className="reviews-slider" aria-label="Patient reviews" onWheel={(e) => { if (e.deltaY !== 0) { e.currentTarget.scrollBy({ left: e.deltaY, behavior: 'auto' }); e.preventDefault(); } }}>
                {googleReviews.map((review, index) => (
                  <Reveal key={`${review.name}-${index}`} delay={index * 0.05} className="reviews-slide">
                    <ReviewCard review={review} />
                  </Reveal>
                ))}
              </div>

              <button
                className="reviews-nav reviews-nav-next"
                type="button"
                onClick={() => slideReviews(1)}
                aria-label="Show next reviews"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <Reveal className="reviews-footer" delay={0.16}>
              <a
                className="button button-dark"
                href="https://share.google/XMIlQsqL9wvrCfqOo"
                target="_blank"
                rel="noreferrer"
              >
                View Google Profile
              </a>
            </Reveal>
          </div>
        </SectionShell>

        <SectionShell id="blog" sectionClass="section-blog no-pin" panelClass="panel-blog">
          <div className="container">
            <div className="blog-shell">
              <Reveal className="section-heading-block blog-heading">
                <p className="eyebrow">Blog</p>
                <h2>The Latest Insights & Updates</h2>
                <p>
                  Editorial-style reading cards for treatment planning, recovery guidance, and subtle aesthetic decision-making.
                </p>
              </Reveal>

              <div className="blog-editorial-grid">
                {blogPosts.map((post, index) => (
                  <Reveal
                    key={post.id}
                    delay={index * 0.06}
                    className={`blog-card ${index === 0 ? 'blog-card-featured' : 'blog-card-compact'}`}
                  >
                    <div className="blog-image">
                      <img src={post.image} alt={post.title} />
                    </div>
                    <div className="blog-content">
                      <div className="blog-meta-row">
                        <span className="blog-tag">{post.category}</span>
                        <span className="blog-read-time">{post.readTime}</span>
                      </div>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                      <div className="blog-footer-row">
                        <span className="blog-date">{post.date}</span>
                        <a href={`/blog/${post.slug}`} className="inline-link blog-inline-link">
                          Read article <ChevronRight size={16} />
                        </a>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.22} className="blog-actions">
                <a className="button button-dark" href="/blog">
                  View All Blog Posts
                </a>
              </Reveal>
            </div>
          </div>
        </SectionShell>

        <SectionShell id="contact" sectionClass="section-contact no-pin" panelClass="panel-contact">
          <div className="container">
            <Reveal className="section-heading-block contact-heading-block">
              <p className="eyebrow">Get in touch</p>
              <h2>Contact us</h2>
            </Reveal>

            <div className="bento-grid contact-bento">
              {contactTiles.map((item, index) => {
                const Icon = item.icon

                return (
                  <Reveal key={item.label} delay={index * 0.06} className="bento-card contact-card">
                    <Icon size={20} />
                    <div className="contact-card-copy">
                      <span className="card-label">{item.label}</span>
                      <h3>{item.value}</h3>
                    </div>
                  </Reveal>
                )
              })}
              <Reveal delay={0.24} className="bento-card contact-cta span-wide">
                <Star size={18} />
                <h3>Prefer to book in person?</h3>
                <p>
                  Call the clinic directly or send a message — we will confirm your slot and
                  share the pre-visit checklist.
                </p>
                <a className="button button-dark" href="tel:+919463628269">
                  Call now
                </a>
              </Reveal>
            </div>
          </div>
        </SectionShell>
      </main>
      <Footer />
      <FloatingContacts />
    </div>
  )
}

export default App
