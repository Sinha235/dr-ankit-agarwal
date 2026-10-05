function firstText(value) {
  if (Array.isArray(value)) return value.find((item) => typeof item === 'string')
  return typeof value === 'string' ? value : undefined
}

function shorten(value, fallback) {
  const text = firstText(value) || fallback
  return text.length > 155 ? `${text.slice(0, 152).trim()}...` : text
}

function findService(route, serviceCategories, nonSurgicalProcedurePages) {
  const treatment = Object.values(nonSurgicalProcedurePages).flatMap((page) => page.treatments || []).find((item) => item.id === route.slug)
  const page = Object.values(nonSurgicalProcedurePages).find((item) => item.slug === route.slug)
  const service = serviceCategories.flatMap((category) => category.services).find((item) => item.slug === route.slug)
  return treatment || page || service
}

export function getRouteSEO(route, data) {
  const { blogPosts, concernBySlug, serviceCategories, nonSurgicalProcedurePages } = data
  if (route.type === 'home') return { title: 'Dr. Ankit Aggarwal | Plastic Surgeon in Chandigarh', description: 'Dr. Ankit Aggarwal is a plastic surgeon serving patients in Chandigarh and the Tricity. Explore procedures, concerns, treatment information and consultation options.', path: '/' }
  if (route.type === 'about-me') return { title: 'About Dr. Ankit Aggarwal | Plastic Surgeon', description: 'Learn about Dr. Ankit Aggarwal, his clinical background, professional work, research, publications and approach to plastic surgery.', path: '/about-me', type: 'profile' }
  if (route.type === 'concerns') return { title: 'Plastic Surgery Concerns | Dr. Ankit Aggarwal', description: 'Explore common aesthetic and reconstructive concerns and learn about available treatment approaches.', path: '/concerns' }
  if (route.type === 'contact') return { title: 'Contact Dr. Ankit Aggarwal | Plastic Surgeon in Chandigarh', description: 'Contact Dr. Ankit Aggarwal for consultation, appointments and enquiries. Call, WhatsApp or book online.', path: '/contact' }
  if (route.type === 'blog') return { title: 'Plastic Surgery Blog | Dr. Ankit Aggarwal', description: 'Read practical information about plastic surgery procedures, recovery, treatment planning and aesthetic decision-making.', path: '/blog' }
  if (route.type === 'blog-post') {
    const post = blogPosts.find((item) => item.slug === route.slug)
    return post ? { title: `${post.title} | Dr. Ankit Aggarwal`, description: shorten(post.excerpt, post.title), path: `/blog/${post.slug}`, image: post.image || post.coverImage, type: 'article', article: post } : { title: 'Article Not Found | Dr. Ankit Aggarwal', description: 'The requested article could not be found.', path: `/blog/${route.slug}`, noindex: true }
  }
  if (route.type === 'concern') {
    const concern = concernBySlug[route.slug]
    return concern ? { title: `${concern.title} | Dr. Ankit Aggarwal`, description: shorten(concern.description || concern.definition || concern.intro, 'Explore information, treatment options and care guidance for this concern.'), path: `/concern/${route.slug}` } : { title: 'Concern Not Found | Dr. Ankit Aggarwal', description: 'The requested concern page could not be found.', path: `/concern/${route.slug}`, noindex: true }
  }
  if (route.type === 'service') {
    const service = findService(route, serviceCategories, nonSurgicalProcedurePages)
    if (!service) return { title: 'Procedure Not Found | Dr. Ankit Aggarwal', description: 'The requested procedure page could not be found.', path: `/procedure/${route.slug}`, noindex: true }
    return { title: `${service.title} in Chandigarh | Dr. Ankit Aggarwal`, description: shorten(service.definition || service.intro || service.overview || service.tagline, `Explore ${service.title}, treatment information and consultation options.`), path: `/procedure/${route.slug}` }
  }
  return { title: 'Page Not Found | Dr. Ankit Aggarwal', description: 'The requested page could not be found.', path: '/', noindex: true }
}
