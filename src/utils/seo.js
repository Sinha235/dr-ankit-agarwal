const SITE_URL = 'https://www.drankitaggarwal.com/'
const DEFAULT_TITLE = 'Dr. Ankit Aggarwal | Plastic Surgeon in Chandigarh'
const DEFAULT_DESCRIPTION =
  'Dr. Ankit Aggarwal is a plastic surgeon serving patients in Chandigarh and the Tricity. Explore procedures, concerns, treatment information and consultation options.'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

function addJsonLd(data) {
  document.head.querySelectorAll('script[data-seo-jsonld="true"]').forEach((node) => node.remove())
  if (!data) return
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.dataset.seoJsonld = 'true'
  script.textContent = JSON.stringify(data)
  document.head.appendChild(script)
}

export function updateSEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = '/doctor_landscape.jpeg',
  type = 'website',
  jsonLd = null,
  noindex = false,
}) {
  const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
  const canonicalUrl = new URL(cleanPath, SITE_URL).toString()
  const imageUrl = new URL(image, SITE_URL).toString()
  document.title = title
  upsertMeta('name', 'description', description)
  upsertMeta('name', 'robots', noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large')
  upsertMeta('property', 'og:type', type)
  upsertMeta('property', 'og:site_name', 'Dr. Ankit Aggarwal')
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:url', canonicalUrl)
  upsertMeta('property', 'og:image', imageUrl)
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)
  upsertMeta('name', 'twitter:image', imageUrl)
  upsertLink('canonical', canonicalUrl)
  addJsonLd(jsonLd)
}

export { SITE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION }
