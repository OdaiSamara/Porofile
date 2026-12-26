import fs from 'node:fs'
import { loadEnv } from 'vite'
const P = JSON.parse(fs.readFileSync('src/data/projects.json'))
const site = (loadEnv('production', process.cwd()).VITE_SITE_URL || '').replace(/\/$/, '')
const base = fs.readFileSync('dist/index.html', 'utf8'),
  urls = []
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
for (const l of ['en', 'ar'])
  for (const p of [null, ...P]) {
    const path = `/${l}${p ? `/projects/${p.slug}` : ''}`
    const title = p
      ? `${p.title[l]} | ${l === 'ar' ? 'عدي سمارة' : 'Odai Samara'}`
      : l === 'ar'
        ? 'عدي سمارة | مطوّر واجهات أمامية'
        : 'Odai Samara | Front-End Developer'
    let h = base
      .replace('lang="en" dir="ltr"', `lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}"`)
      .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    const d = p
      ? p.text[l]
      : l === 'ar'
        ? 'عدي سمارة مطوّر واجهات أمامية ومدرّب ويب، يبني واجهات React بالعربية والإنجليزية.'
        : null
    if (d)
      h = h
        .replace(/(name="description"\s+content=")[^"]*/, `$1${esc(d)}`)
        .replace(/(og:description" content=")[^"]*/, `$1${esc(d)}`)
    h = h.replace(/(og:title" content=")[^"]*/, `$1${esc(title)}`)
    if (site) {
      urls.push(site + path)
      h = h.replace(
        '</head>',
        `<link rel="canonical" href="${site + path}"><link rel="alternate" hreflang="x-default" href="${site + path.replace('/' + l, '/en')}">${['en', 'ar'].map((x) => `<link rel="alternate" hreflang="${x}" href="${site + path.replace('/' + l, '/' + x)}">`).join('')}<meta name="twitter:card" content="summary_large_image"><meta property="og:url" content="${site + path}"><meta property="og:image" content="${site}/img/${p ? p.slug + '.webp' : 'og.jpg'}"></head>`
      )
    }
    fs.mkdirSync('dist' + path, { recursive: true })
    fs.writeFileSync(`dist${path}/index.html`, h)
  }
fs.writeFileSync(
  'dist/404.html',
  base.replace('</head>', '<meta name="robots" content="noindex"></head>')
)
fs.writeFileSync(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`
)
if (site)
  fs.writeFileSync(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${u}</loc></url>`).join('')}</urlset>`
  )
