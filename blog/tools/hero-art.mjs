// Renders the Journal's designed images and registers each one in blog/images.json (credited to the photographer of its
// base photo, or "Artwork: with icons"):
//   featured images  blog/heroes/<slug>.mjs        -> blog/images/h-<slug>-{1600,800}.webp + h-<slug>-og.jpg (social card)
//   in-post images   blog/media/<slug>/<name>.mjs  -> blog/images/m-<slug>-<name>-{1600,800}.webp, used in a post as
//                                                    art('m-<slug>-<name>', caption) (blocks.mjs)
// New Unsplash / Pexels photos live in blog/media/photos/ (fetch them with blog/tools/get-photo.py), used as photoFile.
//
//   node blog/tools/hero-art.mjs --only=slug,slug --preview   look first: .preview/heroes/<slug>.jpg (+ -og.jpg, m-*.jpg)
//   node blog/tools/hero-art.mjs --only=slug --preview --guides    the same with the crop / reserved zones drawn on
//   node blog/tools/hero-art.mjs [--only=...]                   final files + images.json (one writer at a time)
//   node blog/tools/hero-art.mjs --og [--only=...] [--preview]  only the social cards (h-<slug>-og.jpg)
//
// Needs Google Chrome (puppeteer-core drives it). Spec format and safe zones: blog/tools/hero-kit.mjs.
import fs from 'fs'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import puppeteer from 'puppeteer-core'
import { KIT_CSS, C, PAPER, INK } from './hero-kit.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const BLOG = path.resolve(HERE, '..')
const ROOT = path.resolve(BLOG, '..')
const SPECS = path.join(BLOG, 'heroes')
const TMP = path.join(ROOT, '.tmp', 'heroes')
const PREVIEW = path.join(ROOT, '.preview', 'heroes')
const IMAGES = path.join(BLOG, 'images')
const REGISTRY = path.join(BLOG, 'images.json')
const args = process.argv.slice(2)
const ONLY = (args.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean)
const PREV = args.includes('--preview'), GUIDES = args.includes('--guides'), OG = args.includes('--og')
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(p => fs.existsSync(p))
const CATS = { comparisons: 'Comparison', guides: 'Guide', basics: 'Design basics', code: 'Icons in code', ai: 'AI & tools' }
const CAT_STYLE = { comparisons: 'line', guides: 'solid', basics: 'duo', code: 'blueprint', ai: 'gloss' }
const reg = JSON.parse(fs.readFileSync(REGISTRY, 'utf8'))
const url = f => pathToFileURL(f).href
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const MEDIA = path.join(BLOG, 'media')
const PHOTOS = path.join(MEDIA, 'photos')
const want = s => !ONLY.length || ONLY.includes(s)
const jobs = fs.readdirSync(SPECS).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).map(f => f.slice(0, -4)).filter(want).sort()
  .map(slug => ({ kind: 'hero', slug, file: path.join(SPECS, `${slug}.mjs`), key: `h-${slug}` }))
if (fs.existsSync(MEDIA)) for (const slug of fs.readdirSync(MEDIA).sort()) {
  const dir = path.join(MEDIA, slug)
  if (slug === 'photos' || !want(slug) || !fs.statSync(dir).isDirectory()) continue
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).sort())
    jobs.push({ kind: 'media', slug, file: path.join(dir, f), key: `m-${slug}-${f.slice(0, -4)}` })
}
if (!jobs.length) { console.error('hero-art: no specs matched'); process.exit(1) }
fs.mkdirSync(TMP, { recursive: true }); fs.mkdirSync(PREVIEW, { recursive: true })

// the photo under the art: a registered photo key (base), a new file in blog/media/photos/ (photoFile + credit), or none
const photoPath = spec => spec.photoFile ? path.join(PHOTOS, spec.photoFile) : spec.base ? path.join(IMAGES, `${spec.base}-1600.webp`) : null
function page(spec, inner, w, h, extraCss = '') {
  const photo = photoPath(spec)
  if (photo && !fs.existsSync(photo)) throw new Error(`photo not found: ${photo}`)
  const ph = spec.photo || {}
  return `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${url(path.join(ROOT, 'site', 'css', 'tokens.css'))}"><style>
html, body { margin: 0; width: ${w}px; height: ${h}px; overflow: hidden; background: ${PAPER}; }
.stage { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: hidden; background: ${spec.bg || PAPER}; font-family: var(--font-display); color: ${INK}; }
.stage__photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: ${ph.pos || '50% 50%'}; filter: ${ph.filter || 'none'}; ${ph.scale ? `transform: scale(${ph.scale});` : ''} }
.stage__overlay { position: absolute; inset: 0; background: ${spec.overlay || 'none'}; }
.stage__art { position: absolute; inset: 0; }
${KIT_CSS}
${spec.css || ''}
${extraCss}
</style></head><body>${inner}</body></html>`
}
const stage = (spec, kind = 'hero') => `<div class="stage">${photoPath(spec) ? `<img class="stage__photo" src="${url(photoPath(spec))}" alt="">` : ''}<div class="stage__overlay"></div><div class="stage__art">${spec.art()}</div>${GUIDES ? (kind === 'hero' ? guides() : mediaGuides()) : ''}</div>`
// in-post images show whole (16:10), so only a 64 px margin is kept clear
const mediaGuides = () => ['left:0;right:0;top:0;height:64px', 'left:0;right:0;bottom:0;height:64px', 'top:0;bottom:0;left:0;width:64px', 'top:0;bottom:0;right:0;width:64px'].map(p => `<div style="position:absolute;pointer-events:none;z-index:99;${p};background:rgba(255,0,0,.25)"></div>`).join('')
function guides() {
  const z = 'position:absolute;pointer-events:none;z-index:99;'
  return `<div style="${z}left:0;right:0;top:0;height:100px;background:rgba(255,0,0,.25)"></div><div style="${z}left:0;right:0;bottom:0;height:100px;background:rgba(255,0,0,.25)"></div>
<div style="${z}top:0;bottom:0;left:0;width:135px;background:rgba(0,0,255,.2)"></div><div style="${z}top:0;bottom:0;right:0;width:135px;background:rgba(0,0,255,.2)"></div>
<div style="${z}left:0;bottom:0;width:700px;height:400px;background:repeating-linear-gradient(45deg,rgba(255,200,0,.35) 0 14px,transparent 14px 28px)"></div>`
}
// social card: the title in its own column on the left, the artwork beside it (its safe area, x 135..1465 and y 80..920 of
// the stage), so no text ever sits on the picture. checkOg() measures the finished card and refuses any overlap.
const ART = { x: 436, y: 90, w: 720, h: 450 }
function ogPage(spec, post) {
  const st = CAT_STYLE[post.category] || 'line', col = C[st], k = ART.w / 1330
  const title = esc(post.ogTitle || post.cardTitle || post.title)
  return page(spec, `<div class="og-art"><div style="position:absolute;left:${-135 * k}px;top:${ART.h / 2 - 500 * k}px;width:1600px;height:1000px;transform:scale(${k});transform-origin:0 0">${stage(spec)}</div></div>
<div class="og-col"><img class="og-mark" src="${url(path.join(ROOT, 'site', 'brand', 'logo.svg'))}" alt=""><div class="og-mid"><span class="og-eyebrow" style="color:${col.text}"><i style="background:${col.c}"></i>${CATS[post.category] || 'Journal'}</span><strong>${title}</strong></div><span class="og-foot">withicons.com · Journal</span></div>`, 1200, 630, `
.og-art { position: absolute; left: ${ART.x}px; top: ${ART.y}px; width: ${ART.w}px; height: ${ART.h}px; border-radius: 32px; overflow: hidden; box-shadow: 0 0 0 1.5px rgba(17,19,24,.08), 0 30px 60px -34px rgba(17,19,24,.45); }
.og-col { position: absolute; left: 60px; top: ${ART.y}px; width: 340px; height: ${ART.h}px; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; font-family: var(--font-display); color: ${INK}; }
.og-mark { height: 58px; margin-left: -4px; }
.og-mid { width: 100%; }
.og-eyebrow { display: flex; align-items: center; gap: 10px; font: 700 17px/1 var(--font-display); text-transform: uppercase; letter-spacing: .08em; }
.og-eyebrow i { width: 12px; height: 12px; border-radius: 4px; }
.og-col strong { display: block; margin-top: 18px; font-weight: 800; font-size: 56px; line-height: 1.04; letter-spacing: -.035em; text-wrap: balance; }
.og-foot { font: 600 19px/1 var(--font-display); color: #5A606D; }`)
}
// shrinks the title until it fits its column (longest word and height), then returns what still touches something: [] = clean
const checkOg = () => tab.evaluate(() => {
  const $ = q => document.querySelector(q), t = $('.og-col strong'), mid = $('.og-mid')
  let px = 56
  while (px > 26 && (t.scrollWidth > t.clientWidth || mid.offsetHeight > 300)) t.style.fontSize = `${--px}px`
  const text = el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect() }
  const box = { mark: $('.og-mark').getBoundingClientRect(), eyebrow: text($('.og-eyebrow')), title: text(t), foot: text($('.og-foot')), art: $('.og-art').getBoundingClientRect() }
  const k = Object.keys(box), out = []
  k.forEach((a, i) => {
    const A = box[a]
    if (A.left < 40 || A.top < 40 || A.right > 1160 || A.bottom > 590) out.push(`${a} leaves the margin`)
    for (const b of k.slice(i + 1)) { const B = box[b]; if (A.left < B.right + 8 && B.left < A.right + 8 && A.top < B.bottom && B.top < A.bottom) out.push(`${a} touches ${b}`) }
  })
  return out
})

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--allow-file-access-from-files', '--hide-scrollbars', '--force-color-profile=srgb'] })
const tab = await browser.newPage()
async function shot(html, name, w, h, opts) {
  const f = path.join(TMP, name + '.html'); fs.writeFileSync(f, html)
  await tab.setViewport({ width: w, height: h, deviceScaleFactor: opts.dpr || 1 })
  await tab.goto(url(f), { waitUntil: 'load' })
  await tab.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))) })
  if (opts.og) { const bad = await checkOg(); if (bad.length) throw new Error(`${name}: ${bad.join(', ')}`) }
  return tab.screenshot({ type: opts.type, quality: opts.quality, clip: { x: 0, y: 0, width: w, height: h } })
}
// highest quality that fits the page-weight caps (blog/tools/cap-images.py: 300 KB / 120 KB)
async function fit(html, name, w, h, dpr, cap) {
  let buf
  for (const q of [82, 76, 70, 64, 58]) { buf = await shot(html, name, w, h, { type: 'webp', quality: q, dpr }); if (buf.length <= cap) break }
  return buf
}

const posts = new Map()
for (const slug of new Set(jobs.map(j => j.slug))) {
  const f = path.join(BLOG, 'posts', `${slug}.mjs`)
  if (fs.existsSync(f)) posts.set(slug, (await import(url(f))).default)
}
const made = {}
let n = 0
for (const job of jobs) {
  const { slug, key, kind } = job
  const spec = (await import(url(job.file) + `?t=${Date.now()}`)).default
  const post = posts.get(slug) || { title: slug, category: 'guides' }
  if (spec.base && !reg[spec.base]) throw new Error(`${key}: base "${spec.base}" is not a photo in blog/images.json`)
  if (spec.photoFile && !(spec.credit?.by && spec.credit?.source)) throw new Error(`${key}: a new photo (photoFile) needs credit { by, profile, source, license }`)
  if (!spec.alt || spec.alt.length < 40) throw new Error(`${key}: alt text should describe the artwork (40+ chars)`)
  const html = page(spec, stage(spec, kind), 1600, 1000)
  const og = kind === 'hero' ? ogPage(spec, post) : null
  const name = kind === 'hero' ? slug : key
  if (OG) {   // only the social cards
    if (!og) continue
    fs.writeFileSync(path.join(PREV ? PREVIEW : IMAGES, PREV ? `${name}-og.jpg` : `${key}-og.jpg`), await shot(og, name + '-og', 1200, 630, { type: 'jpeg', quality: 84, og: true }))
  } else if (PREV) {
    fs.writeFileSync(path.join(PREVIEW, `${name}.jpg`), await shot(html, name, 1600, 1000, { type: 'jpeg', quality: 86 }))
    if (og) fs.writeFileSync(path.join(PREVIEW, `${name}-og.jpg`), await shot(og, name + '-og', 1200, 630, { type: 'jpeg', quality: 86, og: true }))
    console.log(`  preview ${key}: .preview/heroes/${name}.jpg${og ? `, ${name}-og.jpg` : ''}`)
  } else {
    const big = await fit(html, name, 1600, 1000, 1, 300_000)
    const small = await fit(html, name + '-800', 1600, 1000, 0.5, 120_000)
    fs.writeFileSync(path.join(IMAGES, `${key}-1600.webp`), big)
    fs.writeFileSync(path.join(IMAGES, `${key}-800.webp`), small)
    if (og) fs.writeFileSync(path.join(IMAGES, `${key}-og.jpg`), await shot(og, name + '-og', 1200, 630, { type: 'jpeg', quality: 84, og: true }))
    const b = spec.base ? reg[spec.base] : spec.credit || {}
    made[key] = { alt: spec.alt, ...(b.by ? { by: b.by, profile: b.profile, source: b.source, license: b.license } : { license: 'with icons artwork (MIT)' }), ...(spec.base ? { base: spec.base } : spec.photoFile ? { photoFile: spec.photoFile } : {}), designed: true }
    console.log(`  ${key}: ${Math.round(big.length / 1000)} KB / ${Math.round(small.length / 1000)} KB`)
  }
  n++
}
await browser.close()
// re-read the registry just before writing, so entries added meanwhile are kept
if (!PREV && !OG) { const now = JSON.parse(fs.readFileSync(REGISTRY, 'utf8')); fs.writeFileSync(REGISTRY, JSON.stringify({ ...now, ...made }, null, 1) + '\n') }
console.log(`hero-art: ${n} image${n === 1 ? '' : 's'} ${PREV ? 'previewed' : 'written'}`)
