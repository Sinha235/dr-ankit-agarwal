function getRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const legacyHash = window.location.hash
  const routePath = path === '/' && legacyHash.startsWith('#/') ? legacyHash.slice(1) : path
  if (routePath === '/about-me') return { type: 'about-me' }
  if (routePath === '/concerns') return { type: 'concerns' }
  if (routePath === '/contact') return { type: 'contact' }
  if (routePath === '/blogs' || routePath === '/blog') return { type: 'blog' }
  const blogMatch = routePath.match(/^\/blogs?\/([\w-]+)/)
  if (blogMatch) return { type: 'blog-post', slug: blogMatch[1] }
  const match = routePath.match(/^\/(procedure|concern)\/([\w-]+)/)
  if (match) {
    if (match[1] === 'concern') return { type: 'concern', slug: match[2] }
    return { type: 'service', category: match[1], slug: match[2] }
  }
  if (path !== '/') return { type: 'not-found' }
  return { type: 'home', anchor: path === '/' ? legacyHash.replace(/^#\/?/, '') : '' }
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export { getRoute, slugify }
