import { SITE_URL } from './seo'

export function buildWebSiteSchema() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Dr. Ankit Aggarwal', url: SITE_URL }
}

export function buildPhysicianSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: 'Dr. Ankit Aggarwal',
    url: SITE_URL,
    medicalSpecialty: 'PlasticSurgery',
  }
}

export function buildArticleSchema(post) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Person', name: 'Dr. Ankit Aggarwal' },
    publisher: { '@type': 'Person', name: 'Dr. Ankit Aggarwal' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}blog/${post.slug}` },
  }
  const date = post.date ? new Date(post.date) : null
  if (date && !Number.isNaN(date.getTime())) schema.datePublished = date.toISOString().slice(0, 10)
  return schema
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: item.url })),
  }
}

export function buildPageSchemas({ article, breadcrumbs = [] } = {}) {
  return [buildWebSiteSchema(), buildPhysicianSchema(), ...(article ? [buildArticleSchema(article)] : []), ...(breadcrumbs.length ? [buildBreadcrumbSchema(breadcrumbs)] : [])]
}
