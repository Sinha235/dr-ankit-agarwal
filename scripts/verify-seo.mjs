import fs from 'node:fs'
import path from 'node:path'

const siteUrl = 'https://www.drankitaggarwal.com'
const sitemapPath = path.resolve('public/sitemap.xml')
const robotsPath = path.resolve('public/robots.txt')
if (!fs.existsSync(sitemapPath)) throw new Error('public/sitemap.xml is missing')
if (!fs.existsSync(robotsPath)) throw new Error('public/robots.txt is missing')

const sitemap = fs.readFileSync(sitemapPath, 'utf8')
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
if (!locs.length) throw new Error('Sitemap contains no URLs')
if (new Set(locs).size !== locs.length) throw new Error('Sitemap contains duplicate URLs')
if (locs.some((url) => !url.startsWith(`${siteUrl}/`) || /[#?]/.test(url))) throw new Error('Sitemap contains an invalid URL')
if (!sitemap.includes('<urlset') || !sitemap.includes('</urlset>')) throw new Error('Sitemap XML is incomplete')

const robots = fs.readFileSync(robotsPath, 'utf8')
if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) throw new Error('robots.txt does not reference the sitemap')
console.log(`SEO verification passed: ${locs.length} unique sitemap URLs, robots.txt reference present.`)
