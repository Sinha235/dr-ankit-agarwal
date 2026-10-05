import fs from 'node:fs'
import path from 'node:path'
import { blogPosts, serviceCategories } from '../src/data/siteContent.js'
import { concernPages } from '../src/data/concernPagesData.js'
import { nonSurgicalProcedurePages } from '../src/data/nonSurgicalProcedurePages.js'

const SITE_URL = 'https://www.drankitaggarwal.com'
const urls = new Set(['/', '/about-me', '/concerns', '/blog', '/contact'])
const add = (value) => {
  if (typeof value === 'string' && /^[a-z0-9-]+$/.test(value)) urls.add(`/procedure/${value}`)
}

serviceCategories.flatMap((category) => category.services || []).forEach((service) => add(service.slug))
Object.values(nonSurgicalProcedurePages).forEach((page) => {
  add(page.slug)
  ;(page.treatments || []).forEach((treatment) => add(treatment.id))
})
concernPages.forEach((concern) => {
  if (typeof concern.slug === 'string' && /^[a-z0-9-]+$/.test(concern.slug)) urls.add(`/concern/${concern.slug}`)
})
blogPosts.forEach((post) => {
  if (typeof post.slug === 'string' && /^[a-z0-9-]+$/.test(post.slug)) urls.add(`/blog/${post.slug}`)
})

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls].sort().map((url) => `  <url>\n    <loc>${SITE_URL}${url}</loc>\n  </url>`).join('\n')}
</urlset>\n`

const output = path.resolve('public/sitemap.xml')
fs.mkdirSync(path.dirname(output), { recursive: true })
fs.writeFileSync(output, xml)
console.log(`Generated ${urls.size} sitemap URLs at ${output}`)
