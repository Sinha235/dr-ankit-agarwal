# Dr. Ankit Aggarwal — Exact SEO Fix Plan for Codex

Repository:
https://github.com/Tejsvapandey1/Dr.AnkitAgarwal

Live site:
https://www.drankitaggarwal.com/

## Important: this is based on the current repository

I inspected the current public repository structure and the relevant source files.

Current architecture:
- React 19 + Vite 8
- Custom pathname router in `src/utils/routes.js`
- Main application is concentrated in `src/App.jsx`
- `src/App.jsx` is ~2,575 source lines
- `src/data/siteContent.js` is ~3,785 source lines
- `vercel.json` rewrites public routes to `/index.html`
- `package.json` includes `helmet`, but the frontend currently does not appear to use React Helmet for page metadata
- `src/App.jsx` already contains a `getDocumentTitle(route)` helper, but the current source search shows it is not being used to update `document.title`
- `index.html` currently contains only the global title plus basic favicon/viewport metadata

Do NOT migrate to Next.js for this task.

---

# 1. Current issues found

## A. `index.html` has only a global title

Current:

```html
<title>Dr. Ankit Aggarwal | Plastic Surgeon Chandigarh Tricity</title>
```

There is no static:
- meta description
- canonical
- Open Graph metadata
- Twitter/X card metadata
- theme/author/robots metadata where appropriate

The current body is only:

```html
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```

This is confirmed in the repository's `index.html`.

### Fix

Update `index.html` with a strong baseline homepage metadata set.

Use the preferred canonical origin:

```text
https://www.drankitaggarwal.com/
```

Recommended baseline:

```html
<meta
  name="description"
  content="Dr. Ankit Aggarwal is a plastic surgeon serving patients in Chandigarh and the Tricity. Explore procedures, concerns, treatment information and consultation options."
/>

<link rel="canonical" href="https://www.drankitaggarwal.com/" />

<meta property="og:type" content="website" />
<meta property="og:site_name" content="Dr. Ankit Aggarwal" />
<meta
  property="og:title"
  content="Dr. Ankit Aggarwal | Plastic Surgeon in Chandigarh"
/>
<meta
  property="og:description"
  content="Explore plastic surgery procedures, concerns, treatment information and consultation options with Dr. Ankit Aggarwal."
/>
<meta property="og:url" content="https://www.drankitaggarwal.com/" />
<meta property="og:image" content="https://www.drankitaggarwal.com/og-image.jpg" />

<meta name="twitter:card" content="summary_large_image" />
<meta
  name="twitter:title"
  content="Dr. Ankit Aggarwal | Plastic Surgeon in Chandigarh"
/>
<meta
  name="twitter:description"
  content="Plastic surgery procedures, concerns, treatment information and consultation options."
/>
<meta name="twitter:image" content="https://www.drankitaggarwal.com/og-image.jpg" />
```

IMPORTANT:
- Only use `/og-image.jpg` if that file actually exists.
- If there is no suitable social image, create/use an existing appropriate image rather than inventing a broken URL.
- Do not make unsupported claims.

---

# 2. `src/utils/routes.js` is the routing source of truth

Current route parser:

```js
if (routePath === '/about-me') return { type: 'about-me' }

if (routePath === '/concerns') return { type: 'concerns' }

if (routePath === '/blog') return { type: 'blog' }

const blogMatch = routePath.match(/^\/blog\/([\w-]+)/)

const match = routePath.match(/^\/(procedure|concern)\/([\w-]+)/)
```

This is the correct place to understand the application's public route model.

Do NOT introduce React Router just for SEO.

Keep this custom router.

Public route types currently include:

```text
/
 /about-me
 /concerns
 /blog
 /blog/:slug
 /procedure/:slug
 /concern/:slug
```

The service route additionally carries a `category` property, although the regex currently matches `procedure` as the category.

Use the existing route utility instead of creating a second routing system.

---

# 3. `src/App.jsx` already has a title helper — use it properly

The repository already contains:

```js
const siteTitle = 'Dr. Ankit Aggarwal | Plastic Surgeon Chandigarh Tricity'

function getDocumentTitle(route) {
  if (route.type === 'home') return siteTitle

  if (route.type === 'about-me') {
    return `About Dr. Ankit Aggarwal | Plastic Surgeon Chandigarh Tricity`
  }

  if (route.type === 'blog') {
    return `Blog | ${siteTitle}`
  }

  if (route.type === 'blog-post') {
    const post = blogPosts.find((item) => item.slug === route.slug)
    return post
      ? `${post.title} | ${siteTitle}`
      : `Article not found | ${siteTitle}`
  }

  if (route.type === 'concerns') return `Concerns | ${siteTitle}`

  if (route.type === 'concern') {
    const concern = concernBySlug[route.slug]
    return concern
      ? `${concern.title} | ${siteTitle}`
      : `Concern not found | ${siteTitle}`
  }

  if (route.type === 'service') {
    const treatment = Object.values(nonSurgicalProcedurePages)
      .flatMap((page) => page.treatments)
      .find((item) => item.id === route.slug)

    const service = serviceCategories
      .flatMap((category) => category.services)
      .find((item) => item.slug === route.slug)

    return `${treatment?.title || service?.title || 'Procedure'} | ${siteTitle}`
  }

  if (route.type === 'not-found') return `Page not found | ${siteTitle}`

  return siteTitle
}
```

This is good groundwork.

### Problem

The current repository search shows this helper is not actually connected to a metadata update.

Do not leave this as dead code.

---

# 4. Create a dedicated SEO utility

Create:

```text
src/utils/seo.js
```

Use a small dependency-free implementation.

Do NOT add React Helmet unless there is a specific reason.

Recommended implementation:

```js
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

function removeManagedJsonLd() {
  document.head
    .querySelectorAll('script[data-seo-jsonld="true"]')
    .forEach((node) => node.remove())
}

function addJsonLd(data) {
  removeManagedJsonLd()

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
  image = '/og-image.jpg',
  type = 'website',
  jsonLd = null,
}) {
  const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
  const canonicalUrl = new URL(cleanPath, SITE_URL).toString()
  const imageUrl = new URL(image, SITE_URL).toString()

  document.title = title

  upsertMeta('name', 'description', description)
  upsertMeta('name', 'robots', 'index,follow,max-image-preview:large')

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
```

If an existing SEO utility exists after a deeper repository audit, extend it instead of creating a duplicate.

---

# 5. Add route-specific SEO data

Do not hard-code a giant switch statement with hundreds of pages.

Create:

```text
src/utils/seoData.js
```

The function should derive metadata from the application's existing data.

Example:

```js
export function getRouteSEO(route, data) {
  const {
    siteTitle,
    blogPosts,
    concernBySlug,
    serviceCategories,
    nonSurgicalProcedurePages,
  } = data

  if (route.type === 'home') {
    return {
      title: 'Dr. Ankit Aggarwal | Plastic Surgeon in Chandigarh',
      description:
        'Dr. Ankit Aggarwal is a plastic surgeon serving patients in Chandigarh and the Tricity. Explore procedures, concerns, treatment information and consultation options.',
      path: '/',
      type: 'website',
    }
  }

  if (route.type === 'about-me') {
    return {
      title: 'About Dr. Ankit Aggarwal | Plastic Surgeon',
      description:
        'Learn about Dr. Ankit Aggarwal, his clinical background, professional work, research, publications and approach to plastic surgery.',
      path: '/about-me',
      type: 'profile',
    }
  }

  if (route.type === 'concerns') {
    return {
      title: 'Plastic Surgery Concerns | Dr. Ankit Aggarwal',
      description:
        'Explore common aesthetic and reconstructive concerns and learn about available treatment approaches.',
      path: '/concerns',
      type: 'website',
    }
  }

  if (route.type === 'blog') {
    return {
      title: 'Plastic Surgery Blog | Dr. Ankit Aggarwal',
      description:
        'Read practical information about plastic surgery procedures, recovery, treatment planning and aesthetic decision-making.',
      path: '/blog',
      type: 'website',
    }
  }

  if (route.type === 'blog-post') {
    const post = blogPosts.find((item) => item.slug === route.slug)

    if (!post) {
      return {
        title: 'Article Not Found | Dr. Ankit Aggarwal',
        description: 'The requested article could not be found.',
        path: `/blog/${route.slug}`,
        type: 'website',
        noindex: true,
      }
    }

    return {
      title: `${post.title} | Dr. Ankit Aggarwal`,
      description: post.excerpt,
      path: `/blog/${post.slug}`,
      image: post.image,
      type: 'article',
      article: post,
    }
  }

  if (route.type === 'concern') {
    const concern = concernBySlug[route.slug]

    if (!concern) {
      return {
        title: 'Concern Not Found | Dr. Ankit Aggarwal',
        description: 'The requested page could not be found.',
        path: `/concern/${route.slug}`,
        noindex: true,
      }
    }

    return {
      title: `${concern.title} | Dr. Ankit Aggarwal`,
      description: getConcernDescription(concern),
      path: `/concern/${route.slug}`,
      type: 'website',
    }
  }

  if (route.type === 'service') {
    const treatment = Object.values(nonSurgicalProcedurePages)
      .flatMap((page) => page.treatments)
      .find((item) => item.id === route.slug)

    const service = serviceCategories
      .flatMap((category) => category.services)
      .find((item) => item.slug === route.slug)

    const title = treatment?.title || service?.title

    if (!title) {
      return {
        title: 'Procedure Not Found | Dr. Ankit Aggarwal',
        description: 'The requested procedure page could not be found.',
        path: `/procedure/${route.slug}`,
        noindex: true,
      }
    }

    return {
      title: `${title} in Chandigarh | Dr. Ankit Aggarwal`,
      description: getServiceDescription(treatment || service),
      path: `/procedure/${route.slug}`,
      type: 'website',
    }
  }

  return {
    title: 'Page Not Found | Dr. Ankit Aggarwal',
    description: 'The requested page could not be found.',
    path: '/',
    noindex: true,
  }
}
```

Do not use the placeholder helper functions above without implementing them.

For descriptions:
- Prefer existing `tagline`, `definition`, `excerpt`, or page-specific introductory text.
- Keep descriptions concise and natural.
- Do not invent medical claims.
- Do not repeatedly add "best", "top", "#1", etc.

---

# 6. Connect SEO to the main application

`src/App.jsx` already imports:

```js
import { useEffect, useRef, useState } from 'react'
```

so no new React dependency is necessary.

The application already imports:

```js
import { getRoute } from './utils/routes'
```

Use the route object as the single source of truth.

Add:

```js
import { updateSEO } from './utils/seo'
import { getRouteSEO } from './utils/seoData'
```

Then, in the top-level application component that determines the current route, add an effect similar to:

```js
const route = getRoute()

useEffect(() => {
  const seo = getRouteSEO(route, {
    siteTitle,
    blogPosts,
    concernBySlug,
    serviceCategories,
    nonSurgicalProcedurePages,
  })

  updateSEO(seo)
}, [route.type, route.slug, route.category])
```

IMPORTANT:

If the current App implementation already has a route state/effect, integrate into that instead of calling `getRoute()` unnecessarily on every render.

Do not create competing route state.

---

# 7. Canonical handling

Every indexable route should receive:

```html
<link rel="canonical" href="https://www.drankitaggarwal.com/..." />
```

Use the `www` host.

Examples:

```text
https://www.drankitaggarwal.com/
https://www.drankitaggarwal.com/about-me
https://www.drankitaggarwal.com/concerns
https://www.drankitaggarwal.com/blog
https://www.drankitaggarwal.com/blog/example-post
https://www.drankitaggarwal.com/procedure/example
https://www.drankitaggarwal.com/concern/example
```

Do not canonicalize every page to the homepage.

---

# 8. JSON-LD: add safe structured data

Create:

```text
src/utils/structuredData.js
```

Use a safe baseline.

## Website

```js
export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Dr. Ankit Aggarwal',
    url: 'https://www.drankitaggarwal.com/',
  }
}
```

## Physician

Use only information that is verified by the website.

```js
export function buildPhysicianSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: 'Dr. Ankit Aggarwal',
    url: 'https://www.drankitaggarwal.com/',
    medicalSpecialty: 'PlasticSurgery',
  }
}
```

If the repository contains verified clinic address, phone, hospital, qualifications or social profile data, those may be added.

Do NOT invent anything.

---

# 9. Blog structured data

For blog posts, create `Article` JSON-LD using the actual post data.

Example:

```js
export function buildArticleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: 'Dr. Ankit Aggarwal',
    },
    publisher: {
      '@type': 'Person',
      name: 'Dr. Ankit Aggarwal',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.drankitaggarwal.com/blog/${post.slug}`,
    },
  }
}
```

Only include `datePublished` if `post.date` is a valid actual publication date.

If the current `post.date` is presentation text rather than an ISO date, normalize it before putting it in JSON-LD.

Do not fabricate dates.

---

# 10. Breadcrumbs

For nested pages, consider adding `BreadcrumbList`.

Example:

```js
{
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.drankitaggarwal.com/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Procedures',
      item: 'https://www.drankitaggarwal.com/',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: service.title,
      item: canonicalUrl,
    },
  ],
}
```

Only add visible breadcrumbs if they fit the existing design.

Do not add fake breadcrumb URLs.

---

# 11. Procedure pages are already structurally good

`ServicePage` already has strong semantic content:

- `<h1>` procedure title
- definition
- "Procedure at a glance"
- options
- comparison table
- step-by-step procedure
- recovery timeline
- risks
- FAQ
- consultation CTA

This is valuable.

Do NOT rewrite these pages just to add keywords.

The current service page contains:

```jsx
<h1 className="procedure-title">{service.title}</h1>
```

and multiple semantic `<h2>` sections.

Keep this structure.

The main missing improvement is route-specific metadata/canonical/schema.

---

# 12. Fix the current ServicePage hard-coded sentence

The current `ServicePage` contains:

```jsx
<p className="why-needed-label">
  A facelift is designed to improve several common signs of facial ageing, including:
</p>
```

This appears inside a generic service component.

That means a non-facelift procedure may potentially display a facelift-specific sentence.

Fix this.

Use a data-driven value:

```jsx
<p className="why-needed-label">
  {details.whyNeeded.label}
</p>
```

or only render the sentence when a page-specific label exists.

This is both a content-quality and SEO issue.

Do not allow generic procedure templates to accidentally contain unrelated procedure-specific text.

---

# 13. Blog page is already reasonably semantic

The current blog listing contains:

```jsx
<h1>The Latest Insights & Updates</h1>
```

and each post uses:

```jsx
<h3>{post.title}</h3>
<p>{post.excerpt}</p>
```

The cards use real links:

```jsx
<a href={`/blog/${post.slug}`}>
```

Keep those links.

Do not replace them with buttons.

For the blog page:
- keep one H1
- make post titles descriptive
- use article-specific metadata
- add Article JSON-LD to individual blog posts
- add canonical URLs
- preserve publication dates where factual

---

# 14. Blog post page

`BlogPostPage` already resolves:

```js
const post = blogPosts.find((p) => p.slug === slug)
const body = blogPostBodies[slug]
```

This makes it straightforward to generate route-specific metadata.

For an article:
- title = actual post title
- description = actual excerpt
- canonical = `/blog/${slug}`
- image = actual post image
- JSON-LD = Article
- H1 = actual article title

Do not use generic metadata for every blog post.

---

# 15. About page H1

Current About page has:

```jsx
<h1>Crafting Confidence Through</h1>
<h2>Precision and Compassion.</h2>
```

Visually this may be intentional.

For SEO semantics, consider changing to:

```jsx
<h1>About Dr. Ankit Aggarwal</h1>
<p className="about-hero-subtitle">
  Precision and Compassion in Plastic Surgery
</p>
```

If preserving the exact visual design is important, keep the existing visual layout but make the semantic H1 meaningful.

Do not force keywords unnaturally.

---

# 16. Image SEO

The repository already does several things correctly.

For example:

```jsx
<img src="/about_me.png" alt="Dr. Ankit Aggarwal portrait" />
```

and procedure images use:

```jsx
<img src={src} alt={service.title} />
```

The About gallery also already uses lazy loading and dimensions:

```jsx
loading={index === 0 ? 'eager' : 'lazy'}
fetchPriority={index === 0 ? 'high' : 'low'}
width="400"
height="400"
```

Keep this approach.

Audit remaining images for:
- meaningful alt text
- width/height
- lazy loading below the fold
- no lazy loading for important LCP image
- compression
- modern image formats where practical

Do not keyword-stuff alt attributes.

---

# 17. Fix `vercel.json` carefully

Current `vercel.json` rewrites:

```json
"/procedure/:path*" -> "/index.html"
"/concern/:path*" -> "/index.html"
"/about-me" -> "/index.html"
"/concerns" -> "/index.html"
"/blog/:path*" -> "/index.html"
"/(.*)" -> "/index.html"
```

This is necessary for the custom SPA router.

Do NOT remove SPA rewrites without testing direct URLs.

However, make sure static files such as:

```text
/robots.txt
/sitemap.xml
/favicon
/images
```

are not accidentally rewritten to the app shell.

If Vercel's routing behavior already excludes existing static files, preserve it.

After deployment test:

```text
/robots.txt
/sitemap.xml
/favicon
```

and representative application routes.

---

# 18. Create `public/robots.txt`

Create:

```text
public/robots.txt
```

with:

```txt
User-agent: *
Allow: /

Sitemap: https://www.drankitaggarwal.com/sitemap.xml
```

Do not block JS/CSS/images.

---

# 19. Create `public/sitemap.xml`

Because the site uses a custom data-driven router, do NOT manually invent hundreds of URLs.

Build the sitemap from the actual route/data sources.

Preferred implementation:

Create:

```text
scripts/generate-sitemap.mjs
```

and generate:

```text
public/sitemap.xml
```

during the build.

The generator should derive URLs from:
- `/`
- `/about-me`
- `/concerns`
- all actual service/procedure slugs
- all actual concern slugs
- `/blog`
- all actual blog slugs

Do not include:
- invalid routes
- "not found" routes
- duplicate URLs
- hash fragments
- query strings
- private routes

Add an npm script:

```json
"generate:sitemap": "node scripts/generate-sitemap.mjs"
```

Change build to:

```json
"build": "npm run generate:sitemap && vite build"
```

Before implementing this, inspect the exact exports from:
- `src/data/siteContent.js`
- `src/data/nonSurgicalProcedurePages.js`
- `src/data/concernPagesData.js`
- `src/data/blogContent.js`

Use the existing exports rather than duplicating slug lists.

If importing these files in Node causes browser-only dependency problems, create a small generated route manifest instead of forcing browser modules into the Node script.

---

# 20. Sitemap generator example

The final implementation should look conceptually like:

```js
import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = 'https://www.drankitaggarwal.com'

const urls = new Set([
  '/',
  '/about-me',
  '/concerns',
  '/blog',
])

// Add actual routes from the existing data sources.
// Do not invent routes.

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls]
  .sort()
  .map(
    (url) => `  <url>
    <loc>${SITE_URL}${url === '/' ? '/' : url}</loc>
  </url>`,
  )
  .join('\n')}
</urlset>`

fs.mkdirSync(path.resolve('public'), { recursive: true })
fs.writeFileSync(path.resolve('public/sitemap.xml'), xml)
```

Adapt it to the actual data structures.

---

# 21. Add an SEO verification script

Create:

```text
scripts/verify-seo.mjs
```

At minimum verify:
- sitemap exists
- sitemap contains only expected origin
- no duplicate URLs
- robots.txt exists
- sitemap is referenced by robots.txt

Optional:
- validate sitemap XML
- verify canonical URL patterns

Add:

```json
"verify:seo": "node scripts/verify-seo.mjs"
```

Run it before finalizing.

---

# 22. Package.json

Current package includes:

```json
"helmet": "^8.3.0"
```

Do not assume this automatically protects the Vite frontend.

Helmet is useful on an Express server, but the SEO metadata needed by the browser document must be handled by the frontend/static HTML as well.

Do not add another SEO dependency unless needed.

Prefer the dependency-free `src/utils/seo.js` approach.

---

# 23. Important limitation: client-side SEO metadata

The current application is a Vite SPA.

That means route-specific title/meta/canonical updates happen after JavaScript runs.

This is better than having every route permanently share the same title, but it is still not equivalent to true server-rendered HTML.

Do NOT perform a Next.js migration as part of this fix.

After the technical SEO changes are complete, a future architectural project could evaluate:
- prerendering
- static generation
- SSR
- route-level HTML generation

But that should be a separate project because it can affect the whole application.

---

# 24. Avoid duplicate metadata

Do not:
- create multiple canonical tags
- create multiple descriptions
- create multiple OG title tags
- leave old dynamic metadata alongside a new metadata system

The SEO utility should update/reuse one managed element per metadata key.

---

# 25. Not-found pages

Current 404 UI exists:

```jsx
<h1>This page has moved or doesn&rsquo;t exist.</h1>
```

Keep it.

For invalid routes, use:

```html
<meta name="robots" content="noindex,follow">
```

if the app is serving a client-side not-found page.

Do not put invalid pages into the sitemap.

---

# 26. Reviews / structured data warning

The application contains review UI.

Do NOT automatically add aggregate rating/review structured data.

Only use review/aggregate-rating schema if:
- the reviews are genuine
- they are displayed on the page
- the implementation follows current search-engine structured-data requirements
- the data source and relationship are clear

Do not fabricate or manipulate review counts/ratings.

---

# 27. Medical structured data warning

Do not invent:
- hospital affiliations
- registration numbers
- degrees
- awards
- years of experience
- clinic address
- specialties
- certifications

Use only verified information already present in the repository/site.

---

# 28. Exact files Codex should modify/create

Expected changes:

### Modify

```text
index.html
src/App.jsx
package.json
vercel.json   # only if required after testing
```

### Create

```text
src/utils/seo.js
src/utils/seoData.js
src/utils/structuredData.js
scripts/generate-sitemap.mjs
scripts/verify-seo.mjs
public/robots.txt
public/sitemap.xml   # generated output
```

Potentially modify existing data files only if needed to expose clean metadata fields.

Do NOT rewrite:
- `src/data/siteContent.js`
- `src/data/blogContent.js`
- `src/data/concernPagesData.js`

unless a specific metadata field is actually needed.

---

# 29. Suggested metadata map

Use the actual data to fill descriptions.

## Home

Title:

```text
Dr. Ankit Aggarwal | Plastic Surgeon in Chandigarh
```

Path:

```text
/
```

## About

Title:

```text
About Dr. Ankit Aggarwal | Plastic Surgeon
```

Path:

```text
/about-me
```

## Concerns

Title:

```text
Plastic Surgery Concerns | Dr. Ankit Aggarwal
```

Path:

```text
/concerns
```

## Blog

Title:

```text
Plastic Surgery Blog | Dr. Ankit Aggarwal
```

Path:

```text
/blog
```

## Procedure

Use:

```text
{actual procedure title} in Chandigarh | Dr. Ankit Aggarwal
```

Only if "in Chandigarh" is appropriate to the actual page.

## Concern

Use:

```text
{actual concern title} | Dr. Ankit Aggarwal
```

## Blog article

Use:

```text
{actual article title} | Dr. Ankit Aggarwal
```

---

# 30. H1 audit

Audit all public pages.

Expected:

### Home
One H1 describing the doctor/practice and primary service.

### About
One meaningful H1 such as:

```text
About Dr. Ankit Aggarwal
```

### Concerns
One H1 describing concerns.

### Procedure
Already good:

```jsx
<h1 className="procedure-title">{service.title}</h1>
```

### Blog
One H1.

### Blog post
One H1 containing the article title.

### Concern page
One H1 containing the concern title.

Do not create multiple H1s just for keyword targeting.

---

# 31. Internal linking

Keep using real `<a href>` links where appropriate.

The current blog listing already uses:

```jsx
<a href={`/blog/${post.slug}`}>
```

That is good.

Ensure:
- procedures link to relevant concerns
- concerns link to relevant procedures
- blog articles link to relevant procedures/concerns where naturally useful
- important pages can be reached through normal HTML links

Do not create artificial keyword links.

---

# 32. Performance

Do not remove Framer Motion simply because it is present.

Instead:
- check bundle size after build
- keep above-the-fold animations lightweight
- respect `prefers-reduced-motion`
- lazy-load noncritical images
- preserve image dimensions
- avoid unnecessary client-side work before meaningful content appears

The existing image implementation already demonstrates good practices on some pages, so extend the pattern consistently.

---

# 33. Validation commands

After changes run:

```bash
npm install
npm run lint
npm run build
npm run verify:seo
```

Then:

```bash
npm run preview
```

Test:

```text
/
 /about-me
 /concerns
 /blog
 /blog/<real-slug>
 /procedure/<real-slug>
 /concern/<real-slug>
 /non-existent-page
 /robots.txt
 /sitemap.xml
```

Check the browser `<head>` for every route.

---

# 34. Manual SEO verification

For each representative route:

1. Open the page.
2. View source / inspect `<head>`.
3. Verify:
   - title
   - description
   - canonical
   - OG title
   - OG description
   - OG URL
   - OG image
   - Twitter card
   - JSON-LD
4. Verify there is only one canonical.
5. Verify invalid pages are noindex.
6. Verify sitemap includes only valid indexable URLs.

Also use Google Search Console after deployment.

Submit:

```text
https://www.drankitaggarwal.com/sitemap.xml
```

and inspect representative URLs using URL Inspection.

---

# 35. Do not claim "SEO is fixed" just because build passes

Build success only proves the application compiles.

SEO verification must include:
- route metadata
- sitemap
- robots
- canonical
- structured data
- direct URL access
- no broken assets
- no accidental noindex
- no duplicate metadata

---

# 36. Final Codex instructions

Implement this plan directly in the existing repository.

Before editing:
1. Inspect the current code.
2. Confirm the existing top-level App component and how it obtains `getRoute()`.
3. Reuse existing route/data structures.
4. Do not create a second router.
5. Do not migrate frameworks.

Then implement:
1. Static homepage metadata in `index.html`.
2. A dependency-free dynamic SEO utility.
3. Route-specific metadata.
4. Canonical URLs.
5. Open Graph/Twitter metadata.
6. Safe JSON-LD.
7. `robots.txt`.
8. Generated sitemap.
9. SEO verification script.
10. Any necessary H1/metadata corrections.
11. Fix the hard-coded "A facelift..." sentence in the generic ServicePage.
12. Preserve existing UI and functionality.

Finally run:

```bash
npm run lint
npm run build
npm run verify:seo
```

If any test fails, fix it before reporting completion.

## Final report required from Codex

Return:

### Files changed

List every modified/created file.

### SEO changes

List exactly what was implemented.

### Routes discovered

List the actual indexable routes included in the sitemap.

### Validation

Report:

```text
Lint: PASS/FAIL
Build: PASS/FAIL
SEO verification: PASS/FAIL
```

### Potential remaining limitation

State clearly that the application is still React/Vite client-rendered and that full SSR/prerendering is a separate future optimization.

Do not claim guaranteed Google rankings or guaranteed indexing.

