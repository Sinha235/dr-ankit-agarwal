import { useState } from 'react'
import { ArrowLeft, Check, ChevronDown, ChevronRight, X } from 'lucide-react'
import { nonSurgicalProcedurePages } from '../data/nonSurgicalProcedurePages'
import { Footer, Topbar } from './siteSections'
import { useBooking } from './BookingModal'

function NspFaq({ items }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="spectrum-faq-container nsp-faq">
      {items.map((item, index) => (
        <div key={item.q} className="spectrum-faq-item">
          <button
            className={`spectrum-faq-question ${openIndex === index ? 'is-active' : ''}`}
            type="button"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span>{item.q}</span>
            <ChevronDown
              size={16}
              className={`spectrum-faq-chevron ${openIndex === index ? 'rotated' : ''}`}
            />
          </button>
          <div className={`spectrum-faq-answer ${openIndex === index ? 'open' : ''}`}>
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function NspImages({ images = [], alt }) {
  if (images.length === 0) return null
  return (
    <div className="nsp-images">
      {images.map((src) => (
        <figure key={src} className="nsp-image">
          <img src={src} alt={alt} loading="lazy" />
        </figure>
      ))}
    </div>
  )
}

function NspFlow({ value }) {
  const parts = value.split('→').map((part) => part.trim())
  if (parts.length === 1) {
    return <p className="nsp-flow">{value}</p>
  }
  return (
    <p className="nsp-flow">
      {parts.map((part, index) => (
        <span key={`${part}-${index}`} className="nsp-flow-item">
          {index > 0 && <ChevronRight size={16} className="nsp-flow-arrow" />}
          {part}
        </span>
      ))}
    </p>
  )
}

function NspBlock({ block }) {
  switch (block.type) {
    case 'heading':
      return <h3 className="nsp-block-heading">{block.value}</h3>
    case 'subhead':
      return <h4 className="nsp-block-subhead">{block.value}</h4>
    case 'para':
      return <p className="nsp-para">{block.value}</p>
    case 'bullets':
      return (
        <ul className="nsp-bullets">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'cards':
      return (
        <div className="nsp-cards-grid">
          {block.items.map((card) => (
            <article key={card.title} className="nsp-card">
              <h5>{card.title}</h5>
              {card.text && <p>{card.text}</p>}
            </article>
          ))}
        </div>
      )
    case 'flow':
      return <NspFlow value={block.value} />
    case 'callout':
      return <p className="nsp-callout">{block.value}</p>
    case 'steps':
      return (
        <ol className="nsp-steps">
          {block.steps.map((step, index) => (
            <li key={step.title} className="nsp-step">
              <span className="step-pill">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h5>{step.title}</h5>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      )
    case 'dodont':
      return (
        <div className="nsp-rules">
          <div className="nsp-rule nsp-rule-do">
            <h5>Do</h5>
            <ul>
              {block.do.map((item) => (
                <li key={item}>
                  <Check size={14} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="nsp-rule nsp-rule-dont">
            <h5>Avoid</h5>
            <ul>
              {block.dont.map((item) => (
                <li key={item}>
                  <X size={14} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    case 'table':
      return (
        <div className="nsp-table-wrap">
          <table className="nsp-table">
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`${row[0]}-${rowIndex}`}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${cell}-${cellIndex}`} className={cellIndex === 0 ? 'nsp-table-first' : ''}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'faq':
      return <NspFaq items={block.items} />
    case 'image':
      return (
        <figure className="nsp-content-image">
          <img src={block.src} alt={block.alt || ''} loading="lazy" />
        </figure>
      )
    default:
      return null
  }
}

function NspTreatment({ treatment, index }) {
  const contentImageIndex = treatment.blocks.findIndex((block) => block.type === 'image')
  const hasContentImage = contentImageIndex !== -1
  const visibleBlocks = treatment.blocks.filter((block, blockIndex) => {
    if (block.type === 'image') return blockIndex === contentImageIndex
    return true
  })

  return (
    <article id={treatment.id} className="nsp-treatment">
      <div className="nsp-treatment-intro-layout">
        <div className="nsp-treatment-head">
          <span className="step-pill">Treatment {String(index + 1).padStart(2, '0')}</span>
          <h2>{treatment.title}</h2>
          <p className="nsp-treatment-tagline">{treatment.tagline}</p>
          {treatment.intro.map((paragraph) => (
            <p key={paragraph} className="nsp-treatment-intro">
              {paragraph}
            </p>
          ))}
        </div>

        {!hasContentImage && treatment.images.length > 0 && (
          <NspImages images={treatment.images.slice(0, 1)} alt={treatment.title} />
        )}
      </div>

      <div className="nsp-treatment-content">
        {treatment.glance.length > 0 && (
          <aside className="nsp-glance-section">
            <p className="nsp-side-label">Treatment details</p>
            <h3 className="nsp-block-heading">At a glance</h3>
            <div className="glance-grid">
              {treatment.glance.map((item) => (
                <div key={item.label} className="glance-card">
                  <span className="card-label">{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </aside>
        )}

        <div className="nsp-blocks">
          {visibleBlocks.map((block, blockIndex) => (
            <NspBlock key={`${block.type}-${blockIndex}`} block={block} />
          ))}
        </div>
      </div>
    </article>
  )
}

function NonSurgicalProcedurePage({ slug }) {
  const sourcePage = nonSurgicalProcedurePages[slug]
  const page = sourcePage || Object.values(nonSurgicalProcedurePages).find((candidate) =>
    candidate.treatments.some((treatment) => treatment.id === slug),
  )
  const selectedTreatment = sourcePage
    ? sourcePage.treatments[0]
    : page?.treatments.find((treatment) => treatment.id === slug)
  const { openBooking } = useBooking()

  if (!page) {
    return (
      <div className="page-shell">
        <Topbar />
        <main className="service-main">
          <div className="container service-container">
              <a className="service-back" href="/">
              <ArrowLeft size={16} /> Back to home
            </a>
            <h1 className="service-not-found">Treatment not found</h1>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="page-shell nsp-page">
      <Topbar />
      <main className="service-main nsp-main">
        <section className="static-section nsp-hero-section">
          <div className="chapter-panel panel-soft">
            <div className="container">
              <div className="service-hero-head nsp-hero-head">
                <a className="service-back" href="/">
                  <ArrowLeft size={16} /> Back to home
                </a>
              </div>
              <div className="service-hero-layout nsp-hero-layout">
                <div className="service-hero-text">
                  <p className="eyebrow">Non-Surgical Treatments</p>
                  <h1 className="procedure-title">{selectedTreatment?.title || page.title}</h1>
                  <p className="service-tagline">{page.intro}</p>
                  <p className="procedure-definition-text">
                    Personalised non-surgical care designed around your features, skin health and
                    long-term goals.
                  </p>
                  <button className="button button-dark" type="button" onClick={() => openBooking()}>
                    Book a consultation
                  </button>
                </div>
                <div className="service-hero-photo nsp-hero-photo">
                  <NspImages
                    images={[selectedTreatment?.cover || page.heroImages?.[0]].filter(Boolean)}
                    alt={selectedTreatment?.title || page.title}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {(selectedTreatment ? [selectedTreatment] : page.treatments).map((treatment, index) => (
          <section
            key={treatment.id}
            id={`${treatment.id}-section`}
            className={`static-section nsp-treatment-section ${index % 2 === 0 ? 'nsp-panel-warm' : 'nsp-panel-soft'}`}
          >
            <div className="container">
              <NspTreatment treatment={treatment} index={index} />
            </div>
          </section>
        ))}

        <section className="static-section nsp-closing-section">
          <div className="chapter-panel panel-dark">
            <div className="container">
              <div className="nsp-closing">
                <p className="eyebrow">Begin your journey</p>
                <h2>Not sure which treatment fits?</h2>
                <p>
                  Every plan begins with a detailed consultation. We assess the skin, the anatomy
                  and the goal — and recommend an honest, personalised plan.
                </p>
                <button className="button button-dark" type="button" onClick={() => openBooking()}>
                  Book a consultation
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default NonSurgicalProcedurePage
