// Writes every page as its own file with its words inside, so search engines and link previews can read them.
// Set SITE_URL (for example https://example.com) when building for the web, to add preview pictures and a sitemap.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
const { pages, path, render } = await import('../dist-server/entry-server.js')
const dist = new URL('../dist/', import.meta.url), shell = await readFile(new URL('index.html', dist), 'utf8'), site = process.env.SITE_URL?.replace(/\/?$/, '/'), esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
for (const p of pages) {
  const { html, root, title, text } = render(p), twin = pages.find((q) => q.project === p.project && q.lang !== p.lang), at = path(p)
  const tags = [`<meta property="og:title" content="${esc(title)}" />`, `<meta property="og:description" content="${esc(text)}" />`, '<meta property="og:type" content="website" />', '<meta name="twitter:card" content="summary_large_image" />',
    ...(site ? [`<meta property="og:url" content="${site}${at}" />`, `<meta property="og:image" content="${site}preview.jpg" />`, `<link rel="canonical" href="${site}${at}" />`, `<link rel="alternate" hreflang="${p.lang}" href="${site}${at}" />`, `<link rel="alternate" hreflang="${twin.lang}" href="${site}${path(twin)}" />`] : [])].join('\n    ')
  const out = shell.replace('<html lang="en">', `<html lang="${p.lang}" dir="${p.lang === 'ar' ? 'rtl' : 'ltr'}"${p.project ? ` data-project="${p.project}"` : ''}>`)
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`).replace(/(<meta name="description" content=")[^"]*/, `$1${esc(text)}`).replace('</head>', `  ${tags}\n  </head>`)
    .replaceAll('"./', `"${root}`).replace('<!--app-->', html)
  await mkdir(new URL(at, dist), { recursive: true }); await writeFile(new URL(`${at}index.html`, dist), out)
}
if (site) { await writeFile(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${site}${path(p)}</loc></url>`).join('')}</urlset>\n`); await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`) }
await rm(new URL('../dist-server', import.meta.url), { recursive: true })
console.log(pages.length, 'pages written')
