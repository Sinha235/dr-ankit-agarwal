import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { Resend } from 'resend'



const app = express()
const PORT = Number(process.env.PORT) || 8787

const RESEND_API_KEY = process.env.RESEND_API_KEY
const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL 
const REPLY_TO_EMAIL = process.env.REPLY_TO_EMAIL || RECIPIENT_EMAIL
const FROM_EMAIL = process.env.FROM_EMAIL 
const FROM_NAME = process.env.FROM_NAME || 'Dr. Ankit Aggarwal Website'

const PUBLIC_BASE_URL = process.env.PUBLIC_BASE_URL || process.env.APP_URL
const KEEP_ALIVE_INTERVAL_MS = Math.max(
  Number(process.env.KEEP_ALIVE_INTERVAL_MS) || 600_000,
  60_000,
)
const KEEP_ALIVE_ENABLED = process.env.DISABLE_KEEP_ALIVE !== 'true'

// ---------------------------------------------------------------------------
// Security baseline
// ---------------------------------------------------------------------------
app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : false)
app.use(
  helmet({
    frameguard: false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'blob:'],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"],
      },
    },
  }),
)
const allowedOrigins = [
  'http://localhost:5173',
  'https://drankitaggarwal.com',
  'https://www.drankitaggarwal.com',
  'https://dr-ankit-agarwal.vercel.app',
]

app.use(
  cors({
    origin: allowedOrigins,
  }),
)
app.use(express.json({ limit: '256kb' }))

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const NAME_RE = /^[\p{L}\p{M}'’.\- ]+$/u
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+]?[\d\s().-]+$/
const PROCEDURE_RE = /^[\p{L}\p{N}\s/&().,''"+ -]+$/u

function escHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function cleanInput(value, maxLen) {
  const cleaned = String(value ?? '').replace(
    // eslint-disable-next-line no-control-regex
    /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,
    '',
  )
  return cleaned.trim().slice(0, maxLen)
}

// Per-email / per-phone throttle so one address cannot spam the form
const throttleStore = new Map()

function throttleCheck(key, limit = 3, windowMs = 60 * 60 * 1000) {
  const now = Date.now()
  const timestamps = (throttleStore.get(key) || []).filter((t) => now - t < windowMs)
  if (timestamps.length >= limit) {
    throttleStore.set(key, timestamps)
    return { blocked: true }
  }
  timestamps.push(now)
  throttleStore.set(key, timestamps)
  return { blocked: false }
}

// Prune stale throttle entries so the map never grows unbounded
setInterval(() => {
  const cutoff = Date.now() - 60 * 60 * 1000
  for (const [key, timestamps] of throttleStore.entries()) {
    const recent = timestamps.filter((t) => t > cutoff)
    if (recent.length === 0) throttleStore.delete(key)
    else throttleStore.set(key, recent)
  }
}, 5 * 60 * 1000).unref()

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null

const sendClinicEmail = async (payload) => {
  const { name, phone, email, procedure, date, message } = payload

  const lines = [
    `New consultation request from the website.`,
    ``,
    `Name: ${name || 'Not provided'}`,
    `Phone: ${phone || 'Not provided'}`,
    `Email: ${email || 'Not provided'}`,
    `Procedure / Concern: ${procedure || 'General consultation'}`,
    `Preferred date: ${date || 'Not specified'}`,
    ``,
    `Message:`,
    message || 'No message.',
  ].join('\n')

  return resend.emails.send({
    from: `${FROM_NAME} <${FROM_EMAIL}>`,
    to: [RECIPIENT_EMAIL],
    reply_to: REPLY_TO_EMAIL,
    subject: `New consultation request — ${name || 'New lead'}`,
    text: lines,
  })
}

const sendWelcomeEmail = async (payload) => {
  const { name, phone, email, procedure, date, message } = payload
  const firstName = escHtml(String(name || '').trim().split(' ')[0] || 'there')

  const html = `
    <div style="font-family: Georgia, 'Times New Roman', serif; max-width: 560px; margin: 0 auto; padding: 32px 24px; color: #2a241c;">
      <div style="text-align: center; padding-bottom: 20px; border-bottom: 2px solid #b99a3a;">
        <span style="font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #b99a3a;">Dr. Ankit Aggarwal</span>
        <p style="margin: 6px 0 0; font-size: 12px; color: #8a8377;">Plastic, Reconstructive &amp; Aesthetic Surgeon</p>
      </div>

      <h1 style="font-size: 24px; margin: 28px 0 12px;">Thank you, ${firstName}.</h1>
      <p style="font-size: 15px; line-height: 1.7; color: #4a443a;">We have received your consultation request. Here is a summary of the details you submitted:</p>

      <table style="width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 14px;">
        <tr>
          <td style="padding: 10px 12px; background: #f6eee4; color: #8a8377; width: 45%;">Name</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f0e6d8;">${escHtml(name || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; background: #f6eee4; color: #8a8377;">Phone</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f0e6d8;">${escHtml(phone || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; background: #f6eee4; color: #8a8377;">Email</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f0e6d8;">${escHtml(email || 'Not provided')}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; background: #f6eee4; color: #8a8377;">Procedure / Concern</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f0e6d8;">${escHtml(procedure || 'General consultation')}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; background: #f6eee4; color: #8a8377;">Preferred date</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #f0e6d8;">${escHtml(date || 'Not specified')}</td>
        </tr>
        ${message
          ? `<tr>
              <td style="padding: 10px 12px; background: #f6eee4; color: #8a8377;">Message</td>
              <td style="padding: 10px 12px;">${escHtml(message)}</td>
            </tr>`
          : ''}
      </table>

      <p style="font-size: 15px; line-height: 1.7; color: #4a443a;">Our team will review your request and reach out to you shortly to confirm your appointment. If you have any questions in the meantime, please feel free to reply to this email.</p>

      <div style="text-align: center; margin-top: 28px; padding-top: 18px; border-top: 1px solid #f0e6d8; font-size: 12px; color: #8a8377;">
        <p style="margin: 4px 0;">18, Block J, Saket, New Delhi — 110017</p>
        <p style="margin: 4px 0;">+91 78883 60920</p>
      </div>
    </div>
  `

  return resend.emails.send({
    from: `${FROM_NAME} <${FROM_EMAIL}>`,
    to: [email],
    reply_to: REPLY_TO_EMAIL,
    subject: 'Thank you — your consultation request has been received',
    html,
  })
}

// ---------------------------------------------------------------------------
// Rate limiters
// ---------------------------------------------------------------------------
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, error: 'Too many requests. Please try again later.' },
})

const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 6,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, error: 'Too many requests from this device. Please try again later.' },
})

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
app.use('/api', generalLimiter)

app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  })
})

app.post('/api/book-consultation', bookingLimiter, async (req, res) => {
  try {
    const body = req.body
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ ok: false, error: 'Invalid request.' })
    }

    // Honeypot — silently drop bot submissions without tipping them off
    if (String(body.website || body.company || '').trim()) {
      console.warn('[booking] Honeypot triggered from', req.ip)
      return res
        .status(200)
        .json({ ok: true, message: 'Request sent. We will be in touch shortly.' })
    }

    // Anti-spam: minimum time between form open and submit
    const submittedAt = Number(body.ts)
    if (!Number.isFinite(submittedAt) || Date.now() - submittedAt < 2500) {
      return res.status(429).json({ ok: false, error: 'Submission too fast. Please try again.' })
    }

    // Validate name
    let name = cleanInput(body.name, 100)
    if (!name || name.length < 2) {
      return res.status(400).json({ ok: false, error: 'Please provide your full name.' })
    }
    if (!NAME_RE.test(name)) {
      return res.status(400).json({ ok: false, error: 'Name contains invalid characters.' })
    }

    // Validate phone — optional but must be valid if provided
    let phone = cleanInput(body.phone, 20)
    if (phone) {
      if (!PHONE_RE.test(phone)) {
        return res.status(400).json({ ok: false, error: 'Please provide a valid phone number.' })
      }
      const phoneDigits = phone.replace(/\D/g, '')
      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        return res
          .status(400)
          .json({ ok: false, error: 'Phone number must be between 7 and 15 digits.' })
      }
    }

    // Validate email — optional but must be valid if provided
    let email = cleanInput(body.email, 254)
    if (email) {
      email = email.toLowerCase()
      if (email.length < 5 || email.length > 254 || !EMAIL_RE.test(email)) {
        return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' })
      }
    }

    // Require at least one contact method
    if (!email && !phone) {
      return res
        .status(400)
        .json({ ok: false, error: 'Please provide an email or phone number so we can reach you.' })
    }

    // Validate procedure — optional
    let procedure = cleanInput(body.procedure, 150)
    if (procedure && !PROCEDURE_RE.test(procedure)) {
      return res.status(400).json({ ok: false, error: 'Procedure contains invalid characters.' })
    }
    if (!procedure) procedure = 'General consultation'

    // Validate date — optional free-text date (length-limited, control-stripped)
    let date = cleanInput(body.date, 50)

    // Validate message — optional
    let message = cleanInput(body.message, 2000)

    // Per-email / per-phone rate limiting
    if (email) {
      const emailCheck = throttleCheck(`email:${email}`)
      if (emailCheck.blocked) {
        return res.status(429).json({
          ok: false,
          error: 'You have submitted too many requests. Please try again later.',
        })
      }
    }

    if (phone) {
      const phoneCheck = throttleCheck(`phone:${phone.replace(/\D/g, '')}`)
      if (phoneCheck.blocked) {
        return res.status(429).json({
          ok: false,
          error: 'You have submitted too many requests. Please try again later.',
        })
      }
    }

    const cleaned = { name, phone, email, procedure, date, message }

    if (!resend || !RESEND_API_KEY) {
      console.warn('[booking] RESEND_API_KEY not configured — booking not sent.')
      return res
        .status(200)
        .json({ ok: true, message: 'Booking received (email not configured).' })
    }

    const clinicResult = await sendClinicEmail(cleaned)
    if (clinicResult.error) {
      console.error('[booking] Resend error:', clinicResult.error)
      return res
        .status(500)
        .json({ ok: false, error: 'Failed to send the email. Please try again.' })
    }

    if (email) {
      const welcomeResult = await sendWelcomeEmail(cleaned)
      if (welcomeResult.error) {
        console.error(`[booking] Welcome email to "${email}" failed:`, welcomeResult.error)
      }
    }

    return res
      .status(200)
      .json({ ok: true, message: 'Request sent. We will be in touch shortly.' })
  } catch (err) {
    console.error('[booking] Unexpected error:', err)
    return res
      .status(500)
      .json({ ok: false, error: 'Something went wrong. Please try again.' })
  }
})

// Unknown /api routes
app.use('/api', (req, res) => {
  res.status(404).json({ ok: false, error: 'Endpoint not found.' })
})

// Body-parse and generic error handling
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, error: 'Request too large.' })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, error: 'Invalid JSON.' })
  }
  console.error('[server] Unhandled error:', err)
  return res.status(500).json({ ok: false, error: 'Internal server error.' })
})



// ---------------------------------------------------------------------------
// Keep-alive — pings our own health endpoint every 10 minutes by default
// so free-tier hosts (Render, Railway, etc.) don't spin the server down.
// ---------------------------------------------------------------------------
function startKeepAlive() {
  const baseUrl = PUBLIC_BASE_URL || `http://localhost:${PORT}`
  const healthUrl = `${baseUrl.replace(/\/$/, '')}/api/health`

  const ping = async () => {
    try {
      const response = await fetch(healthUrl, {
        method: 'GET',
        signal: AbortSignal.timeout(15_000),
      })
      if (!response.ok) {
        console.warn(`[keepalive] Health check failed: status ${response.status}`)
      } else {
        console.log(`[keepalive] Ping successful at ${new Date().toISOString()}`)
      }
    } catch (err) {
      console.warn(`[keepalive] Ping failed: ${err.message}`)
    }
  }

  setInterval(ping, KEEP_ALIVE_INTERVAL_MS)
  console.log(
    `[keepalive] Enabled — pinging ${healthUrl} every ${Math.round(KEEP_ALIVE_INTERVAL_MS / 60000)} minutes`,
  )
}

app.listen(PORT,'0.0.0.0', () => {
  console.log(`[server] listening on http://localhost:${PORT}`)
  if (!RESEND_API_KEY) {
    console.warn('[server] RESEND_API_KEY is not set — booking emails will not be sent.')
  }
  if (FROM_EMAIL.endsWith('resend.dev')) {
    console.warn(
      `[server] FROM_EMAIL "${FROM_EMAIL}" is Resend's test sender — Patient confirmation emails ` +
        'will only reach your own account mailbox. Set FROM_EMAIL to your verified domain sender ' +
        '(e.g. appointments@your-domain.com) to deliver to real patients.',
    )
  }
  if (KEEP_ALIVE_ENABLED) {
    startKeepAlive()
  }
})