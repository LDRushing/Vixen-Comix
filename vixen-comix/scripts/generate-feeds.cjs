// Usage: node scripts/generate-feeds.cjs
// Writes public/feed.xml (RSS), public/sitemap.xml and public/robots.txt from
// public/comics.json and public/updates.json. Run it after changing either file.
// updates.json lists pages in the order they were published:
//   [{ "comic": "vale-of-wales", "chapter": "chapter-15", "page": 69, "date": "2026-12-09" }]
// where "page" is the reader's page number (the position in the chapter's page list).
const fs = require('fs')
const path = require('path')
const SITE = 'https://vixencomix.art'
const FEED_LIMIT = 20
const publicDir = path.resolve(__dirname, '..', 'public')
const catalog = JSON.parse(fs.readFileSync(path.join(publicDir, 'comics.json'), 'utf8'))
const updatesPath = path.join(publicDir, 'updates.json')
const updates = fs.existsSync(updatesPath) ? JSON.parse(fs.readFileSync(updatesPath, 'utf8')) : []
function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
function findChapter(comicSlug, chapterSlug) {
  const comic = catalog.comics.find((c) => c.slug === comicSlug)
  const chapter = comic?.chapters.find((c) => c.slug === chapterSlug)
  return comic && chapter ? { comic, chapter } : null
}
// ---- feed.xml ----
const items = updates
  .map((u) => {
    const found = findChapter(u.comic, u.chapter)
    if (!found || !Number.isInteger(u.page) || u.page < 1 || u.page > found.chapter.pages.length) return null
    const link = `${SITE}/${u.comic}/${u.chapter}/page-${u.page}`
    return {
      title: `${found.comic.title}: ${found.chapter.title} - Page ${u.page}`,
      link,
      image: SITE + encodeURI(found.chapter.pages[u.page - 1]),
      date: new Date(`${u.date}T12:00:00Z`),
    }
  })
  .filter(Boolean)
  .reverse()
  .slice(0, FEED_LIMIT)
const newest = items.length ? items[0].date : new Date()
const feed = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0">',
  '  <channel>',
  '    <title>Vixen Comix</title>',
  `    <link>${SITE}/</link>`,
  '    <description>New comic pages from Vixen Comix.</description>',
  '    <language>en-us</language>',
  `    <lastBuildDate>${newest.toUTCString()}</lastBuildDate>`,
  ...items.flatMap((item) => [
    '    <item>',
    `      <title>${escapeXml(item.title)}</title>`,
    `      <link>${escapeXml(item.link)}</link>`,
    `      <guid isPermaLink="true">${escapeXml(item.link)}</guid>`,
    `      <pubDate>${item.date.toUTCString()}</pubDate>`,
    `      <description>${escapeXml(`New page: ${item.title}`)}</description>`,
    '    </item>',
  ]),
  '  </channel>',
  '</rss>',
  '',
].join('\n')
fs.writeFileSync(path.join(publicDir, 'feed.xml'), feed)
// ---- sitemap.xml ----
const urls = ['/', '/bio', '/comics', '/vixenverse', '/prints', '/film', '/contact', '/privacy', '/rss']
for (const comic of catalog.comics) {
  urls.push(`/comics/${comic.slug}`)
  if (comic.status === 'coming-soon') continue
  for (const chapter of comic.chapters) {
    if (chapter.pages.length === 0) continue
    urls.push(`/comics/${comic.slug}/${chapter.slug}`)
    chapter.pages.forEach((_, index) => urls.push(`/${comic.slug}/${chapter.slug}/page-${index + 1}`))
  }
}
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((u) => `  <url><loc>${escapeXml(SITE + u)}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap)
// ---- robots.txt ----
const robots = [
  'User-agent: *',
  'Disallow: /login',
  'Disallow: /register',
  'Disallow: /reset-password',
  'Disallow: /continue-reading',
  '',
  `Sitemap: ${SITE}/sitemap.xml`,
  '',
].join('\n')
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots)
console.log(`feed.xml: ${items.length} items | sitemap.xml: ${urls.length} URLs | robots.txt written`)
