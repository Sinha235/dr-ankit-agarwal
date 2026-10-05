/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Loader2, Send, X } from 'lucide-react'
import { serviceCategories } from '../data/siteContent'

const COOLDOWN_MS = 30000
const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
let lastSubmitAt = 0

const BookingContext = createContext(null)

export function useBooking() {
  return useContext(BookingContext)
}

const procedureOptions = serviceCategories.flatMap((cat) =>
  cat.services.map((service) => ({ title: service.title, slug: service.slug })),
)

function BookingModal({ isOpen, onClose, prefill }) {
  const mountedAt = useRef(0)
  const [cooldownLeft, setCooldownLeft] = useState(() => {
    const remaining = lastSubmitAt + COOLDOWN_MS - Date.now()
    return remaining > 0 ? remaining : 0
  })
  const [form, setForm] = useState(() => ({
    name: prefill?.name || '',
    phone: prefill?.phone || '',
    email: prefill?.email || '',
    procedure: prefill?.procedure || '',
    website: '',
  }))
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isOpen) return
    mountedAt.current = Date.now()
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
  }, [isOpen, onClose])

  useEffect(() => {
    if (cooldownLeft <= 0) return
    const id = setTimeout(() => {
      const remaining = lastSubmitAt + COOLDOWN_MS - Date.now()
      setCooldownLeft(remaining > 0 ? remaining : 0)
    }, 1000)
    return () => clearTimeout(id)
  }, [cooldownLeft])

  if (!isOpen) return null

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const validate = (values) => {
    const name = values.name.trim()
    const phone = values.phone.trim()
    const email = values.email.trim()

    if (name.length < 2) return 'Please enter your full name.'
    if (!/^[\p{L}\p{M}'’. -]+$/u.test(name)) return 'Please enter a valid name.'
    if (!phone) return 'Please enter your phone number.'
    if (
      phone.replace(/\D/g, '').length < 7 ||
      phone.replace(/\D/g, '').length > 15 ||
      !/^\+?[\d\s().-]+$/.test(phone)
    ) {
      return 'Please enter a valid phone number.'
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
      return 'Please enter a valid email address.'
    }
    return null
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (cooldownLeft > 0) return

    const validationError = validate(form)
    if (validationError) {
      setError(validationError)
      return
    }

    setStatus('submitting')
    setError('')

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      procedure: form.procedure.trim(),
      website: '',
      ts: mountedAt.current,
    }

    try {
      const response = await fetch(`${API_BASE}/api/book-consultation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const contentType = response.headers.get('content-type') || ''
      let data
      if (contentType.includes('application/json')) {
        data = await response.json()
      } else {
        throw new Error('Service unavailable. Please try again later.')
      }

      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      lastSubmitAt = Date.now()
      setCooldownLeft(COOLDOWN_MS)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
      setStatus('idle')
    }
  }

  const procedure = form.procedure
  const options = procedure
    ? [{ title: procedure, slug: '' }, ...procedureOptions.filter((opt) => opt.title !== procedure)]
    : procedureOptions

  return (
    <div className="booking-overlay" onClick={onClose}>
      <div
        className="booking-panel"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Book a consultation"
      >
        <button className="booking-close" type="button" aria-label="Close" onClick={onClose}>
          <X size={20} />
        </button>

        {status === 'success' ? (
          <div className="booking-success">
            <span className="booking-success-icon">
              <CheckCircle2 size={30} />
            </span>
            <p className="eyebrow">Request sent</p>
            <h2>Thank you, {form.name.split(' ')[0] || 'friend'}.</h2>
            <p>
              Your consultation request has been received. The clinic will reach out to you
              shortly to confirm your appointment.
            </p>
            <button className="button button-dark" type="button" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow">Book a consultation</p>
            <h2 className="booking-title">Begin your journey.</h2>

            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="booking-field">
                <label htmlFor="booking-name">Full name *</label>
                <input
                  id="booking-name"
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="booking-field-row">
                <div className="booking-field">
                  <label htmlFor="booking-phone">Phone *</label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="Your phone number"
                    required
                  />
                </div>
                <div className="booking-field">
                  <label htmlFor="booking-email">Email</label>
                  <input
                    id="booking-email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="booking-field">
                <label htmlFor="booking-procedure">Procedure / Concern</label>
                <select id="booking-procedure" value={form.procedure} onChange={update('procedure')}>
                  {options.map((opt) => (
                    <option key={`${opt.slug}-${opt.title}`} value={opt.title}>
                      {opt.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking-honeypot" aria-hidden="true">
                <label htmlFor="booking-website">Website</label>
                <input
                  id="booking-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website || ''}
                  onChange={update('website')}
                />
              </div>

              {error && <p className="booking-error">{error}</p>}

              {!error && cooldownLeft > 0 && status === 'idle' && (
                <p className="booking-cooldown">
                  Please wait {Math.ceil(cooldownLeft / 1000)}s before sending another request.
                </p>
              )}

              <button
                className="button button-dark booking-submit"
                type="submit"
                disabled={status === 'submitting' || cooldownLeft > 0}
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={16} className="booking-spin" /> Sending request...
                  </>
                ) : (
                  <>
                    Request a consultation <Send size={16} />
                  </>
                )}
              </button>
              <p className="booking-note">
                Your details are used only to arrange your consultation.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [prefill, setPrefill] = useState({})
  const [session, setSession] = useState(0)

  const openBooking = useCallback((opts = {}) => {
    setSession((value) => value + 1)
    setPrefill(opts)
    setIsOpen(true)
  }, [])

  const closeBooking = useCallback(() => setIsOpen(false), [])

  const value = useMemo(() => ({ openBooking, closeBooking }), [openBooking, closeBooking])

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingModal key={session} isOpen={isOpen} onClose={closeBooking} prefill={prefill} />
    </BookingContext.Provider>
  )
}