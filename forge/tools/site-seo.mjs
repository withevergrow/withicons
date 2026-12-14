#!/usr/bin/env node
// SEO + GEO layer for withicons.com. Deterministic, self-sufficient, fast on re-runs.
//   site/icons/<name>.html        one crawlable page per icon: see it -> pick a style -> grab it -> customize (js/editor.js)
//                                 -> see it in use -> apps, styles, related, names -> developers -> FAQ
//   site/categories/<cat>.html    category hubs          site/styles/<style>.html   style hubs
//   site/sprites/<style>.svg      symbol sprites (ids with-<name>)
//   site/og/*.png                 Open Graph cards (resvg): default, one per icon, style and category
//   site/icons.html               JSON-LD + crawlable A–Z index injected between markers
//   site/sitemap.xml  site/robots.txt  site/llms.txt  site/llms-full.txt  site/icons.json
// Icons render through forge/lib/load.mjs. Renders and OG images are cached by content hash in
// node_modules/.cache/withicons-seo, and cold renders are spread over worker threads.
//   node forge/tools/site-seo.mjs [--no-og] [--force]
import fs from 'fs'
import os from 'os'
import path from 'path'
import crypto from 'crypto'
import zlib from 'zlib'
import { fileURLToPath } from 'url'
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads'
import { ROOT, ICON_DIR, STYLE_DIR, listIcons, loadIcon, loadStyles, renderIcon, nodesToMarkup, readManifest, attrs, resolveVars } from '../lib/load.mjs'
import { STYLE_GROUPS } from './style-groups.mjs'
import { cdnPkg, cdnDir } from '../lib/emit-core.mjs'
import { handHash } from '../lib/render-pool.mjs'
import { DUO_PRESETS } from '../styles/_duo-presets.mjs'

const SELF = fileURLToPath(import.meta.url)
// where the standalone SVGs of the styles that are not in @withicons/static live (cdnPkg / cdnDir, emit-core.mjs):
// 'clay, bento … are in `static-plus`; soft3d in `soft3d` (dist/static/)'
const staticHomes = list => {
  const by = new Map()
  for (const x of list.map(y => y.name).filter(y => cdnPkg(y, 'static') !== 'static')) {
    const k = cdnPkg(x, 'static') + '|' + cdnDir(x, 'static')
    by.set(k, [...(by.get(k) || []), x])
  }
  return [...by].map(([k, l]) => { const [p, d] = k.split('|'); return `${l.join(', ')} ${l.length > 1 ? 'are' : 'is'} in \`${p}\`${d !== 'dist' ? ` (\`${d}/\`)` : ''}` }).join('; ') || 'none'
}

/* ───────────────────────── worker: render a slice of icons ───────────────────────── */
if (!isMainThread && workerData && workerData.withSeoWorker) {
  const styles = await loadStyles()
  const out = {}
  for (const [n, want] of workerData.jobs) {
    const icon = loadIcon(n), svg = {}
    for (const sn of want) { svg[sn] = null; const st = styles[sn]; if (!st) continue; try { svg[sn] = nodesToMarkup(renderIcon(st, icon)) } catch { /* style failed for this icon */ } }
    out[n] = svg
  }
  parentPort.postMessage(out)
} else if (!isMainThread && workerData && workerData.withSeoOg) {
  const { Resvg } = await import('@resvg/resvg-js')
  for (const j of workerData.jobs) {
    const img = new Resvg(j.svg, { font: workerData.font, fitTo: { mode: 'original' }, background: '#FBF8F3' }).render()
    fs.writeFileSync(j.file, png8(img.pixels, img.width, img.height))
  }
  parentPort.postMessage(workerData.jobs.length)
} else {
  await main()
}

// RGBA -> 8-bit indexed PNG. OG cards are a handful of flat colours plus anti-aliasing ramps, so a
// frequency palette of 256 colours is visually lossless and 3-5x smaller than resvg's RGBA output.
function png8(rgba, w, h) {
  const px = w * h, key = new Uint32Array(px), count = new Map()
  for (let i = 0; i < px; i++) {
    const k = ((rgba[i * 4] >> 2) << 12) | ((rgba[i * 4 + 1] >> 2) << 6) | (rgba[i * 4 + 2] >> 2)
    key[i] = k; count.set(k, (count.get(k) || 0) + 1)
  }
  const pal = [...count.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 256).map(e => e[0])
  const rgb = k => [((k >> 12) & 63) * 4 + 2, ((k >> 6) & 63) * 4 + 2, (k & 63) * 4 + 2]
  const palRgb = pal.map(rgb), index = new Map(pal.map((k, i) => [k, i]))
  const nearest = k => {
    const [r, g, b] = rgb(k); let best = 0, bd = Infinity
    for (let i = 0; i < palRgb.length; i++) { const p = palRgb[i], d = (p[0] - r) ** 2 * 3 + (p[1] - g) ** 2 * 4 + (p[2] - b) ** 2 * 2; if (d < bd) { bd = d; best = i } }
    index.set(k, best); return best
  }
  const raw = Buffer.alloc((w + 1) * h)
  for (let y = 0; y < h; y++) {
    raw[y * (w + 1)] = 0
    for (let x = 0; x < w; x++) { const k = key[y * w + x]; const i = index.get(k); raw[y * (w + 1) + 1 + x] = i === undefined ? nearest(k) : i }
  }
  const plte = Buffer.alloc(pal.length * 3)
  palRgb.forEach((c, i) => { plte[i * 3] = c[0]; plte[i * 3 + 1] = c[1]; plte[i * 3 + 2] = c[2] })
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 3
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
    const td = Buffer.concat([Buffer.from(type, 'ascii'), data]), crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(td) >>> 0)
    return Buffer.concat([len, td, crc])
  }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('PLTE', plte), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}

async function main() {
  const t0 = Date.now()
  const argv = process.argv.slice(2)
  const FORCE = argv.includes('--force'), NO_OG = argv.includes('--no-og')
  const SITE = path.join(ROOT, 'site')
  const CACHE_DIR = path.join(ROOT, 'node_modules', '.cache', 'withicons-seo')
  fs.mkdirSync(CACHE_DIR, { recursive: true })
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'forge', 'site.config.json'), 'utf8'))
  const BASE = cfg.url.replace(/\/$/, '')
  const BRAND = cfg.name || 'with icons'
  const REPO = 'https://github.com/withevergrow/withicons'
  const SCOPE = cfg.npmScope || '@withicons'
  const PUB = cfg.publisher || { name: 'Evergrow', url: 'https://withevergrow.com' }
  const VERSION = readJSON(path.join(ROOT, 'packages', 'core', 'package.json'))?.version || readJSON(path.join(ROOT, 'package.json'))?.version || '0.1.0'
  const YEAR = 2026
  const manifest = readManifest()
  const sha = s => crypto.createHash('sha1').update(s).digest('hex')

  /* ───────────── styles ───────────── */
  // canonical order (forge/CONTRACT.md); styles found in forge/styles but not listed here go last
  const ORDER = ['line', 'solid', 'duo', 'gloss', 'engrave', 'blueprint', 'sketch', 'glass', 'kawaii', 'sticker', 'pixel', 'retro', 'luxe', 'bauhaus', 'skeuo', 'anime', 'gothic', 'pastel', 'coquette', 'plush', 'clay', 'bento', 'suite', 'dock', 'liquid', 'chrome', 'soft3d', 'brutal', 'utsav', 'rangoli', 'halloween', 'christmas', 'lunar', 'valentine']
  // the style groups (Everyday, Crafted, Playful, Studio, Storybook): one source of truth, site/js/site.js GROUPS
  const GROUPS = STYLE_GROUPS.map(g => ({ id: g.id, title: g.title, styles: g.styles, isNew: !!g.isNew }))
  const PALETTE = new Set(['glass', 'kawaii', 'sticker', 'pixel', 'retro', 'luxe', 'bauhaus', 'skeuo', 'anime', 'gothic', 'pastel', 'coquette', 'plush', 'clay', 'bento', 'suite', 'dock', 'liquid', 'chrome', 'soft3d', 'brutal', 'utsav', 'rangoli', 'halloween', 'christmas', 'lunar', 'valentine'])
  // signature colours come from the design tokens (site/css/tokens.css, light theme) so pages, OG cards and data agree
  const TOKENS = (() => { try { const t = fs.readFileSync(path.join(ROOT, 'site', 'css', 'tokens.css'), 'utf8'); const i = t.indexOf(':root[data-theme'); return i > 0 ? t.slice(0, i) : t } catch { return '' } })()
  const HEX_FALLBACK = { line: '#2F5BFF', solid: '#FF5A36', duo: '#7252FF', gloss: '#FF4FA3', engrave: '#C9962B', blueprint: '#00A3C4', sketch: '#22A861', glass: '#7484FF', kawaii: '#FF7A9A', sticker: '#B57CFF', pixel: '#4FAE0C', retro: '#F57C12', luxe: '#2B3FB8', bauhaus: '#D62718', skeuo: '#5A6E86', anime: '#2E9BF0', gothic: '#7A1F3D', pastel: '#3DBFA0', coquette: '#E2456F', plush: '#F2AE24', clay: '#C8714E', bento: '#0E9F9A', suite: '#0B6CD4', dock: '#3A3F4B', liquid: '#38BDF8', chrome: '#8D99AE', soft3d: '#E0A800', brutal: '#FF4F79', utsav: '#EA7A0C', rangoli: '#E81F7A', halloween: '#F2690F', christmas: '#1F7A4D', lunar: '#E8282E', valentine: '#FF5C82' }
  const tokenHex = n => (TOKENS.match(new RegExp(`--c-${n}:\\s*(#[0-9A-Fa-f]{6})\\b`)) || [])[1]
  const HEX = new Proxy({}, { get: (_, n) => tokenHex(n) || HEX_FALLBACK[n] || '#111318' })
  const PLAIN = {
    line: { say: 'Clean outlines. The everyday choice for apps, websites and slides.', good: 'menus, toolbars, buttons, dashboards, any size from 16px up' },
    solid: { say: 'Filled shapes with bold weight. Reads instantly, even tiny.', good: 'selected states, tab bars, small sizes, high contrast' },
    duo: { say: 'An outline over a soft tinted fill, with one small accent detail. Friendly, with a little depth.', good: 'feature lists, onboarding, SaaS and landing pages, empty states' },
    gloss: { say: 'Puffy and glossy, like soft vinyl toys. Playful and eye-catching.', good: 'app launchers, hero sections, kids and consumer brands' },
    engrave: { say: 'Banknote-style engraving with fine hatching. Classic and premium.', good: 'editorial, finance, certificates, print, premium brands' },
    blueprint: { say: 'A technical drawing with construction lines. Precise and nerdy.', good: 'docs, engineering, architecture, developer tools' },
    sketch: { say: 'Loose marker strokes, like a whiteboard doodle. Warm and human.', good: 'education, workshops, onboarding, friendly products' },
    glass: { say: 'Soft, luxurious frosted glass with gentle light and depth. Modern and airy.', good: 'app screens, dashboards, tech launches, dark mode' },
    kawaii: { say: 'Chubby, soft and cute, with a tiny smiling face and rosy cheeks.', good: 'journals, kids, cafés, stickers, social posts' },
    sticker: { say: 'Shiny die-cut stickers with a puffy white border and sparkles.', good: 'social posts, merch, scrapbooks, Gen Z brands' },
    pixel: { say: 'Crisp pixel art, like an old video game.', good: 'games, hackathons, retro tech, fun interfaces' },
    retro: { say: 'Chunky 70s shapes with warm sunset stripes.', good: 'posters, events, cafés, music, vintage brands' },
    luxe: { say: 'Layered 3D with gold trim, soft light and real depth. Rich and premium.', good: 'hero sections, app tiles, pricing tiers, luxury and fintech brands' },
    bauhaus: { say: 'Pure circles, squares and triangles in red, yellow and blue. Bold, modernist design.', good: 'posters, portfolios, galleries, design studios, editorial' },
    skeuo: { say: 'Real materials with bevels, gloss and shadows, like an object you could touch.', good: 'app icons, dashboards, music and photo apps, nostalgic product UIs' },
    anime: { say: 'Anime cel shading: bold ink outlines, bright colour, hard shadows and sparkling highlights.', good: 'games, streaming, fan sites, creators, social posts, Gen Z apps' },
    gothic: { say: 'Old-world Gothic detail, like a cathedral or a castle: pointed arches, carved stone and jewel-toned stained glass.', good: 'fantasy and RPG games, books, music, events, Halloween, dark-luxe brands' },
    pastel: { say: 'Soft, airy pastel colours with gentle shading. Calm, light and dreamy.', good: 'wellness apps, journals, planners, baby and lifestyle brands' },
    coquette: { say: 'Romantic and feminine: blush pink, satin bows, pearls and lace details.', good: 'beauty, fashion, weddings, boutiques, journals, social posts' },
    plush: { say: 'Soft stuffed toys in felt, with stitched seams and plump shapes. Made for kids.', good: 'kids apps, learning games, toy shops, nurseries, family brands' },
    clay: { say: 'Soft, rounded 3D objects that look sculpted from matte clay. Warm, tactile and friendly.', good: 'AI products, onboarding, landing pages, empty states, consumer apps' },
    bento: { say: 'Each icon in its own soft tinted tile, ready for bento grids and feature cards.', good: 'feature grids, bento layouts, settings screens, landing pages, app menus' },
    suite: { say: 'Polished full-colour icons with calm gradients, like an office or cloud suite.', good: 'business apps, intranets, admin consoles, enterprise software, docs' },
    dock: { say: 'Glossy rounded app tiles with light and depth, like the icons in a desktop dock.', good: 'app launchers, app-store art, product pages, portfolios' },
    liquid: { say: 'Clear liquid glass that bends the light, with bright rims and soft reflections.', good: 'modern app interfaces, dashboards, hero art, dark mode, premium apps' },
    chrome: { say: 'Polished liquid chrome with mirror highlights. Y2K and futuristic.', good: 'music, fashion, events, posters, streetwear and Y2K brands' },
    soft3d: { say: 'Soft, studio-lit 3D objects with real depth: physical things at a gentle angle, symbols front-facing, people as friendly Memoji-like busts.', good: 'landing pages, onboarding, app stores, avatars, explainers and launches' },
    brutal: { say: 'Neo-brutalism: thick black outlines, loud flat colour and a hard offset shadow.', good: 'startups, portfolios, newsletters, posters, Gen Z brands' },
    utsav: { say: 'Indian festive craft: warm marigold and saffron shapes with a plum outline, a fine gold inner line, rangoli dot-work and a tiny diya flame.', good: 'Diwali and Durga Puja greetings, Indian brands, weddings, festive menus and offers' },
    rangoli: { say: 'Clean objects in a warm festive glow, each with one Indian festival motif: rangoli petals, a lotus, a toran, a marigold or a diya flame.', good: 'Diwali, Durga Puja, Holi and Navratri campaigns, festive sales, app themes' },
    halloween: { say: 'Spooky-cute Halloween: pumpkin, witch-purple and midnight shapes with candle-lit carvings, slime drips and a tiny bat.', good: 'Halloween campaigns, party invites, game events, app themes, social posts' },
    christmas: { say: 'Cosy Christmas: cranberry, pine and gold shapes with a snow cap on every top edge, candy-cane stripes and a sprig of holly.', good: 'Christmas campaigns, holiday emails, gift guides, advent calendars, app themes' },
    lunar: { say: 'Lunar New Year: lucky red lacquer with a gold-foil rim, jade details, paper-cut cloud scrolls, silk tassels and plum blossoms.', good: 'Lunar New Year and Chinese New Year campaigns, red-envelope promos, greetings, app themes' },
    valentine: { say: "Cute Valentine's stickers: pink-to-red cartoon shapes with a berry outline, polka dots, tiny blushing faces and floating hearts.", good: "Valentine's and Galentine's campaigns, cards, dating apps, gift shops, social posts" },
  }
  const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four', 'twenty-five', 'twenty-six', 'twenty-seven', 'twenty-eight', 'twenty-nine', 'thirty', 'thirty-one', 'thirty-two', 'thirty-three', 'thirty-four', 'thirty-five', 'thirty-six', 'thirty-seven', 'thirty-eight', 'thirty-nine', 'forty']
  const numw = k => NUMW[k] || String(k)
  // text colour that reads on a filled swatch (AA): ink or white, whichever contrasts more
  const lumOf = h => hexRgb(h).map(c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }).reduce((a, c, k) => a + c * [0.2126, 0.7152, 0.0722][k], 0)
  function hexRgb(h) { h = h.replace('#', ''); const v = parseInt(h, 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255] }
  const onOf = h => { const L = lumOf(h); return (1.05 / (L + 0.05)) >= ((L + 0.05) / (lumOf('#111318') + 0.05)) ? '#FFFFFF' : '#111318' }
  const styleMods = await loadStyles()
  const STYLES = Object.values(styleMods).sort((a, b) => rank(a.name) - rank(b.name)).map(s => ({
    name: s.name, title: s.title || cap(s.name), kind: s.kind || 'creative', description: s.description || '', root: s.root || {}, strokeWidth: s.strokeWidth || false,
    hex: HEX[s.name], on: onOf(HEX[s.name]), group: (GROUPS.find(g => g.styles.includes(s.name)) || { id: 'more' }).id, groupTitle: (GROUPS.find(g => g.styles.includes(s.name)) || { title: 'More' }).title, palette: PALETTE.has(s.name),
    ...(PLAIN[s.name] || { say: s.description, good: '' }),
  }))
  function rank(n) { const i = ORDER.indexOf(n); return i < 0 ? 99 : i }
  const STYLE = Object.fromEntries(STYLES.map(s => [s.name, s]))
  // theme-aware style colour for inline use: the token (brighter in dark mode) with the light hex as fallback
  const scv = n => `--sc:var(--c-${n}, ${STYLE[n] ? STYLE[n].hex : HEX[n]});--sc-on:var(--c-${n}-on, ${STYLE[n] ? STYLE[n].on : '#FFFFFF'})`
  const NS = STYLES.length
  // the headline total, "over 25,000": every icon in every style plus the live icons (forge/dynamic generators, each in every
  // style), rounded DOWN to a whole 5,000 (same rule as site.js counts().over and site-data.mjs pageCounts)
  const N_LIVE = (() => { try { return fs.readdirSync(path.join(ROOT, 'forge', 'dynamic')).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).length } catch { return 0 } })()
  // animated loaders (forge/LOADERS.md): the catalogue emit-loaders wrote, when present
  const LOADERS = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'packages', 'loaders', 'dist', 'catalog.json'), 'utf8')) } catch { return [] } })()
  const LOADERS_MAIN = LOADERS.filter(l => l.group !== 'morph'), LOADER_MORPHS = LOADERS.filter(l => l.group === 'morph')
  const overText = () => 'over ' + (Math.floor((ICONS.length + N_LIVE) * NS / 5000) * 5000).toLocaleString('en-US')
  // Choosing a style (site/STYLE-PICKER.md): FEATURED (the short row), USES ("What are you making?") and NEW_STYLES
  // have one source of truth, site/js/site.js, read here the same way style-groups.mjs reads GROUPS.
  const SITE_ARR = (() => {
    let src = ''; try { src = fs.readFileSync(path.join(ROOT, 'site', 'js', 'site.js'), 'utf8') } catch { }
    return (name, fb) => {
      try {
        const at = src.indexOf(`var ${name} = [`); if (at < 0) return fb
        const open = src.indexOf('[', at); let depth = 0, end = -1
        for (let k = open; k < src.length; k++) { const c = src[k]; if (c === '[') depth++; else if (c === ']' && --depth === 0) { end = k; break } }
        const v = new Function(`return ${src.slice(open, end + 1)}`)()
        return Array.isArray(v) ? v : fb
      } catch { return fb }
    }
  })()
  const FEATURED = uniq(SITE_ARR('FEATURED', ['line', 'solid', 'duo', 'clay', 'glass', 'suite', 'soft3d', 'kawaii'])).filter(s => STYLE[s])
  const USES = SITE_ARR('USES', []).map(u => ({ id: u.id, title: u.title, styles: (u.styles || []).filter(s => STYLE[s]) })).filter(u => u.id && u.title && u.styles.length)
  const NEW_STYLES = new Set(SITE_ARR('NEW_STYLES', []).filter(s => STYLE[s]))
  const BLURB = Object.fromEntries(STYLE_GROUPS.map(g => [g.id, g.blurb || '']))
  // the style groups with every style placed (a style no group lists yet goes in "More")
  const SGROUPS = (() => { const gs = GROUPS.map(g => ({ ...g, blurb: BLURB[g.id], styles: g.styles.filter(s => STYLE[s]) })).filter(g => g.styles.length); const extra = STYLES.map(s => s.name).filter(s => !gs.some(g => g.styles.includes(s))); if (extra.length) gs.push({ id: 'more', title: 'More', blurb: 'More looks.', styles: extra }); return gs })()
  // "good for" in a few words: the first three things on the list
  const goodShort = s => { const g = String(STYLE[s].good || '').split(/,\s*/).filter(Boolean); return cap(g.slice(0, 3).join(', ')) }
  // the short row: the current style, then the featured ones (the browser adds recently used styles)
  const rowStyles = (cur, max = 8, only) => uniq([cur, ...FEATURED, ...STYLES.map(s => s.name)]).filter(s => STYLE[s] && (!only || only.includes(s))).slice(0, max)

  /* ───────────── icons ───────────── */
  const names = listIcons()
  const rawText = {}, ICONS = []
  for (const n of names) {
    rawText[n] = fs.readFileSync(path.join(ICON_DIR, `${n}.json`), 'utf8')
    const r = JSON.parse(rawText[n])
    const aliases = uniq((r.aliases || []).map(clean)).filter(a => a && a !== n)
    const synonyms = uniq((r.synonyms || []).map(clean)).filter(a => a && a !== n && !aliases.includes(a))
    ICONS.push({ name: n, title: titleOf(n), category: r.category || 'objects', description: (r.description || '').trim(), aliases, synonyms, tags: uniq(r.tags || []), mtime: fs.statSync(path.join(ICON_DIR, `${n}.json`)).mtime })
  }
  function clean(s) { return String(s || '').trim().toLowerCase() }
  const BY = Object.fromEntries(ICONS.map(i => [i.name, i]))
  const CATS = uniq([...(manifest.categories || []), ...ICONS.map(i => i.category)]).filter(c => ICONS.some(i => i.category === c))
  const inCat = c => ICONS.filter(i => i.category === c)
  const aliasIndex = {}
  for (const i of ICONS) for (const a of i.aliases) if (!BY[a]) (aliasIndex[a] ||= []).push(i.name)
  // "Also known as": aliases first, then human synonyms; drop obvious typos that only exist for search
  const akaCache = {}
  const akaOf = i => akaCache[i.name] ||= dropTypos([i.name.replace(/-/g, ' '), ...i.aliases.map(a => a.replace(/-/g, ' ')), ...i.synonyms]).slice(1)
  // search data deliberately carries misspellings ("hosue", "garbige", "delet"); keep them out of visible copy.
  // The rule: a one-word name is a typo when it is not a word the set uses on purpose (VOCAB) and it is one slip away
  // from a name the icon is really called: two letters swapped (hosue), a doubled letter lost or added (bel, stopp),
  // the last letter dropped (hom), or, in long words, one inner letter dropped or wrong (calender).
  // British/American spellings and plain word forms (+s, +er, +ing...) are never typos.
  const TYPO_WORDS = s => String(s || '').toLowerCase().match(/[a-z]+/g) || []
  const VOCAB = (() => {
    const v = new Set(['complain', 'blocklist', 'tic', 'persona', 'busses', 'dumbbells', 'laundrette', 'equaliser', 'defenseless']), seen = {}  // real words the rule would catch
    for (const i of ICONS) {
      for (const w of [...TYPO_WORDS(i.name.replace(/-/g, ' ')), ...TYPO_WORDS(i.description), ...i.tags.flatMap(TYPO_WORDS), ...TYPO_WORDS(i.category)]) v.add(w)
      const own = new Set()
      // words inside a phrase were written on purpose; so were words two or more icons share (typos are one-offs)
      for (const a of [...i.aliases, ...i.synonyms]) { const w = TYPO_WORDS(a.replace(/-/g, ' ')); if (w.length > 1) w.forEach(x => v.add(x)); w.forEach(x => own.add(x)) }
      for (const x of own) seen[x] = (seen[x] || 0) + 1
    }
    for (const [k, c] of Object.entries(seen)) if (c > 1) v.add(k)
    return v
  })()
  const spellNorm = s => s.replace(/is(e|ed|es|er|ers|ing|ation)$/, 'iz$1').replace(/([^aeiou])re(s?)$/, '$1er$2').replace(/ence$/, 'ense').replace(/our/, 'or').replace(/ll(ed|ing|er|ment)$/, 'l$1').replace(/gement$/, 'gment').replace(/ogue$/, 'og')
  function slip(x, y) {
    if (x === y || spellNorm(x) === spellNorm(y)) return false
    const lx = x.length, ly = y.length, [s, l] = lx < ly ? [x, y] : [y, x]
    if (l.startsWith(s) && /^(s|es|y|ic|ics|er|ers|r|or|al|ly|ish|ing|ed|d|a|n|ness)$/.test(l.slice(s.length))) return false
    if (lx === ly) {
      const d = []; for (let k = 0; k < lx; k++) if (x[k] !== y[k]) d.push(k)
      if (d.length === 2 && d[1] === d[0] + 1 && x[d[0]] === y[d[1]] && x[d[1]] === y[d[0]]) return lx >= 4
      return d.length === 1 && lx >= 6 && d[0] > 0 && d[0] < lx - 2
    }
    if (Math.abs(lx - ly) !== 1) return false
    for (let k = 0; k < l.length; k++) if (l.slice(0, k) + l.slice(k + 1) === s) {
      if (k > 0 && (l[k] === l[k - 1] || l[k] === l[k + 1])) return true
      if (lx < ly && k === ly - 1 && lx >= 3 && !/[sty]/.test(y[k])) return true
      return lx < ly && k > 0 && lx >= 6
    }
    return false
  }
  function dropTypos(arr) {
    const out = []
    for (const x of uniq(arr)) {
      if (x.length < 2) continue
      const bad = !x.includes(' ') && out.some(y => y.replace(/ /g, '') === x) ||
        (!x.includes(' ') && x.length >= 3 && !VOCAB.has(x) && out.some(y => slip(x, y.replace(/ /g, '')) || y.split(' ').some(w => w.length >= 3 && w !== x && slip(x, w))))
      if (!bad) out.push(x)
    }
    return out
  }

  /* ───────────── render (cached per icon x style by content hash) ───────────── */
  // a style's hash covers its own file and every helper it imports (recursively), plus the kernel and loader,
  // so editing one renderer re-renders one column, not all ${NS} of them
  const SHARED_SRC = sha([...listDir(path.join(ROOT, 'forge', 'kernel'), '.mjs').map(fl => fs.readFileSync(path.join(ROOT, 'forge', 'kernel', fl), 'utf8')), fs.readFileSync(path.join(ROOT, 'forge', 'lib', 'load.mjs'), 'utf8')].join('\u0000'))
  function styleSources(file, seen = new Set()) {
    if (seen.has(file) || !fs.existsSync(file)) return seen
    seen.add(file)
    for (const m of fs.readFileSync(file, 'utf8').matchAll(/from\s+['"](\.\/[^'"]+)['"]/g)) styleSources(path.join(path.dirname(file), m[1]), seen)
    return seen
  }
  const STYLE_HASH = Object.fromEntries(STYLES.map(st => [st.name, sha(SHARED_SRC + [...styleSources(path.join(STYLE_DIR, `${st.name}.mjs`))].sort().map(fl => fs.readFileSync(fl, 'utf8')).join('\u0000'))]))
  // an icon a style draws by hand (forge/hand/<style>/<icon>.mjs) also keys on that override and what it imports
  const iconStyleHash = (sn, n) => { const h = handHash(sn, n); return h ? STYLE_HASH[sn] + ':' + h : STYLE_HASH[sn] }
  const RC_FILE = path.join(CACHE_DIR, 'render-cache-v2.json')
  let rc = (!FORCE && readJSON(RC_FILE)) || { icons: {} }
  const jobs = []
  for (const n of names) {
    const h = sha(rawText[n]), e = rc.icons[n] && rc.icons[n].h === h ? rc.icons[n] : (rc.icons[n] = { h, svg: {}, sh: {} })
    const want = STYLES.map(st => st.name).filter(sn => e.sh[sn] !== iconStyleHash(sn, n))
    if (want.length) jobs.push([n, want])
  }
  if (jobs.length) {
    const tr = Date.now()
    const rendered = await renderMany(jobs)
    for (const [n, want] of jobs) for (const sn of want) { rc.icons[n].svg[sn] = rendered[n] ? rendered[n][sn] : null; rc.icons[n].sh[sn] = iconStyleHash(sn, n) }
    console.log(`  site-seo: rendered ${jobs.reduce((a, j) => a + j[1].length, 0)} icon-styles (${jobs.length} icons) in ${Date.now() - tr} ms`)
  }
  for (const k of Object.keys(rc.icons)) if (!BY[k]) delete rc.icons[k]
  for (const e of Object.values(rc.icons)) for (const sn of Object.keys(e.svg)) if (!STYLE_HASH[sn]) { delete e.svg[sn]; delete e.sh[sn] }
  if (jobs.length) fs.writeFileSync(RC_FILE, JSON.stringify(rc))
  const INNER = n => rc.icons[n].svg
  for (const i of ICONS) i.styles = STYLES.map(st => st.name).filter(sn => INNER(i.name)[sn])
  // RICH: styles whose drawings carry gradients (forge/CONTRACT.md "Rich styles"). HEAVY: rich, or big drawings (avg > 4.5 KB).
  // Heavy styles never ride inline in bulk: icon pages fetch them with data/by-icon/<name>.js once the page is up, and the
  // style hubs inline their first category, the rest arriving per category (data/hub/<style>/<category>.js) as you scroll.
  const RICH = new Set(), HEAVY = new Set()
  for (const st of STYLES) {
    let k = 0, bytes = 0, grad = false
    for (const i of ICONS) { const m = INNER(i.name)[st.name]; if (!m) continue; k++; bytes += m.length; if (!grad && /<(linear|radial)Gradient\b/.test(m)) grad = true }
    st.rich = grad
    if (grad) RICH.add(st.name)
    if (grad || (k && bytes / k > 4500)) HEAVY.add(st.name)
  }
  // Gradient ids (wg-<style>-<icon>-<n>) must be unique per copy on a page: every inline copy gets a page-local suffix
  // (_p1, _p2…; the counter restarts with each page, so a page's bytes never depend on the pages built before it)
  let UID = 0
  const uniqIds = m => !m || m.indexOf('wg-') < 0 ? m : (sfx => m.replace(/(\bid="|url\(#|href="#)(wg-[\w-]*?)(?=["')])/g, (x, a, id) => a + id + sfx))('_p' + (++UID).toString(36))
  // a drawing split into its gradient <defs> and the rest (sprites hoist the defs out of the <symbol>s)
  const splitDefs = m => { const d = String(m || '').match(/<defs>([\s\S]*?)<\/defs>/); return d ? { defs: d[1], body: m.replace(d[0], '') } : { defs: '', body: m || '' } }

  async function renderMany(list) {
    const cost = list.reduce((a, j) => a + j[1].length, 0)
    const threads = Math.max(1, Math.min(8, (os.cpus()?.length || 2) - 1, Math.ceil(cost / 40)))
    if (threads === 1) {
      const out = {}
      for (const [n, want] of list) { const icon = loadIcon(n), svg = {}; for (const sn of want) { svg[sn] = null; try { svg[sn] = nodesToMarkup(renderIcon(styleMods[sn], icon)) } catch { } } out[n] = svg }
      return out
    }
    const slices = Array.from({ length: threads }, (_, k) => list.filter((_, i) => i % threads === k))
    const parts = await Promise.all(slices.map(sl => new Promise((ok, fail) => {
      const w = new Worker(SELF, { workerData: { withSeoWorker: true, jobs: sl } })
      w.once('message', m => { ok(m); w.terminate() }); w.once('error', fail)
    })))
    return Object.assign({}, ...parts)
  }

  /* ───────────── motion specs (forge/motion/<name>.json, see forge/MOTION.md) ───────────── */
  const MOTION_DIR = path.join(ROOT, 'forge', 'motion')
  const MOTION = {}
  for (const n of names) { const j = readJSON(path.join(MOTION_DIR, `${n}.json`)); if (j && j.loop && j.loop.preset) MOTION[n] = j }
  const MOTION_PRESETS = ['spin', 'spin-once', 'tick', 'pulse', 'beat', 'breathe', 'float', 'bounce', 'sway', 'ring', 'wiggle', 'shake', 'nod', 'nudge', 'pass', 'rise', 'drop', 'blink', 'flicker', 'twinkle', 'pop', 'tada', 'jelly', 'flip', 'rock', 'tilt', 'zoom', 'orbit', 'glow', 'draw', 'type', 'fill']
  const MOTION_EFFECTS = ['fade', 'scale', 'rotate', 'flip', 'slide-up', 'slide-down', 'slide-left', 'slide-right', 'blur', 'spin', 'morph', 'draw']

  /* ───────────── helpers ───────────── */
  function readJSON(f) { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return null } }
  function listDir(d, ext) { return fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith(ext)).sort() : [] }
  function uniq(a) { return [...new Set(a)] }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1) }
  function titleOf(n) {
    const W = { qr: 'QR', id: 'ID', cpu: 'CPU', pdf: 'PDF', rss: 'RSS', tv: 'TV', ccw: 'CCW', cw: 'CW', wifi: 'Wi-Fi', at: 'At', x: 'X' }
    return n.split('-').map(w => W[w] || cap(w)).join(' ')
  }
  const CAT_TITLE = { ai: 'AI', ui: 'UI', 'indian-festivals': 'Indian festivals', christmas: 'Christmas', 'lunar-new-year': 'Lunar New Year', valentines: "Valentine's", halloween: 'Halloween', avatars: 'Avatars' }
  const catTitle = c => CAT_TITLE[c] || cap(c)
  const CAT_WORD = { 'indian-festivals': 'Indian festival', avatars: 'avatar', 'lunar-new-year': 'Lunar New Year' }
  const catWord = c => CAT_WORD[c] || CAT_TITLE[c] || c // in a sentence: "every AI icon", "every arrows icon"
  const pascal = n => n.split('-').map(cap).join('')
  // names that would shadow a JS/DOM global or a common framework export: show the <Name>Icon export instead
  const CLASH = new Set(['Map', 'Image', 'History', 'File', 'Link', 'Navigation', 'Clipboard', 'Keyboard', 'Bluetooth', 'Screen', 'Option', 'Text', 'Location', 'Range', 'Selection', 'Notification', 'Set', 'Date', 'Error', 'Symbol', 'Proxy', 'Worker', 'Lock', 'Headers', 'Request', 'Response'])
  const comp = n => { const p = pascal(n); return CLASH.has(p) ? p + 'Icon' : p }
  const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const md = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>')
  const plain = s => s.replace(/`([^`]+)`/g, '$1')
  const list = (a, conj = 'and') => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (a.length > 2 ? ',' : '') + ` ${conj} ` + a[a.length - 1]
  const dateOf = d => new Date(d).toISOString().slice(0, 10)
  const fileDate = f => fs.existsSync(f) ? dateOf(fs.statSync(f).mtime) : null
  const maxDate = ds => ds.filter(Boolean).sort().pop()
  const CDN = 'https://cdn.jsdelivr.net/npm'
  // the newest styles' files live in companion packages (core-plus, classes-plus, soft3d): cdnPkg / cdnDir (emit-core.mjs)
  const cdnSvg = (style, n) => `${CDN}/${SCOPE}/${cdnPkg(style)}@latest/${cdnDir(style)}/svg/${style}/${n}.svg`
  // style -> companion package, for the snippet tokens {core} / {classes} (site/js/icon-page.js fills them per style)
  const HOMES = st => Object.fromEntries(st.filter(x => cdnPkg(x) !== 'core').map(x => [x, cdnPkg(x)]))
  // light path first: cdn.js / with-loader.js download only the icons a page shows (one small file each).
  // with-<style>.css holds a whole style (with-line.css ~26 KB gzipped); with-all.css (~6.3 MB gzipped) is a prototype-only opt-in.
  const WEB_JS = `${CDN}/${SCOPE}/web@latest/dist/cdn.js`
  const CLASSES_LOADER = `${CDN}/${SCOPE}/classes@latest/dist/with-loader.js`
  const CLASSES_CSS = `${CDN}/${SCOPE}/classes@latest/dist/with-all.css`
  const classCss = st => `${CDN}/${SCOPE}/${cdnPkg(st, 'classes')}@latest/${cdnDir(st, 'classes')}/with-${st}.css`
  const motionIconCss = n => `${CDN}/${SCOPE}/motion@latest/dist/icons/${n}.css`
  const pageUrl = n => `${BASE}/icons/${n}.html`
  const catUrl = c => `${BASE}/categories/${c}.html`
  const styleUrl = s => `${BASE}/styles/${s}.html`
  const LICENSE_URL = 'https://opensource.org/license/mit'
  const LICENSE_PAGE = fs.existsSync(path.join(SITE, 'license.html')) ? `${BASE}/license.html` : `${REPO}/blob/main/LICENSE`
  const EVERGROW = { '@type': 'Organization', '@id': `${PUB.url}/#org`, name: PUB.name, url: PUB.url }
  const ORG = { '@type': 'Organization', '@id': `${BASE}/#org`, name: BRAND, alternateName: ['withicons', 'With Icons'], url: `${BASE}/`, logo: `${BASE}/brand/icon-512.png`, brand: { '@type': 'Brand', name: PUB.name }, parentOrganization: { '@id': EVERGROW['@id'] }, sameAs: [REPO] }
  const SITE_NODE = { '@type': 'WebSite', '@id': `${BASE}/#website`, name: BRAND, alternateName: 'withicons.com', url: `${BASE}/`, publisher: { '@id': ORG['@id'] }, inLanguage: 'en',
    potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: `${BASE}/icons.html?q={search_term_string}` }, 'query-input': 'required name=search_term_string' } }
  const CODE_NODE = { '@type': 'SoftwareSourceCode', '@id': `${BASE}/#code`, name: `${BRAND} icon library`, codeRepository: REPO, license: LICENSE_URL, programmingLanguage: ['SVG', 'JavaScript', 'TypeScript'], author: { '@id': ORG['@id'] }, publisher: { '@id': EVERGROW['@id'] } }
  const BASE_GRAPH = [ORG, EVERGROW, SITE_NODE]
  const exists = rel => fs.existsSync(path.join(SITE, rel))
  // "Download all" zips per style (forge/tools/site-downloads.mjs -> site/downloads/*.zip + data/downloads.json). Plain
  // <a download> links that work without JS; js/download-all.js (WI.downloadAll) upgrades them in place. A style whose zip
  // was not built gets no link.
  const DL = readJSON(path.join(SITE, 'data', 'downloads.json')) || {}
  const dlOf = s => { const d = DL.styles && DL.styles[s]; return d && d.file && exists(d.file) ? d : null }
  const DL_GLYPH = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11.5"/><path d="M7.5 10.5 12 15l4.5-4.5"/><path d="M4 15.5v2.5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2.5"/></svg>'
  const dlMain = (s, d) => `Download all ${d.icons.toLocaleString('en-US')} ${STYLE[s].title} SVGs`
  const dlNote = d => `.zip, ${d.size}`
  // the small link on an icon page's "All styles" section: the whole set in the style picked on the page (js/icon-page.js
  // follows the picked style; without JS it is the icon's first style)
  const dlSet = s => { const d = dlOf(s); if (!d) return ''
    return `<p class="ip-dlset"><a href="../${d.file}" download="${d.file.split('/').pop()}" data-dl-set="${s}">${DL_GLYPH}<span><span data-dl-set-t>${esc(dlMain(s, d))}</span> <small data-dl-set-n>(${esc(dlNote(d))})</small></span></a></p>` }
  // the style hub's third hero action, a quiet secondary button beside "Open in the library" and "See all": "Download all"
  // over a muted "734 SVGs · ZIP · 1.43 MB" (same markup js/download-all.js paints; the numbers come from the built zip)
  const dlButton = s => { const d = dlOf(s); if (!d) return ''
    const n = d.icons.toLocaleString('en-US')
    return `<a class="btn btn-ghost btn-lg dl-all" data-download-all="${s}" data-variant="hub" href="../${d.file}" download="${d.file.split('/').pop()}" aria-label="${esc(dlMain(s, d))} (ZIP, ${esc(d.size)})"><span class="dl-all-ic" aria-hidden="true">${DL_GLYPH}</span><span class="dl-all-t"><span class="dl-all-main">Download all</span><span class="dl-all-note">${n} SVGs · ZIP · ${esc(d.size)}</span></span></a>` }
  // the style hub's quick downloads: the whole style in one zip per format, SVG first, then one PNG zip per size
  // (site-downloads.mjs PNG_SIZES -> downloads.json styles[s].png). Plain <a download> links, no JS; the visible text is
  // the format and the zip's size, the hidden prefix names the style and count for screen readers.
  const pngOf = s => { const d = dlOf(s); return d && Array.isArray(d.png) ? d.png.filter(p => p && p.file && exists(p.file)) : [] }
  const dlQuick = s => { const d = dlOf(s); if (!d) return ''
    const png = pngOf(s), n = d.icons.toLocaleString('en-US'), T = STYLE[s].title
    const item = (file, main, note) => `<li><a class="btn btn-ghost dl-all dl-q" href="../${file}" download="${file.split('/').pop()}"><span class="dl-all-ic" aria-hidden="true">${DL_GLYPH}</span><span class="visually-hidden">Download all ${n} ${esc(T)} icons as </span><span class="dl-all-t"><span class="dl-all-main">${esc(main)}</span><span class="dl-all-note">${esc(note)}</span></span></a></li>`
    const sizes = png.length ? `; PNG comes in ${numw(png.length)} sizes from ${png[0].px} to ${png[png.length - 1].px} px, on a transparent background${STYLE[s].palette ? '' : ', drawn in near-black'}` : ''
    return `<section class="ip-section hub-dl" id="download" aria-labelledby="dl-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="dl-h">Download the <span class="ip-hand">whole set</span></h2><p>All ${n} ${esc(T)} icons in one ZIP, one click each. SVG scales to any size${sizes}.</p></div>
  <ul class="dl-quick">${item(d.file, 'SVG', `ZIP · ${d.size}`)}${png.map(p => item(p.file, `PNG ${p.px} px`, `ZIP · ${p.size}`)).join('')}</ul>
</div></section>` }
  const guide = slug => exists(`guides/${slug}.html`) ? `guides/${slug}.html` : 'guides/index.html'

  // inline svg for a page; decorative by default
  function svgEl(n, style, o = {}) {
    const inner = INNER(n)[style]; if (inner == null) return ''
    const a = { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: o.size, height: o.size, ...STYLE[style].root, class: o.cls, 'aria-hidden': o.label ? undefined : 'true', role: o.label ? 'img' : undefined, 'aria-label': o.label, focusable: 'false', 'data-ph': o.ph }
    return `<svg${attrs(a)}>${uniqIds(inner)}</svg>`
  }
  // the standalone file (what "Copy SVG code" copies; same shape as @withicons/core/dist/svg)
  function svgFile(n, style) {
    const a = { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', ...STYLE[style].root }
    return `<svg${attrs(a)}>${INNER(n)[style]}</svg>`
  }
  function useEl(style, o = {}) {
    const a = { viewBox: '0 0 24 24', width: o.size, height: o.size, ...STYLE[style].root, class: o.cls, 'aria-hidden': o.label ? undefined : 'true', role: o.label ? 'img' : undefined, 'aria-label': o.label, focusable: 'false', 'data-root': o.dataRoot ? '' : undefined }
    return `<svg${attrs(a)}><use href="#s-${style}"/></svg>`
  }

  // tiny syntax colouring for code blocks (text stays copyable via textContent)
  function hl(code) {
    const re = /(\/\/[^\n]*|<!--[\s\S]*?-->)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")|\b(import|from|export|const|function|return|class|default|as)\b|(<\/?[A-Za-z][\w.-]*)/g
    let out = '', last = 0, m
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index))
      const cls = m[1] ? 'tk-c' : m[2] ? 'tk-s' : m[3] ? 'tk-k' : 'tk-t'
      out += `<span class="${cls}">${esc(m[0])}</span>`
      last = re.lastIndex
    }
    return out + esc(code.slice(last))
  }
  const I = {
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5 V6 A2.5 2.5 0 0 0 13 3.5 H6 A2.5 2.5 0 0 0 3.5 6 V13 A2.5 2.5 0 0 0 6 15.5 H8.5"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3.5 V15 M7 10.5 L12 15.5 L17 10.5 M4.5 19.5 H19.5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8.5 7 L3.5 12 L8.5 17 M15.5 7 L20.5 12 L15.5 17"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z"/><path d="M19 3 V6 M17.5 4.5 H20.5"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    arr: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12 H19 M13 6 L19 12 L13 18"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6.5 9.5 L12 15 L17.5 9.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 6.5 A2.5 2.5 0 0 1 7 4 H17 A2.5 2.5 0 0 1 19.5 6.5 V14 A2.5 2.5 0 0 1 17 16.5 H11 L7 20 V16.5 A2.5 2.5 0 0 1 4.5 14 Z"/><path d="M9 10.2 H9.01 M12 10.2 H12.01 M15 10.2 H15.01"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3.5 C9 7.5 6 10.6 6 14 A6 6 0 0 0 18 14 C18 10.6 15 7.5 12 3.5 Z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M10 8.8 V15.2 L15.2 12 Z"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 9 H17.5 M14 5.5 L17.5 9 L14 12.5 M19.5 15 H6.5 M10 11.5 L6.5 15 L10 18.5"/></svg>',
    slides: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="12.5" rx="2"/><path d="M12 16.5V20M8.5 20h7M7 12.5l3-3 2.5 2 4-4.5"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3.5l6.5 9-6.5 8-6.5-8z"/><path d="M12 3.5v8"/><circle cx="12" cy="12.6" r="1.6"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 8.5h18M9.5 12.5l-2 2 2 2M14.5 12.5l2 2-2 2"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M10 9.5 V14.5 L14.5 12 Z"/></svg>',
  }
  // every UI glyph carries a default size, so a missing CSS rule can never render it page-wide
  for (const k in I) I[k] = I[k].replace('<svg ', '<svg width="20" height="20" ')
  // JustEdit, our sister product (also powered by Evergrow): a small card under the download goals (icon-page.css .ip-je)
  const JE_EXT = '<svg class="ip-je-ext" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 L17 7 M9 7 H17 V15"/></svg>'
  const jeCard = T => `<a class="ip-je" href="https://justedit.io" target="_blank" rel="noopener"><img class="ip-je-mark" src="../brand/justedit-icon.svg" width="44" height="44" alt="" decoding="async" loading="lazy"><span class="ip-je-t"><b>Use the ${esc(T)} icon in JustEdit, free forever</b><small>Put it on posters, invitations, posts and PDFs in the free photo, design and PDF editor. No sign-up, no watermark.</small><span class="ip-je-go">Open JustEdit${JE_EXT}<span class="visually-hidden"> (opens in a new tab)</span></span></span></a>`
  function codeBlock(id, code, { lang = '', highlight = true } = {}) {
    return `<div class="ip-code"><div class="ip-code-bar"><span>${esc(lang || 'code')}</span><button class="ip-copy" type="button" data-ip-copy="#${id}">${I.copy}<span>Copy</span></button></div><pre tabindex="0"><code id="${id}">${highlight ? hl(code) : esc(code)}</code></pre></div>`
  }

  /* ───────────── chrome (exact markup from site/DESIGN.md) ───────────── */
  const HEADER = `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <a class="logo" href="index.html" aria-label="with icons, home">
    <span class="logo-morph" aria-hidden="true" data-logo-morph></span>
    <span class="logo-type">
      <span class="logo-words"><span class="logo-with">with</span><span class="logo-icons">icons</span></span>
      <span class="logo-by">powered by <b>evergrow</b></span>
    </span>
  </a>
  <nav class="site-nav" aria-label="Primary">
    <a href="icons.html">Icons</a><a href="live.html" class="nav-live">Live icons</a><a href="loaders.html" class="nav-loaders">Loaders<span class="nav-new">New</span></a><a href="guides/index.html">How to use</a>
    <a href="developers.html">Developers</a><a href="ai.html">For AI</a><a href="about.html">About</a>
  </nav>
  <div class="site-actions">
    <button class="search-trigger" type="button" data-search-open aria-label="Search icons"><kbd>/</kbd></button>
    <a class="feedback-link" href="https://github.com/withevergrow/withicons/issues/new?template=icon-request.yml" title="Request an icon or send feedback (GitHub)"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 4.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7.5L7 21v-3.5H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z"/><path d="M12 8v6M9 11h6"/></svg><span class="visually-hidden">Request an icon or send feedback (opens GitHub)</span></a>
    <button class="theme-toggle" type="button" data-theme-toggle aria-label="Toggle dark mode"></button>
    <a class="cta" href="icons.html">Browse icons</a>
  </div>
</header>`
  const FOOTER = readFooter()
    .replace(/\b\d+ free icons in \d+ styles/, `${ICONS.length} free icons in ${NS} styles`)
    .replace(/Browse all \d+</, `Browse all ${ICONS.length}<`)
    .replace(/The \d+ styles</, `The ${NS} styles<`)
  function readFooter() {
    // the footer is owned by the brand layer; take it verbatim from DESIGN.md so every page matches
    try {
      const d = fs.readFileSync(path.join(SITE, 'DESIGN.md'), 'utf8'), i = d.indexOf('**Footer — paste exactly')
      if (i >= 0) { const a = d.indexOf('```html', i) + 7, b = d.indexOf('```', a); const f = d.slice(a, b).trim(); if (f.startsWith('<footer')) return f }
    } catch { }
    return `<footer class="site-footer"><div class="foot-inner"><div class="foot-base"><span>© ${YEAR} with icons · MIT License</span><a class="evergrow-link" href="https://withevergrow.com"><span data-evergrow-mark></span>Powered by Evergrow</a></div></div></footer>`
  }
  const prefixed = (html, pre) => html.replace(/(href|src|srcset)="(?!https?:|#|\/|mailto:|data:)([^"]*)"/g, (m, k, v) => `${k}="${k === 'srcset' ? v.split(/,\s*/).map(x => pre + x).join(', ') : pre + v}"`)

  function page(o) { const h = pageHtml(o); UID = 0; return h }
  function pageHtml({ title, description, canonical, og, ogAlt, jsonld, main, bodyClass = 'ip-page', styleCls = 's-line', keywords, dl = false }) {
    const P = '../'
    // icon pages load nothing heavy up front: js/icon-page.js fetches the studio (css/editor.css, vendor/motion/*,
    // js/palette-map.js, data/palettes/<name>.js, js/editor.js) once the page is idle or the visitor reaches for it, and the
    // download formats (js/export/*) on the first download. No data/motion.js: the page's own JSON carries this icon's motion.
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${keywords ? `<meta name="keywords" content="${esc(keywords)}">\n` : ''}<link rel="canonical" href="${canonical}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#FBF8F3" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0D0F14" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(BRAND)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${og}">
<script>document.documentElement.className+=' js';try{var t=localStorage.getItem('with-theme-v2');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light')}catch(e){}</script>
<link rel="preload" href="${P}fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${P}fonts/caveat-logo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${P}css/tokens.css">
<link rel="stylesheet" href="${P}css/chrome.css">
<link rel="stylesheet" href="${P}css/icon-page.css">
${dl ? `<link rel="stylesheet" href="${P}css/download-all.css">
` : ''}<link rel="icon" href="${P}favicon.svg" type="image/svg+xml">
${exists('brand/apple-touch-icon.png') ? `<link rel="apple-touch-icon" href="${P}brand/apple-touch-icon.png">\n` : ''}${exists('site.webmanifest') ? `<link rel="manifest" href="${P}site.webmanifest">\n` : ''}<link rel="alternate" type="text/plain" title="llms.txt" href="${P}llms.txt">
<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>
</head>
<body class="${bodyClass} ${styleCls}">
${prefixed(HEADER, P)}
<main id="main">
${main}
</main>
${prefixed(FOOTER, P)}
<script src="${P}js/site.js" defer></script>
<script src="${P}js/icon-page.js" defer></script>
${dl ? `<script src="${P}js/download-all.js" defer></script>
` : ''}</body>
</html>
`
  }
  const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((c, i) => i === items.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${c.href}">${esc(c.name)}</a></li>`).join('')}</ol></nav>`
  const crumbLd = (id, items) => ({ '@type': 'BreadcrumbList', '@id': id, itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })) })

  /* ───────────── copy ───────────── */
  const CAT_INTRO = {
    navigation: 'Wayfinding icons for moving around: home, menus, chevrons, sidebars and "more" buttons.',
    arrows: 'Arrows for direction, movement, sorting and flow: straight, diagonal, curved and cornered.',
    actions: 'The verbs of an app: add, edit, copy, delete, save, search, filter, undo and the rest of the toolbar.',
    status: 'Feedback and state: success, warning, error, info, loading and help.',
    media: 'Play, pause, skip, volume, microphone, camera, film and music.',
    files: 'Documents and folders: file types, archives, spreadsheets, PDFs and images.',
    communication: 'Mail, chat bubbles, phone calls, notifications and announcements.',
    users: 'People and accounts: a user, a team, add or remove someone, profiles and contact cards.',
    commerce: 'Money and shopping: carts, bags, wallets, cards, coins, receipts, tags and shops.',
    time: 'Clocks and calendars: dates, schedules, timers, alarms, history and hourglasses.',
    devices: 'Hardware: phones, laptops, monitors, keyboards, printers, batteries and connectivity.',
    layout: 'Page structure and views: grids, lists, columns, sidebars, dashboards, tables and layers.',
    text: 'Typography and editing: bold, italic, underline, alignment, headings, lists and quotes.',
    maps: 'Places and travel: pins, maps, compasses, routes, globes, vehicles and landmarks.',
    development: 'Developer tooling: code, terminal, git branches, bugs, databases and webhooks.',
    security: 'Safety and access: locks, keys, shields, fingerprints and identity.',
    charts: 'Data and reports: bar, line, area and pie charts, trends, gauges and activity.',
    weather: 'Sky and climate: sun, moon, clouds, rain, snow, lightning, wind and temperature.',
    objects: 'Everyday things: books, gifts, light bulbs, tools, trophies, rockets and more.',
    ai: 'AI and automation: assistants, chatbots, sparkles and magic wands, models, prompts, agents and workflows.',
    food: 'Food and drink: fruit, meals, sweets, coffee, cups and kitchen things.',
    health: 'Health and care: hearts, pills, first aid, fitness and wellbeing.',
    education: 'Learning: books, graduation caps, school, notes, science and study.',
    nature: 'The natural world: plants, flowers, trees, animals, mountains and water.',
    home: 'Around the house: furniture, rooms, appliances, tools and household things.',
    travel: 'Trips and transport: planes, trains, cars, luggage, tickets and hotels.',
    sports: 'Sport and games: balls, trophies, medals, fitness and outdoor play.',
    'indian-festivals': 'Diwali, Durga Puja, Holi and more: diyas, rangoli, kalash, marigolds, sweets, sparklers, pichkaris and dhak drums.',
    christmas: 'Christmas: trees, Santa hats, gingerbread, candy canes, snowmen, wreaths, baubles, stockings and gifts.',
    'lunar-new-year': 'Lunar New Year: red lanterns and envelopes, dragon and lion heads, dumplings, mandarins, gold ingots and plum blossom.',
    valentines: "Valentine's Day: hearts, love letters, roses, chocolates, teddy bears, rings, cupid's bow and love locks.",
    halloween: 'Halloween: jack-o-lanterns, ghosts, bats, witch hats, skulls, cauldrons, black cats and candy buckets.',
    avatars: 'Avatars for profiles and placeholders: people of every age and look, plus friendly animals, monsters and robots.',
  }
  const catIntro = c => CAT_INTRO[c] || `${catTitle(c)} icons.`
  function depicts(desc) {
    const d = desc.replace(/\.$/, '')
    const w = d.split(' ')[0]
    const art = /^(A|An|The|Two|Three|Four|Five|Six)$/.test(w) ? '' : /^(Diagonal|Downward|Small|Upward|Dashboard|Teardrop|Forward-curving|Magnifying)$/.test(w) || (w === 'Circular' && !/s$/.test(d.split(' ')[1] || '')) ? 'a ' : w === 'Arrow' ? 'an ' : ''
    return art + (!/^[A-Z0-9-]{2,}$/.test(w) && w !== 'Wi-Fi' ? d.charAt(0).toLowerCase() + d.slice(1) : d)
  }

  /* ───────────── related icons ───────────── */
  function related(i, k = 12) {
    const toks = new Set(i.name.split('-'))
    const al = new Set(i.aliases), tg = new Set([...i.tags, ...i.aliases])
    const scored = ICONS.filter(j => j !== i).map(j => {
      let s = 0
      for (const a of j.aliases) if (al.has(a)) s += 3
      for (const t of j.tags) if (tg.has(t)) s += 2
      for (const t of j.name.split('-')) if (toks.has(t)) s += 2.5
      if (tg.has(j.name) || j.tags.includes(i.name) || j.aliases.includes(i.name)) s += 3
      if (j.category === i.category) s += 1.5
      return { j, s }
    }).filter(x => x.s > 0).sort((a, b) => b.s - a.s || (a.j.name < b.j.name ? -1 : 1))
    return scored.slice(0, k).map(x => x.j)
  }

  /* ───────────── "use it in…" quick tips ───────────── */
  const APPS = [
    { id: 'google-slides', name: 'Google Slides', color: '#F4B400', steps: ['Press <b>Copy image</b> above.', 'Click your slide and paste with <span class="nw"><kbd>Ctrl</kbd>+<kbd>V</kbd></span> <span class="nw">(<kbd>⌘</kbd>+<kbd>V</kbd> on a Mac).</span>', 'Or drag the big preview straight onto the slide.'] },
    { id: 'powerpoint', name: 'PowerPoint', color: '#D24726', steps: ['Press <b>Download SVG</b>.', 'Drag the file onto your slide (or Insert → Pictures).', 'Recolour it any time: Graphics Format → Graphics Fill.'] },
    { id: 'canva', name: 'Canva', color: '#00C4CC', steps: ['Press <b>Download SVG</b>.', 'In Canva open Uploads → Upload files.', 'Click the icon in your design to change its colour.'] },
    { id: 'figma', name: 'Figma', color: '#A259FF', steps: ['Press <b>Copy SVG code</b>.', 'Paste into your Figma canvas.', 'It arrives as an editable vector, ready to resize and recolour.'] },
    { id: 'notion', name: 'Notion', color: '#787774', steps: ['Press <b>Copy image</b> and paste into any page.', 'For a page icon: Add icon → Upload, and pick the 256 px PNG.'] },
  ]

  /* ───────────── developer snippets ───────────── */
  function usage(i) {
    const n = i.name, C = comp(n), T = i.title
    const clashNote = C !== pascal(n) ? `  // ${C}: avoids shadowing the global ${pascal(n)}` : '          // line (default style)'
    const imp = pkg => `import { ${C} } from '${SCOPE}/${pkg}'${clashNote}\nimport { ${C} as ${pascal(n)}Solid } from '${SCOPE}/${pkg}/solid'`
    return [
      { id: 'react', lang: 'jsx', name: 'React', install: `npm i ${SCOPE}/react`, lead: `Named import, tree-shaken. The package root is the line style; ${list(STYLES.slice(1).map(x => `<code>/${x.name}</code>`))} export the same names.`,
        code: `${imp('react')}\n\nexport function Example() {\n  return (\n    <>\n      <${C} size={24} />\n      <${pascal(n)}Solid size={24} color="${HEX.solid}" title="${T}" />\n    </>\n  )\n}`,
        note: `Props: <code>size</code>, <code>color</code>, <code>strokeWidth</code>, <code>absoluteStrokeWidth</code>, <code>title</code>, <code>className</code>. Deep import: <code>${SCOPE}/react/icons/${n}</code>.` },
      { id: 'html', lang: 'html', name: 'HTML class', install: '', lead: 'One small loader script, then an <code>&lt;i&gt;</code> tag. The page downloads only the icons it shows, in any mix of styles. The icon takes the current text colour and font size.',
        code: `<script src="${CLASSES_LOADER}" defer></script>\n\n<i class="with with-${n}"></i>              <!-- line -->\n<i class="with with-${n} with-solid"></i>   <!-- also ${STYLES.slice(2).map(x => `with-${x.name}`).join(', ')} -->`,
        note: `The loader is about 6 KB gzipped and links just the CSS of the icons on the page (a line icon is about 270 bytes gzipped). No JavaScript? Link <code>with-base.css</code> and <code>line/${n}.css</code> from <code>@withicons/classes</code> yourself, or a whole style per file: <code>with-line.css</code> (all ${ICONS.length} line icons, about 26 KB gzipped). <code>with-all.css</code> (every style, about 6.3 MB gzipped) is for prototypes only. Add <code>role="img"</code> and <code>aria-label</code> when the icon carries meaning on its own.` },
      { id: 'web', lang: 'html', name: 'Web component', install: `npm i ${SCOPE}/web`, lead: 'A dependency-free custom element for any framework or plain HTML. Use <code>variant</code> for the style and <code>label</code> for an accessible name.',
        code: `<script type="module" src="${WEB_JS}"></script>\n\n<with-icon name="${n}"></with-icon>\n<with-icon name="${n}" variant="solid" size="32" label="${T}"></with-icon>`,
        note: `The page downloads only what it shows: about 7 KB gzipped for the element, then one small file per icon and style. Unique aliases resolve too: <code>&lt;with-icon name="${uniqueAlias(i) || n}"&gt;</code> renders <code>${n}</code>.` },
      { id: 'vue', lang: 'vue', name: 'Vue', install: `npm i ${SCOPE}/vue`, lead: 'Vue 3 components with the same names, props and style subpaths.',
        code: `<script setup>\n${imp('vue')}\n</script>\n\n<template>\n  <${C} :size="24" />\n  <${pascal(n)}Solid :size="24" title="${T}" />\n</template>` },
      { id: 'svelte', lang: 'svelte', name: 'Svelte', install: `npm i ${SCOPE}/svelte`, lead: 'Svelte components for Svelte 4 and 5.',
        code: `<script>\n  ${imp('svelte').replace(/\n/g, '\n  ')}\n</script>\n\n<${C} size={24} />\n<${pascal(n)}Solid size={24} title="${T}" />` },
      { id: 'angular', lang: 'ts', name: 'Angular', install: `npm i ${SCOPE}/angular`, lead: 'One standalone <code>&lt;with-icon&gt;</code> component; pass the tree-shaken icon data.',
        code: `import { Component } from '@angular/core'\nimport { WithIconComponent, ${C} } from '${SCOPE}/angular'\n\n@Component({\n  selector: 'app-example',\n  imports: [WithIconComponent],\n  template: \`<with-icon [icon]="${C}" [size]="24" title="${T}" />\`,\n})\nexport class ExampleComponent { ${C} = ${C} }` },
      { id: 'solid', lang: 'tsx', name: 'Solid', install: `npm i ${SCOPE}/solid`, lead: 'SolidJS components (SSR and hydration ready).',
        code: `${imp('solid')}\n\nexport const Example = () => <${C} size={24} />` },
      { id: 'svg', lang: 'svg', name: 'SVG / CDN', install: '', lead: 'Every style as a standalone 24×24 file. An <code>&lt;img&gt;</code> can’t inherit <code>currentColor</code>, so paste the markup inline when you need to recolour.',
        code: `<img src="${cdnSvg('line', n)}" width="24" height="24" alt="${T}">\n\n${svgFile(n, 'line')}`, highlight: false },
      motionUsage(i),
      { id: 'ai', lang: 'shell', name: 'AI & CLI', install: '', lead: 'Let your coding agent find and insert icons: the MCP server and CLI share the same search as this site.',
        code: `npx -y ${SCOPE}/mcp                 # MCP server for Claude, Cursor, Copilot…\nnpx withicons search "${(akaOf(i)[0] || n)}"   # finds: ${n}\ncurl "${BASE}/api/search?q=${encodeURIComponent(akaOf(i)[0] || n)}"`, highlight: false },
    ]
  }
  function motionUsage(i) {
    const n = i.name, T = i.title, mo = MOTION[n], sw = mo && (mo.swap || []).find(x => BY[String(x.to).split('@')[0]])
    const swapCode = sw ? (() => { const [to, s2] = String(sw.to).split('@'); return `\n\n<!-- click to turn ${n} into ${to}${s2 ? ` (${s2})` : ''}: the button's aria-pressed decides the icon.\n     Timing: --wm-swap-dur, --wm-swap-ease, --wm-swap-delay. On its own: wm-swap-auto (+ --wm-swap-hold) -->\n<button class="wm-trigger" type="button" aria-pressed="false" aria-label="${T}"\n        onclick="this.setAttribute('aria-pressed', this.getAttribute('aria-pressed') !== 'true')">\n  <span class="wm-swap wm-fx-${sw.effect || 'fade'}">\n    <i class="with with-${n} wm-a"></i>\n    <i class="with with-${to}${s2 && s2 !== 'line' ? ` with-${s2}` : ''} wm-b"></i>\n  </span>\n</button>` })() : ''
    return { id: 'motion', lang: 'html', name: 'Motion', install: `npm i ${SCOPE}/motion`,
      lead: `Optional animations, imported separately. They move the element around the icon, so they work with every style and every package.${mo ? ` This icon’s own animation ${esc(mo.intent)}.` : ''}`,
      code: `<link rel="stylesheet" href="${CDN}/${SCOPE}/motion@latest/dist/motion.css">\n<link rel="stylesheet" href="${motionIconCss(n)}">  <!-- this icon's own moves -->\n\n<!-- always moving${mo ? `: ${mo.loop.preset}` : ''} -->\n<span class="wm wm-loop" data-wm="${n}"><i class="with with-${n}"></i></span>\n\n<!-- moves when the button is hovered or focused${mo ? `: ${mo.hover.preset}` : ''} -->\n<button class="wm-trigger"><span class="wm wm-hover" data-wm="${n}"><i class="with with-${n}"></i></span> ${T}</button>${swapCode}`,
      note: `<code>motion.css</code> holds the presets (about 10 KB gzipped). Each icon’s own moves are a file of their own (about 0.3 KB gzipped); <code>icons.css</code> bundles all ${ICONS.length} (about 18 KB gzipped) for bundled apps. Pick another move with <code>wm-p-&lt;preset&gt;</code> (${MOTION_PRESETS.length} presets) and tune it with <code>--wm-dur</code> and <code>--wm-k</code>. JavaScript: <code>import { motion, swap } from '${SCOPE}/motion'</code>. Everything stops for visitors who ask for reduced motion.` }
  }
  function uniqueAlias(i) { return i.aliases.find(a => aliasIndex[a] && aliasIndex[a].length === 1 && !a.includes(' ')) }
  /* the hero's "Use it in code" bar: one line per stack (ids = localStorage 'with-stack', shared with the library viewer).
     Tokens follow the picked style: {sub} '' | '/solid', {cls} '' | ' with-solid', {var} '' | ' variant="solid"', {style},
     {core} 'core@latest/dist' | 'core-plus@latest/dist' | 'soft3d@latest/dist' (the package with the style's SVG files). */
  const QU_ORDER = ['html', 'react', 'vue', 'svelte', 'angular', 'solid', 'web', 'svg']
  function quickT(i) {
    const n = i.name, C = comp(n), T = i.title, P = pkg => `${SCOPE}/${pkg}{sub}`
    const fw = (id, name, tag) => ({ id, name, k: 'Install', setup: `npm i ${SCOPE}/${id}`, use: `import { ${C} } from '${P(id)}'\n${tag}` })
    return [
      { id: 'html', name: 'HTML', k: 'Once per page', setup: `<script src="${CLASSES_LOADER}" defer></script>`, use: `<i class="with with-${n}{cls}"></i>` },
      fw('react', 'React', `<${C} size={24} />`),
      fw('vue', 'Vue', `<${C} :size="24" />`),
      fw('svelte', 'Svelte', `<${C} size={24} />`),
      fw('angular', 'Angular', `<with-icon [icon]="${C}" [size]="24" />`),
      fw('solid', 'Solid', `<${C} size={24} />`),
      { id: 'web', name: 'Web component', k: 'Once per page', setup: `<script type="module" src="${WEB_JS}"></script>`, use: `<with-icon name="${n}"{var}></with-icon>` },
      { id: 'svg', name: 'SVG file', k: 'No install', setup: '', use: `<img src="${CDN}/${SCOPE}/{core}/svg/{style}/${n}.svg" width="24" height="24" alt="${T}">` },
    ]
  }
  /* "Make it bigger or smaller": copyable 48 px one-liners per stack. An <i> tag is 1em square (width and height read
     --with-size, default 1em), so it follows font-size; setting only height leaves the width at 1em. */
  function sizeT(id, n, C, cls = '{cls}') {
    const tag = extra => `<i class="with with-${n}${cls}${extra}></i>`
    if (id === 'html') return { sub: 'font size, a size class or an exact size', say: 'The icon is 1em square, so it follows the text size. Three ways to make it 48 px:',
      rows: [['Font size', 'also grows with the text around it', tag('" style="font-size: 48px"')],
        ['A size class', 'with-xs, with-sm, with-lg, with-2x to with-5x: times the text size', tag(' with-3x"')],
        ['An exact size', 'whatever the text size', tag('" style="--with-size: 48px"')]],
      note: 'Setting only <code>height</code> does not work: the width stays 1em.' }
    if (id === 'web') return { sub: 'the size attribute', say: 'Use <code>size</code>: pixels, or any CSS length.', rows: [['', '', `<with-icon name="${n}"${cls === '{cls}' ? '{var}' : ''} size="48"></with-icon>`]] }
    if (id === 'svg') return { sub: 'width and height', say: 'Change <code>width</code> and <code>height</code>. SVG stays sharp at any size.', rows: [['', '', `<img src="${CDN}/${SCOPE}/${cls === '{cls}' ? '{core}' : 'core@latest/dist'}/svg/${cls === '{cls}' ? '{style}' : 'line'}/${n}.svg" width="48" height="48" alt="">`]] }
    if (id === 'vue') return { sub: 'the size prop', say: 'Use the <code>size</code> prop: a number in pixels, or any CSS length.', rows: [['', '', `<${C} :size="48" />`]] }
    if (id === 'angular') return { sub: 'the size input', say: 'Use the <code>size</code> input: a number in pixels, or any CSS length.', rows: [['', '', `<with-icon [icon]="${C}" [size]="48" />`]] }
    return { sub: 'the size prop', say: 'Use the <code>size</code> prop: a number in pixels, or any CSS length.', rows: [['', '', `<${C} size={48} />`]] }
  }
  // the collapsed disclosure; fill = the hero bar (codes follow the picked style), otherwise static line-style code
  function sizeHelp(pre, id, n, C, s, { fill = false, dark = false } = {}) {
    const z = sizeT(id, n, C, fill ? '{cls}' : '')
    return `<details class="ip-size${dark ? ' is-dark' : ''}"><summary><span>Make it bigger or smaller</span><small>${esc(z.sub)}</small></summary><div class="ip-size-b">
          <p class="ip-size-say">${z.say}</p>
${z.rows.map(([t, sub, c], k) => `          ${t ? `<p class="ip-size-k"><b>${esc(t)}</b> <small>${esc(sub)}</small></p>` : ''}<div class="ip-size-row"><code id="${pre}-${id}-${k}"${fill ? ` data-fill="${esc(c)}"` : ''}>${esc(fill ? quickFill(c, s) : c)}</code><button type="button" class="ip-qu-mini" data-ip-copy="#${pre}-${id}-${k}" aria-label="Copy the 48 px version">${I.copy}</button></div>`).join('\n')}
          ${z.note ? `<p class="ip-size-say ip-size-note">${z.note}</p>` : ''}
        </div></details>`
  }
  const quickFill = (t, s) => t.replace(/\{sub\}/g, s === 'line' ? '' : `/${s}`).replace(/\{cls\}/g, s === 'line' ? '' : ` with-${s}`).replace(/\{var\}/g, s === 'line' ? '' : ` variant="${s}"`).replace(/\{style\}/g, s).replace(/\{core\}/g, `${cdnPkg(s)}@latest/${cdnDir(s)}`)
  // short words never break at their hyphens (with-calendar), long ones (URLs) still wrap
  const quNw = h => h.replace(/>([^<]+)</g, (m, t) => '>' + t.split(' ').map(w => w && w.length < 32 && !w.includes('\n') ? `<span class="nw">${w}</span>` : w).join(' ') + '<')
  function quickBar(i, s) {
    const Q = quickT(i)
    return `
    <div class="ip-qu" data-qu data-stack="html" role="group" aria-labelledby="qu-k">
      <div class="ip-qu-head">
        <p class="ip-qu-k" id="qu-k">${I.code}<span>Use it in code</span></p>
        <label class="ip-qu-pick"><span class="visually-hidden">Your stack</span><select data-qu-pick>${Q.map(q => `<option value="${q.id}">${esc(q.name)}</option>`).join('')}</select>${I.chev}</label>
      </div>
${Q.map(q => `      <div class="ip-qu-line" data-qu-line="${q.id}">
        <div class="ip-qu-use"><pre class="ip-qu-code"><code id="qu-${q.id}" data-qu-use>${quNw(hl(quickFill(q.use, s)))}</code></pre><button type="button" class="ip-qu-copy" data-ip-copy="#qu-${q.id}" aria-label="Copy the ${esc(q.name)} code">${I.copy}<span>Copy</span></button></div>
        <p class="ip-qu-setup"><span class="ip-qu-sk">${esc(q.k)}</span>${q.setup ? `<code id="qus-${q.id}" data-qu-setup title="${esc(q.setup)}">${esc(q.setup)}</code><button type="button" class="ip-qu-mini" data-ip-copy="#qus-${q.id}" aria-label="Copy the ${esc(q.name)} setup line">${I.copy}</button>` : '<span class="ip-qu-none">paste it inline to recolour it</span>'}</p>
        ${sizeHelp('qz', q.id, i.name, comp(i.name), s, { fill: true })}
      </div>`).join('\n')}
      <a class="ip-qu-all" href="#developers" data-qu-all><span>Every stack, props and setup</span>${I.arr}</a>
    </div>
    <script>try{var q=document.currentScript.previousElementSibling,v=String(localStorage.getItem('with-stack')||'').replace(/"/g,'');if(/^(html|react|vue|svelte|angular|solid|web|svg)$/.test(v)){q.setAttribute('data-stack',v);q.querySelector('select').value=v}}catch(e){}</script>`
  }

  /* ───────────── FAQ ───────────── */
  function faq(i) {
    const n = i.name, T = i.title, C = comp(n), aka = akaOf(i)
    return [
      { q: `Is the ${T} icon free to use?`, a: `Yes. The ${T} icon is free for personal and commercial work: presentations, documents, websites, apps, print and merchandise. It is released under the MIT license and you don’t need to credit anyone in your design.` },
      { q: `How do I put the ${T} icon in Google Slides or PowerPoint?`, a: `On this page press Copy image, then paste it onto your slide. For PowerPoint, Keynote and Canva, Download SVG gives you a file that stays sharp at any size and can be recoloured inside the app.` },
      { q: `Can I change the colour or size of the ${T} icon?`, a: `Yes. Pick a colour above before you download, choose a PNG size (64, 256 or 1024 pixels), or download the SVG, which scales to any size without getting blurry.` },
      { q: `What is the ${T} icon also called?`, a: aka.length ? `People also search for it as ${list(aka.slice(0, 10).map(a => `“${a}”`), 'or')}. Its name in code is \`${n}\`.` : `Its name in code is \`${n}\`.` },
      { q: `Can I animate the ${T} icon?`, a: MOTION[n] ? `Yes. Its built-in animation ${MOTION[n].intent}. Open Customize on this page, choose Always, On hover or Once, try any of the ${MOTION_PRESETS.length} moves, then download an animated SVG or copy the code. Animations come from the optional \`${SCOPE}/motion\` package and switch off for people who ask for reduced motion.` : `Yes. Open Customize on this page, choose Always, On hover or Once and pick one of ${MOTION_PRESETS.length} moves, then download an animated SVG or copy the code. Animations come from the optional \`${SCOPE}/motion\` package.` },
      { q: `How do I use the ${T} icon in React?`, a: `Run \`npm i ${SCOPE}/react\`, then \`import { ${C} } from '${SCOPE}/react'\` and render \`<${C} size={24} />\`. Import from \`${SCOPE}/react/solid\` (or ${list(STYLES.slice(2).map(x => `\`/${x.name}\``), 'or')}) for another style.` },
    ]
  }

  /* ───────────── icon page ───────────── */
  function iconTitle(i) {
    const T = i.title
    const opts = [`${T} icon: free SVG & PNG in ${NS} styles | ${BRAND}`, `${T} icon: free SVG & PNG | ${BRAND}`, `${T} icon: free SVG | ${BRAND}`, `${T} icon | ${BRAND}`]
    return opts.find(o => o.length <= 64) || opts[opts.length - 1]
  }
  function iconDesc(i) {
    const head = `Free ${i.title.toLowerCase()} icon in ${NS} styles${MOTION[i.name] ? ', animated' : ''}. Download SVG or PNG, or copy it into Slides, Docs, Canva or Figma.`
    let al = [], aka = akaOf(i)
    for (const a of aka) { const t = `${head} Also: ${[...al, a].join(', ')}.`; if (t.length > 158) break; al.push(a) }
    return al.length ? `${head} Also: ${al.join(', ')}.` : head + ' MIT licensed.'
  }

  const tagFor = (n, s) => `<i class="with with-${n}${s === 'line' ? '' : ` with-${s}`}"></i>`
  // one setup line for every style: with-loader.js links just the CSS of the icons on the page (with-base.css + <style>/<name>.css, all in @withicons/classes)
  const cssFor = () => `<script src="${CLASSES_LOADER}" defer></script>`
  /* live (editable) icons that grow out of a static icon: static name -> [live names], best match first.
     Curated by meaning (an alias match alone links "stop" to stopwatch); names missing on either side drop out. */
  const LIVE_FROM = {
    'alarm-clock-time': ['alarm-clock', 'clock', 'bell'], 'app-badge': ['app-window', 'bell'], 'avatar-initials': ['user-circle', 'user', 'users'],
    'badge-text': ['badge-check', 'tag'], 'bar-values': ['chart-bar', 'chart-line'], 'battery-charging-level': ['battery-charging', 'battery', 'plug'],
    'battery-level': ['battery', 'battery-low', 'battery-charging'], 'battery-percent': ['battery', 'battery-low', 'percent'], 'battery-vertical': ['battery', 'battery-low'],
    'bell-count': ['bell', 'bell-ring', 'bell-off'], 'calendar-date': ['calendar', 'calendar-days', 'calendar-check'], 'calendar-event': ['calendar-check', 'calendar-plus', 'calendar'],
    'calendar-month': ['calendar-days', 'calendar'], 'calendar-range': ['calendar-days', 'calendar'], 'calendar-tear': ['calendar'], 'calendar-weekday': ['calendar', 'calendar-days'],
    'cart-count': ['shopping-cart', 'shopping-cart-plus', 'shopping-basket', 'shopping-bag'], 'cellular-tech': ['signal', 'network'],
    'chat-count': ['message-circle', 'message-square', 'messages', 'message-circle-more'], 'clock-time': ['clock', 'alarm-clock', 'watch'],
    'digital-clock': ['clock', 'alarm-clock', 'timer'], 'file-type': ['file', 'file-text', 'file-code', 'file-pdf', 'file-image', 'files'],
    'folder-label': ['folder', 'folder-open', 'tag'], 'gauge-value': ['gauge'], humidity: ['droplet', 'cloud-rain', 'thermometer'], 'inbox-count': ['inbox', 'mail'],
    keycap: ['keyboard'], 'mail-count': ['mail', 'mail-open', 'inbox'], 'map-pin-number': ['map-pin', 'pin'], 'percent-badge': ['percent', 'badge-percent', 'tag'],
    'price-tag': ['tag', 'badge-percent'], 'progress-ring': ['loader', 'gauge'], 'rating-stars': ['star', 'star-half'], 'ribbon-label': ['award', 'medal'],
    'sale-sticker': ['badge-percent', 'percent', 'tag'], 'signal-bars': ['signal', 'wifi'], 'speech-bubble-text': ['message-square-text', 'message-circle', 'quote'],
    'step-number': ['list-ordered', 'list-checks'], stopwatch: ['timer', 'clock'], 'tag-label': ['tag', 'gift'], 'thermometer-level': ['thermometer', 'sun', 'snowflake'],
    'ticket-number': ['ticket'], 'timer-ring': ['timer', 'hourglass', 'alarm-clock'], 'uv-index': ['sun', 'sunrise'], 'volume-level': ['volume', 'volume-1', 'volume-off', 'speaker'],
    'watch-time': ['watch', 'clock'], weather: ['cloud-sun', 'sun', 'cloud', 'cloud-rain', 'cloud-snow', 'cloud-lightning'], 'wifi-strength': ['wifi', 'wifi-off', 'signal'], 'wind-speed': ['wind'],
  }
  const LIVE_PAGES = new Map((readJSON(path.join(SITE, 'data', 'live-pages.json'))?.sections || []).flatMap(s => s.pages || [])
    .map(p => [(String(p.url).match(/^live\/([a-z0-9-]+)\.html$/) || [])[1], p]).filter(([k]) => k && exists(`live/${k}.html`)))
  // each live icon's default drawing in line (site-dynamic.mjs writes it); without it the static icon stands in
  const LIVE_LINE = (() => {
    try {
      const src = fs.readFileSync(path.join(SITE, 'data', 'live-line.js'), 'utf8'), box = { window: {} }
      new Function('window', src)(box.window)
      return (box.window.WITH_LIVE_SVG || {}).line || {}
    } catch { return {} }
  })()
  const liveFor = n => Object.entries(LIVE_FROM).map(([lv, from]) => [lv, from.indexOf(n)]).filter(([lv, k]) => k >= 0 && LIVE_PAGES.has(lv))
    .sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)).map(([lv]) => lv).slice(0, 6)
  const liveTitle = lv => String(LIVE_PAGES.get(lv).title).replace(/\s+live icon$/i, '')
  const liveArt = (lv, n) => {
    const inner = Array.isArray(LIVE_LINE[lv]) ? LIVE_LINE[lv][0] : typeof LIVE_LINE[lv] === 'string' ? LIVE_LINE[lv] : null
    return inner ? `<svg${attrs({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', ...STYLE.line.root, 'aria-hidden': 'true', focusable: 'false' })}>${inner}</svg>` : svgEl(n, 'line')
  }
  function liveBlock(n, T) {
    const lv = liveFor(n); if (!lv.length) return ''
    return `
  <div class="ip-live" role="group" aria-labelledby="live-h">
    <div class="ip-live-copy"><p class="ip-live-k"><span class="ip-live-dot" aria-hidden="true"></span>Live ${lv.length > 1 ? 'versions' : 'version'}</p><h3 id="live-h">Set what the ${esc(T.toLowerCase())} shows</h3><p>${lv.length > 1 ? 'These live icons put' : 'This live icon puts'} your own date, time, number or text inside, in every style.</p><a href="../live.html">All ${LIVE_PAGES.size} live icons ${I.arr}</a></div>
    <ul class="ip-live-list" style="--n:${lv.length > 5 ? 3 : lv.length};--m:${lv.length % 3 ? 2 : 3}">${lv.map(x => `<li><a href="../live/${x}.html">${liveArt(x, n)}<span>${esc(liveTitle(x))}</span></a></li>`).join('')}</ul>
  </div>`
  }

  // "What are you making?" (site/STYLE-PICKER.md): chips that lift the best styles for a job into a row, best first.
  // js/icon-page.js wires them (they stay hidden without JS; every style is still listed below them).
  function usesBlock(id, listCls) {
    if (!USES.length) return ''
    return `<div class="st-uses" data-uses hidden>
    <p class="st-uses-k" id="${id}-k">What are you making?</p>
    <div class="st-uses-row" role="group" aria-labelledby="${id}-k">${USES.map(u => `<button type="button" aria-pressed="false" data-use="${u.id}" data-use-styles="${u.styles.join(' ')}">${esc(u.title)}</button>`).join('')}</div>
    <div class="st-best-wrap" data-best-wrap hidden><p class="st-best-h" data-best-h></p><ul class="${listCls} st-best" data-best></ul></div>
  </div>`
  }

  function iconPage(i, idx) {
    const n = i.name, T = i.title, url = pageUrl(n), cat = i.category
    const st = i.styles, first = st[0]
    const rel = related(i), faqs = faq(i), U = usage(i), aka = akaOf(i)
    // the developer tabs, most common first (their ids match the hero bar's 'with-stack' values)
    const UT = [...QU_ORDER, 'motion', 'ai'].map(id => U.find(u => u.id === id)).filter(Boolean).concat(U.filter(u => ![...QU_ORDER, 'motion', 'ai'].includes(u.id)))
    const mo = MOTION[n] || null
    const live = liveFor(n)
    const prev = ICONS[(idx - 1 + ICONS.length) % ICONS.length], next = ICONS[(idx + 1) % ICONS.length]
    const crumbItems = [
      { name: 'Home', href: '../index.html', url: `${BASE}/` },
      { name: 'Icons', href: '../icons.html', url: `${BASE}/icons.html` },
      { name: catTitle(cat), href: `../categories/${cat}.html`, url: catUrl(cat) },
      { name: T, url },
    ]
    // what the editor needs without loading any data file (each style's markup is read from the <symbol>s above),
    // and line thumbnails for its swap targets and placement neighbours
    const swapTo = mo ? uniq((mo.swap || []).map(x => String(x.to).split('@')[0])).filter(x => x !== n && BY[x]) : []
    const thumbs = Object.fromEntries(uniq([...swapTo, ...rel.slice(0, 3).map(j => j.name)]).filter(x => INNER(x).line).map(x => [x, INNER(x).line]))
    const data = { name: n, title: T, component: comp(n), cdn: `${CDN}/${SCOPE}/classes@latest/dist/`, homes: HOMES(st), motion: mo,
      styles: Object.fromEntries(st.map(s => [s, { root: STYLE[s].root, hex: STYLE[s].hex, on: STYLE[s].on, title: STYLE[s].title, say: STYLE[s].say, good: goodShort(s), sw: STYLE[s].strokeWidth }])),
      related: rel.slice(0, 3).map(j => ({ name: j.name, title: j.title })), thumbs, qu: Object.fromEntries(quickT(i).map(q => [q.id, q.use])) }
    const lede = `${esc(cap(depicts(i.description)))}. Free to use in slides, documents, websites and apps. No sign-up, no credit needed.`
    const groups = GROUPS.map(g => ({ ...g, styles: g.styles.filter(x => st.includes(x)) })).filter(g => g.styles.length)
    const extra = st.filter(x => !GROUPS.some(g => g.styles.includes(x)))
    if (extra.length) groups.push({ id: 'more', title: 'More', styles: extra })
    // heavy styles (HEAVY) are not inlined: their <symbol>s start empty and js/icon-page.js fills them from data/by-icon/<name>.js.
    // The rest are inlined once; any gradient <defs> are hoisted out of the <symbol> (marked data-for) so every <use> reaches them.
    // (the hero's short style row is the exception: its tiles show at first paint, so their symbols are inlined too)
    const rowSt = rowStyles(first, 8, st)
    const lazySt = st.filter(s => HEAVY.has(s) && s !== first && !rowSt.includes(s))
    const sprite = st.map(s => {
      if (lazySt.includes(s)) return `<defs><symbol id="s-${s}" viewBox="0 0 24 24" data-lazy></symbol></defs>`
      const p = splitDefs(INNER(n)[s])
      return (p.defs ? `<defs data-for="s-${s}">${p.defs}</defs>` : '') + `<defs><symbol id="s-${s}" viewBox="0 0 24 24">${p.body}</symbol></defs>`
    }).join('')
    // the short style row (site/STYLE-PICKER.md): the current style + FEATURED, at most 8 (5 on phones); "All N styles"
    // opens the full picker (js/style-picker.js) and, without JS, jumps to the grouped "All styles" section below
    const pickBtn = s => `<button type="button" role="radio" class="ip-pick-b s-${s}${lazySt.includes(s) ? ' is-lazy' : ''}" data-pick="${s}" aria-checked="${s === first}"${s === first ? '' : ' tabindex="-1"'} style="${scv(s)}" title="${esc(STYLE[s].title)}: good for ${esc(goodShort(s).toLowerCase())}"><span class="ip-pick-i">${useEl(s, { size: 24 })}</span><span class="ip-pick-n">${esc(STYLE[s].title)}</span>${NEW_STYLES.has(s) ? '<i class="ip-new" aria-hidden="true"></i>' : ''}</button>`
    // the section map ("On this page"): a quiet floating pill with JS, a plain disclosure after the hero without it
    const toc = [
      ['customize', 'Make it yours', 'Colour, palettes, size, motion'],
      ['download', 'Download', 'Every format, by what it’s for'],
      ['in-use', 'See it in use', 'Ten everyday places'],
      ['ask-ai', 'Ask AI', 'Code it, match it, check it'],
      ['apps', 'Use in apps', APPS.map(a => a.name).slice(0, 3).join(', ') + ' and more'],
      ['styles', `All ${st.length} styles`, 'Same icon, every look'],
      ['related', 'Goes well with', live.length ? 'Related and live icons' : 'Related icons'],
      ['names', 'Other names', 'What people call it'],
      ['developers', 'For developers', UT.map(u => u.name).slice(0, 4).join(', ') + '…'],
      ['faq', 'Questions', 'Free? Colours? Animation?'],
    ]
    const tagSetup = `<details class="ip-setup"><summary>First time? Show setup</summary><p class="ip-tag-hint"><b>First time?</b> Add this line once inside your page’s <code>&lt;head&gt;</code></p><p class="ip-setup-line"><code>${esc(cssFor(first))}</code></p></details>`
    // "what is it for": the four ways into the Download sheet (the same groups as js/editor.js DL_GROUPS)
    const GOALS = [
      ['slides', 'Slides & documents', 'PNG, PowerPoint, Word, PDF', I.slides],
      ['design', 'Design tools', 'SVG for Figma, Canva, Illustrator', I.pen],
      ['web', 'Websites & apps', 'SVG, WebP, favicon, iOS, Android, code', I.web],
      ['animated', 'Animated', 'GIF, video, Lottie, animated SVG', I.film],
    ]
    const main = `
<div class="ip" data-ip="${n}" data-style="${first}" style="${scv(first)}"${exists(`data/palettes/${n}.js`) ? ' data-palettes' : ''}${lazySt.length ? ` data-lazy-styles="${lazySt.join(' ')}"` : ''}>
<svg class="ip-sprite" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">${sprite}</svg>
<section class="ip-hero" aria-labelledby="ip-h1"><div class="wrap">
${crumbs(crumbItems)}
<div class="ip-hero-grid">
  <div class="ip-intro">
    <p class="ip-eyebrow"><a class="ip-eb-chip" href="../categories/${cat}.html"><span class="ip-dot" aria-hidden="true"></span>${esc(catTitle(cat))}</a><span class="ip-eb-meta"><span class="ip-eb-opt">Free icon <i aria-hidden="true">·</i></span> <b>${st.length}</b> styles${mo ? ' <i aria-hidden="true">·</i> animated' : ''}</span></p>
    <h1 class="ip-h1" id="ip-h1">${esc(T)} <span class="ip-hand">icon</span></h1>
    <p class="ip-lede">${lede}</p>
    ${aka.length ? `<p class="ip-aka-line"><b>Also known as</b> ${aka.slice(0, 8).map(a => esc(a)).join('&nbsp;· ')}</p>` : ''}
    <div class="ip-pickwrap">
      <p class="ip-pick-head" id="ip-pick-l"><span class="ip-pick-k">Style</span> <b data-pick-name>${esc(STYLE[first].title)}</b><span class="ip-pick-say" data-pick-say aria-live="polite">${esc(STYLE[first].say)}</span></p>
      <div class="ip-pick is-row" data-pick-row><div class="ip-pick-tiles" role="radiogroup" aria-labelledby="ip-pick-l" data-pick-tiles>${rowSt.map(pickBtn).join('')}</div><a class="ip-pick-all" href="#styles" data-pick-all aria-label="All ${st.length} styles"><span class="ip-pick-i" aria-hidden="true">${I.grid}</span><span class="ip-pick-n">All ${st.length}<span class="ip-pick-x"> styles</span></span></a></div>
    </div>
    <div class="ip-cta" data-actions>
      <div class="ip-split">
        <button type="button" class="ip-go" data-act="svg">${I.down}<span class="ip-go-t"><b>Download SVG</b><small><span data-go-sum>see-through · sharp at any size</span> · <span data-color-label>black</span></small></span></button>
        <button type="button" class="ip-go-more" data-open="download" aria-haspopup="dialog" title="PNG, PowerPoint, GIF, video and more"><span class="visually-hidden">More formats: PNG, PowerPoint, GIF, video and more</span>${I.chev}</button>
      </div>
      <button type="button" class="ip-ghost" data-act="copy-img" title="Paste into Slides, Docs or Notion">${I.copy}<span>Copy image</span></button>
      <div class="ip-sgo" role="group" aria-label="The studio">
        <button type="button" class="ip-sgo-b" data-open="look" aria-haspopup="dialog"><span class="ip-sgo-i" aria-hidden="true">${I.spark}</span><span class="ip-sgo-t"><b>Open the studio</b><small>Colour, palettes, size, motion and turn into</small></span>${I.arr}</button>
        <div class="ip-sgo-starts"><span class="ip-sgo-or" aria-hidden="true">or start with</span>${[['look', 'Colour', I.drop], ['motion', 'Motion', I.play], ['swap', 'Turn into', I.swap]].map(([v, l, ic]) => `<button type="button" data-open="${v}" aria-haspopup="dialog" aria-label="Open the studio on ${l}">${ic}<span>${l}</span></button>`).join('')}</div>
      </div>
    </div>
    <p class="ip-minor"><button type="button" data-act="copy-svg">${I.code}Copy SVG code</button><a href="../icons.html?icon=${n}">${I.grid}Open in the library</a><a href="#ask-ai" data-ask-jump>${I.chat}Ask AI</a></p>
    <noscript><p class="ip-note">Downloads need JavaScript. You can still <a href="${cdnSvg('line', n)}">open the SVG file</a>.</p></noscript>
  </div>
  <div class="ip-side">
    <div class="ip-stage wm-trigger" data-stage>
      <div class="ip-stage-art" draggable="true" data-drag title="Drag me into your slides or doc"><span class="ip-mo" data-mo>${useEl(first, { label: `${T} icon`, dataRoot: true })}</span></div>
      <p class="ip-stage-hint" aria-hidden="true">drag me into your slide ↘</p>
      ${mo ? `<button type="button" class="ip-intent" data-intent aria-pressed="false"><span class="ip-intent-ic" aria-hidden="true"></span><span class="ip-intent-t"><b data-intent-b>Play animation</b><small>${esc(cap(mo.intent))}</small></span></button>` : ''}
      <div class="ip-sizes" aria-label="${esc(T)} icon at 16, 24, 32 and 48 pixels">${[16, 24, 32, 48].map(px => `<figure>${useEl(first, { size: px, dataRoot: true })}<figcaption>${px}</figcaption></figure>`).join('')}</div>
    </div>
${quickBar(i, first)}
    ${live.length ? `<a class="ip-live-chip" href="../live/${live[0]}.html"><span class="ip-live-chip-art" aria-hidden="true">${liveArt(live[0], n)}</span><span class="ip-live-chip-t"><b><span class="ip-live-dot" aria-hidden="true"></span>Live version</b><small>${esc(liveTitle(live[0]))}: set what it shows</small></span>${I.arr}</a>` : ''}
  </div>
</div>
</div></section>

<details class="ip-map" data-map data-pm-dock="(max-width: 760px)">
  <summary class="ip-map-btn"><span class="ip-map-ic" aria-hidden="true"><svg viewBox="0 0 36 36" width="36" height="36"><circle class="ip-map-track" cx="18" cy="18" r="16"/><circle class="ip-map-prog" cx="18" cy="18" r="16" pathLength="100" data-map-prog/></svg><i></i><i></i><i></i></span><span class="ip-map-l">On this page</span><span class="ip-map-now" data-map-now aria-hidden="true"></span></summary>
  <nav class="ip-map-card" aria-label="On this page"><p class="ip-map-k">Jump to a section</p><ol>${toc.map(([id, label, sub], k) => `<li><a href="#${id}" data-map-link><span class="ip-map-n" aria-hidden="true">${String(k + 1).padStart(2, '0')}</span><span class="ip-map-t"><b>${esc(label)}</b><small>${esc(sub)}</small></span></a></li>`).join('')}</ol></nav>
</details>
<div class="ip-bar" data-bar role="group" aria-label="Quick download"><button type="button" class="ip-bar-go" data-act="svg">${I.down}<span>Download SVG</span></button><button type="button" class="ip-bar-copy" data-act="copy-img">${I.copy}<span>Copy image</span></button></div>

<section class="ip-section ip-make" id="customize" aria-labelledby="cz-h"><div class="wrap">
  <div class="ip-head"><div><p class="ip-kicker"><span class="ip-dot" aria-hidden="true"></span>Optional · live preview</p><h2 class="ip-h2" id="cz-h">Make it <span class="ip-hand">yours</span></h2></div><p>Your choices follow you everywhere: the preview, every download, the examples and the code.</p></div>
  <div class="ip-make-grid">
    <div class="ip-make-card is-studio">
      <button type="button" class="ip-make-prev wm-trigger" data-open="look" tabindex="-1" aria-hidden="true">
        <span class="ip-make-art" data-mini><span class="ip-mo" data-mini-mo>${useEl(first, { dataRoot: true })}</span></span>
        <span class="ip-make-tags" aria-hidden="true"><span data-now-style>${esc(STYLE[first].title)}</span><span><i class="ip-make-dot" data-now-dot></i><span data-color-label>black</span></span><span data-now-size>24 px</span><span data-now-motion>Still</span></span>
      </button>
      <div class="ip-make-copy">
        <h3>Customize</h3>
        <p>Pick a colour or a palette, set the size and line, add a little motion, or make it turn into another icon.</p>
        <div class="ip-make-go">
          <button type="button" class="ip-btn2 is-ink" data-open="look" aria-haspopup="dialog">${I.spark}<span>Open the studio</span></button>
          <div class="ip-make-starts" role="group" aria-label="Start with">
            <button type="button" data-open="look" aria-haspopup="dialog">${I.drop}<span>Colour</span></button>
            <button type="button" data-open="motion" aria-haspopup="dialog">${I.play}<span>Motion</span></button>
            <button type="button" data-open="swap" aria-haspopup="dialog">${I.swap}<span>Turn into</span></button>
          </div>
        </div>
      </div>
    </div>
    <div class="ip-make-card is-dl" id="download">
      <h3>Download <small>in any format</small></h3>
      <p>Pick what it’s for. We suggest the right file, already in your style and colours.</p>
      <ul class="ip-goals">${GOALS.map(([id, t, say, ic]) => `<li><button type="button" data-open="download" data-goal="${id}" aria-haspopup="dialog"><span class="ip-goal-i" aria-hidden="true">${ic}</span><span class="ip-goal-t"><b>${esc(t)}</b><small>${esc(say)}</small></span>${I.arr}</button></li>`).join('')}</ul>
      ${jeCard(T)}
    </div>
  </div>
  <noscript><div class="ip-studio-static">
    <p>The live studio needs JavaScript. Here is the quickest way to use this icon on a website:</p>
    <div class="ip-tag"><code class="ip-tag-code">${esc(tagFor(n, first))}</code></div>
    ${tagSetup}
    <p><a href="${cdnSvg(first, n)}">Open the SVG file</a> · <a href="#developers">All code options</a></p>
  </div></noscript>
</div></section>

<dialog class="ip-sheet" data-sheet aria-labelledby="ip-sheet-h">
  <div class="ip-sheet-in">
    <header class="ip-sheet-head" data-sheet-drag>
      <span class="ip-sheet-grab" aria-hidden="true"></span>
      <div class="ip-sheet-id"><span class="ip-sheet-ic" aria-hidden="true">${useEl(first, { dataRoot: true })}</span><div><h2 class="ip-sheet-h" id="ip-sheet-h">${esc(T)} <span>studio</span></h2><p class="ip-sheet-now" data-sheet-now>${esc(STYLE[first].title)}</p></div></div>
      <div class="ip-sheet-modes" role="tablist" aria-label="Studio">${[['customize', 'Customize', I.spark], ['download', 'Download', I.down]].map(([m, l, ic], k) => `<button type="button" role="tab" id="ip-mode-${m}" data-mode="${m}" aria-controls="ip-sheet-body" aria-selected="${k === 0}"${k ? ' tabindex="-1"' : ''}>${ic}<span>${l}</span></button>`).join('')}<span class="ip-sheet-ink" aria-hidden="true"></span></div>
      <button type="button" class="ip-sheet-x" data-close>${I.x}<span class="visually-hidden">Close the studio</span></button>
    </header>
    <div class="ip-sheet-body" id="ip-sheet-body" role="tabpanel" aria-labelledby="ip-mode-customize" data-sheet-body data-mode="customize" tabindex="-1">
      <div class="ip-studio" data-editor><div class="ip-sheet-wait" data-sheet-wait><span class="ip-sheet-spin" aria-hidden="true"></span>Opening the studio…</div></div>
    </div>
    <footer class="ip-sheet-foot">
      <p class="ip-sheet-sum" data-sheet-sum aria-live="polite"></p>
      <div class="ip-sheet-acts"><button type="button" class="ip-btn2" data-sheet-next></button><button type="button" class="ip-btn2 is-ink" data-close>Done</button></div>
    </footer>
  </div>
</dialog>

<section class="ip-section ip-use-sec" id="in-use" aria-labelledby="use-h"><div class="wrap">
  <div class="ip-head"><div><p class="ip-kicker"><span class="ip-dot" aria-hidden="true"></span>Ten everyday places</p><h2 class="ip-h2" id="use-h">See it <span class="ip-hand">in use</span></h2></div><p>Buttons, slides, lists and cards, drawn live with your choices above. Hover or tap a card to see the animation.</p></div>
  <div class="ip-places" data-placements><noscript><p class="ip-note">Turn on JavaScript to preview ${esc(T)} in buttons, slides, lists and cards.</p></noscript></div>
</div></section>

<section class="ip-section ip-ask" id="ask-ai" aria-labelledby="ask-h"><div class="wrap"><div class="ip-ask-card">
  <div class="ip-ask-copy">
    <p class="ip-eyebrow"><span class="ip-dot" aria-hidden="true"></span>No setup · free</p>
    <h2 class="ip-h2" id="ask-h">Get help <span class="ip-hand">using this icon</span></h2>
    <p>Pick what you need, add a line about what you’re making, and choose your AI assistant. We write the brief about the <b>${esc(T)}</b> icon in the <b data-ask-style-name>${esc(STYLE[first].title)}</b> style, copy it, and open the assistant for you.</p>
  </div>
  <div class="ip-ask-demo" aria-hidden="true">
    <p class="ip-ask-bubble is-user" data-ask-demo-q>What goes with ${esc(n)} on my screen?</p>
    <div class="ip-ask-bubble is-ai"><span class="ip-ask-tile">${useEl(first, { dataRoot: true })}</span><span data-ask-demo-a>Here are 6 icons that match <b>${esc(n)}</b>, all in one style, with why each belongs…</span></div>
  </div>
  <div class="ip-ask-widget" data-ask-ai data-ask-mode="tasks" data-icon="${n}" data-style="${first}"><noscript><p class="ip-note">Turn on JavaScript for one-click buttons, or paste <a href="../llms.txt">withicons.com/llms.txt</a> into your assistant.</p></noscript></div>
</div></div></section>

<section class="ip-section ip-apps" id="apps" aria-labelledby="apps-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="apps-h">Use it in your <span class="ip-hand">favourite app</span></h2><p>Quick steps for the tools most people use. <a href="../guides/index.html">All step-by-step guides ${I.arr}</a></p></div>
  <ol class="ip-app-list">${APPS.map(a => `<li class="ip-app" style="--app:${a.color}"><h3><span class="ip-app-dot" aria-hidden="true"></span>${esc(a.name)}</h3><ol>${a.steps.map(x => `<li>${x}</li>`).join('')}</ol><a href="../${guide(a.id)}">${esc(a.name)} guide ${I.arr}</a></li>`).join('')}</ol>
</div></section>

<section class="ip-section ip-allst" id="styles" aria-labelledby="styles-h"><div class="wrap" data-uses-scope>
  <div class="ip-head"><h2 class="ip-h2" id="styles-h">${esc(T)} in <span class="ip-hand">all ${st.length} styles</span></h2><p>Same icon, ${numw(st.length)} looks, in ${numw(groups.length)} groups. Not sure which? Pick what you’re making.</p>${dlSet(first)}</div>
  ${usesBlock('ip-uses', 'ip-styles')}
${groups.map(g => `  <div class="st-group" id="sg-${g.id}">
    <div class="st-group-h"><h3>${esc(g.title)}</h3><p>${esc(BLURB[g.id] || '')}</p></div>
    <ul class="ip-styles">${g.styles.map(s => `
      <li class="ip-sc s-${s}" style="${scv(s)}" id="style-${s}" data-style-card="${s}">
        <div class="ip-sc-art">${useEl(s, { label: `${T} icon, ${STYLE[s].title.toLowerCase()} style` })}</div>
        <h4><a href="../styles/${s}.html">${esc(STYLE[s].title)}</a>${NEW_STYLES.has(s) ? '<i class="ip-new" title="New style"></i>' : ''}</h4>
        <p>${esc(goodShort(s))}</p>
        <div class="ip-sc-act"><button type="button" data-act="svg" data-style="${s}" aria-label="Download ${esc(STYLE[s].title)} SVG">SVG</button><button type="button" data-act="png" data-style="${s}" aria-label="Download ${esc(STYLE[s].title)} PNG">PNG</button><button type="button" data-act="copy-img" data-style="${s}" aria-label="Copy ${esc(STYLE[s].title)} as image">${I.copy}</button></div>
      </li>`).join('')}
    </ul>
  </div>`).join('\n')}
</div></section>

<section class="ip-section" id="related" aria-labelledby="related-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="related-h">Goes well <span class="ip-hand">with</span></h2><p><a href="../categories/${cat}.html">All ${inCat(cat).length} ${esc(cat)} icons ${I.arr}</a> · <a href="../icons.html?icon=${n}">Open in the library ${I.arr}</a></p></div>
  <ul class="ip-grid">${rel.map(j => `<li><a href="${j.name}.html">${svgEl(j.name, 'line')}<span>${esc(j.title)}</span></a></li>`).join('')}</ul>${liveBlock(n, T)}
  <a class="ip-lib-link" href="../icons.html?icon=${n}">${I.grid}<span><b>See it in the library</b><small>next to all ${ICONS.length} icons, in any style</small></span>${I.arr}</a>
</div></section>

<section class="ip-section" id="names" aria-labelledby="names-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="names-h">Also known <span class="ip-hand">as</span></h2><p>Other words people use for this icon. Each one finds it in the <a href="../icons.html?q=${encodeURIComponent(aka[0] || n)}">library search</a>.</p></div>
  <div class="ip-names">
    <ul class="ip-chips">${aka.map(a => `<li><a href="../icons.html?q=${encodeURIComponent(a)}">${esc(a)}</a></li>`).join('') || `<li><span>${esc(n)}</span></li>`}</ul>
    <dl class="ip-facts">
      <div><dt>Name in code</dt><dd><code>${n}</code></dd></div>
      <div><dt>Category</dt><dd><a href="../categories/${cat}.html">${esc(catTitle(cat))}</a></dd></div>
      <div><dt>Tags</dt><dd>${i.tags.map(t => esc(t)).join(', ')}</dd></div>
      ${mo ? `<div><dt>Animation</dt><dd>${esc(cap(mo.intent))} <small class="ip-fact-code">(<code>${mo.loop.preset}</code> loop · <code>${mo.hover.preset}</code> on hover)</small></dd></div>` : ''}
      <div><dt>Grid</dt><dd>24 × 24, scales to any size</dd></div>
      <div><dt>License</dt><dd><a href="../${exists('license.html') ? 'license.html' : 'about.html'}">MIT, free for commercial use</a></dd></div>
    </dl>
  </div>
</div></section>

<section class="ip-section ip-devsec" id="developers" aria-labelledby="dev-h"><div class="wrap">
  <details class="ip-dev">
    <summary><span class="ip-dev-t"><span class="ip-h2" id="dev-h">For developers</span><small><span class="ip-dev-all">Copy-paste code for ${UT.map(u => u.name).join(', ')}</span><span class="ip-dev-few" aria-hidden="true">${UT.slice(0, 3).map(u => u.name).join(', ')} and ${UT.length - 3} more</span></small></span><span class="ip-dev-plus" aria-hidden="true"></span></summary>
    <div class="ip-dev-body">
    <p class="ip-devlead"><b>Pick your stack</b>, install one package, paste the code. Name in code <code>${n}</code> · component <code>${comp(n)}</code></p>
    <div class="ip-tabs-row" data-tabs-row>
      <div class="ip-tabs" role="tablist" aria-label="Your stack">${UT.map((u, k) => `<button type="button" role="tab" id="tab-${u.id}" data-tab="${u.id}" aria-controls="use-${u.id}" aria-selected="${k === 0}"${k ? ' tabindex="-1"' : ''}>${esc(u.name)}</button>`).join('')}</div>
      <div class="ip-tabs-more" data-tabs-more hidden><button type="button" class="ip-more-b" aria-haspopup="menu" aria-expanded="false" aria-controls="ip-more-m"><span data-more-l>More</span>${I.chev}</button><div class="ip-more-m" id="ip-more-m" role="menu" aria-label="More stacks" hidden></div></div>
    </div>
${UT.map((u, k) => `    <div class="ip-panel" id="use-${u.id}" role="tabpanel" aria-labelledby="tab-${u.id}"${k ? ' data-off' : ''}>
      <h3 class="ip-panel-h">${esc(u.name)}</h3>
      <p class="ip-panel-lead">${u.lead}</p>
      <ol class="ip-steps${u.install ? '' : ' is-one'}">
        ${u.install ? `<li class="ip-step"><p class="ip-step-k">Install</p><div class="ip-cmd"><span class="ip-cmd-p" aria-hidden="true">$</span><code id="inst-${u.id}">${esc(u.install)}</code><button class="ip-copy" type="button" data-ip-copy="#inst-${u.id}" aria-label="Copy the install command">${I.copy}<span>Copy</span></button></div></li>` : ''}
        <li class="ip-step"><p class="ip-step-k">${u.id === 'ai' ? 'Run it' : u.install ? 'Use it' : 'Paste it'}</p>${codeBlock(`code-${u.id}`, u.code, { lang: u.lang, highlight: u.highlight !== false })}</li>
      </ol>
      ${/^(html|react|vue|svelte|angular|solid|web|svg)$/.test(u.id) ? sizeHelp('dz', u.id, n, comp(n), 'line', { dark: true }) : ''}
      ${u.note ? `<div class="ip-panel-note"><p class="ip-panel-note-k">Good to know</p><p class="ip-note">${u.note}</p></div>` : ''}
    </div>`).join('\n')}
    </div>
  </details>
</div></section>

<section class="ip-section ip-faqsec" id="faq" aria-labelledby="faq-h"><div class="wrap ip-faq-grid">
  <div class="ip-head"><h2 class="ip-h2" id="faq-h">Questions about the <span class="ip-hand">${esc(T)}</span> icon</h2><p>Free to use, easy to recolour, and ready for your slides or your code. <a href="../faq.html">All questions ${I.arr}</a></p></div>
  <div class="ip-faq">${faqs.map(f => `<details class="ip-q"><summary>${esc(f.q)}</summary><p>${md(f.a)}</p></details>`).join('')}</div>
</div></section>

<nav class="ip-section" aria-label="More icons"><div class="wrap ip-pager">
  <a class="prev" href="${prev.name}.html" rel="prev">${svgEl(prev.name, 'line')}<span><small>Previous</small><b>${esc(prev.title)}</b></span></a>
  <a class="next" href="${next.name}.html" rel="next"><span><small>Next</small><b>${esc(next.title)}</b></span>${svgEl(next.name, 'line')}</a>
</div></nav>
</div>
<script type="application/json" id="ip-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

    const og = `${BASE}/og/${n}.png`
    const imgs = st.map(s => ({
      '@type': 'ImageObject', '@id': `${url}#svg-${s}`, name: `${T} icon, ${STYLE[s].title} style`, caption: `${T} icon from ${BRAND}, ${STYLE[s].title.toLowerCase()} style.`,
      contentUrl: cdnSvg(s, n), encodingFormat: 'image/svg+xml', width: 24, height: 24,
      license: LICENSE_URL, acquireLicensePage: LICENSE_PAGE, creditText: BRAND, copyrightNotice: `© ${YEAR} ${BRAND}`,
      creator: { '@id': ORG['@id'] }, copyrightHolder: { '@id': ORG['@id'] }, isPartOf: { '@id': `${url}#icon` },
    }))
    const jsonld = { '@context': 'https://schema.org', '@graph': [
      ...BASE_GRAPH,
      { '@type': 'WebPage', '@id': url, url, name: iconTitle(i), description: iconDesc(i), inLanguage: 'en', isPartOf: { '@id': SITE_NODE['@id'] }, breadcrumb: { '@id': `${url}#breadcrumb` },
        about: { '@id': `${url}#icon` }, mainEntity: { '@id': `${url}#icon` }, dateModified: dateOf(i.mtime),
        primaryImageOfPage: { '@type': 'ImageObject', url: og, contentUrl: og, width: 1200, height: 630, caption: `${T} icon in ${st.length} styles` } },
      crumbLd(`${url}#breadcrumb`, crumbItems),
      { '@type': ['CreativeWork', 'DefinedTerm'], '@id': `${url}#icon`, name: `${T} icon`, termCode: n, alternateName: aka, keywords: uniq([n, ...aka, ...i.tags]).join(', '),
        description: i.description, genre: catTitle(cat), inDefinedTermSet: { '@type': 'DefinedTermSet', '@id': `${BASE}/#icons`, name: `${BRAND} icon set`, url: `${BASE}/icons.html` },
        license: LICENSE_URL, isAccessibleForFree: true, creator: { '@id': ORG['@id'] }, copyrightHolder: { '@id': ORG['@id'] }, copyrightYear: YEAR, creditText: BRAND,
        image: imgs.map(m => ({ '@id': m['@id'] })), url },
      ...imgs,
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) },
    ] }
    return page({ title: iconTitle(i), description: iconDesc(i), canonical: url, og, ogAlt: `${T} icon from ${BRAND} in ${st.length} styles: ${list(st)}.`, jsonld, main, styleCls: `s-${first}`, keywords: uniq([`${n} icon`, ...aka.slice(0, 12)]).join(', ') })
  }

  /* ───────────── hub pages ───────────── */
  const SHOWCASE = ['home', 'search', 'heart', 'bell', 'settings', 'user', 'star', 'camera', 'rocket', 'calendar', 'mail', 'trash'].filter(n => BY[n])
  const catNav = cur => `<ul class="hub-cats">${CATS.map(c => `<li><a href="../categories/${c}.html"${c === cur ? ' aria-current="page"' : ''}>${svgEl(inCat(c)[0].name, 'line')}${esc(catTitle(c))} <small>${inCat(c).length}</small></a></li>`).join('')}</ul>`
  // Style choosing on the hubs (site/STYLE-PICKER.md): a short row of links, and the five groups as cards that say
  // what each style is good for. Every tile shows the sample icon in that style; heavy styles arrive lazily from
  // data/hub/_styles/<sample>.js (js/icon-page.js hubLazy), so a hub never inlines 31 rich drawings.
  const SAMPLE = BY.home ? 'home' : ICONS[0].name
  const SAMPLE_KEY = `_styles/${SAMPLE}`
  const stArt = (s, n = SAMPLE) => HEAVY.has(s) && n === SAMPLE ? (HUB[SAMPLE_KEY] ||= {}, HUB[SAMPLE_KEY][s] = INNER(SAMPLE)[s], `<svg${attrs({ viewBox: '0 0 24 24', class: 'is-sk', 'aria-hidden': 'true', focusable: 'false', 'data-ph': s, 'data-root': JSON.stringify(STYLE[s].root) })}></svg>`) : svgEl(n, s)
  const lazyAttrs = ` data-hub-lazy="../data/hub/${SAMPLE_KEY}.js" data-hub-key="${SAMPLE_KEY}"`
  const newDot = s => NEW_STYLES.has(s) ? '<i class="ip-new" title="New style"></i>' : ''
  // the short row: current (or featured) styles as links, then "All N styles" (opens the full picker with JS)
  // the short row sits in the hero, so its eight tiles are drawn right into the page (never a skeleton waiting for data/hub)
  const styleRow = (cur, allHref, label = 'Styles') => `<nav class="st-row" aria-label="${esc(label)}"><ul>${rowStyles(cur || FEATURED[0], 8).map(x => `<li class="s-${x}" style="${scv(x)}"><a href="../styles/${x}.html"${x === cur ? ' aria-current="page"' : ''} title="${esc(STYLE[x].title)}: good for ${esc(goodShort(x).toLowerCase())}"><span class="st-row-i">${svgEl(SAMPLE, x)}</span><span class="st-row-n">${esc(STYLE[x].title)}</span>${newDot(x)}</a></li>`).join('')}</ul><a class="st-row-all" href="${allHref}" aria-label="All ${NS} styles" data-style-all${cur ? ` data-current="${cur}"` : ''}><span class="st-row-i">${I.grid}</span><span class="st-row-n">All ${NS}<span class="ip-pick-x"> styles</span></span></a></nav>`
  const styleCard = (x, cur) => `<li class="st-card s-${x}" style="${scv(x)}" data-style-card="${x}"><a href="../styles/${x}.html"${x === cur ? ' aria-current="page"' : ''}><span class="st-art">${stArt(x)}</span><span class="st-t"><b>${esc(STYLE[x].title)}</b>${newDot(x)}</span><small>${esc(goodShort(x))}</small></a></li>`
  const styleGroups = (cur, id, uses = true) => `<div class="st-scope" data-uses-scope${lazyAttrs}>
  ${uses ? usesBlock(id, 'st-cards') : ''}
${SGROUPS.map(g => `  <div class="st-group" id="${id}-${g.id}">
    <div class="st-group-h"><h3>${esc(g.title)}</h3><p>${esc(g.blurb || '')}</p></div>
    <ul class="st-cards">${g.styles.map(x => styleCard(x, cur)).join('')}</ul>
  </div>`).join('\n')}
  </div>`
  const hubGrid = (items, s, withWhy, lazy, inline = 0) => `<ul class="ip-grid is-hub">${items.map((j, k) => `<li><a href="../icons/${j.name}.html" title="${esc(j.description)}">${lazy && k >= inline ? `<svg viewBox="0 0 24 24" class="is-ph" aria-hidden="true" focusable="false" data-ph="${j.name}"></svg>` : svgEl(j.name, s)}<span>${esc(j.title)}</span>${withWhy && akaOf(j)[0] ? `<small>${esc(akaOf(j).slice(0, 2).join(', '))}</small>` : ''}</a></li>`).join('')}</ul>`

  function categoryPage(c) {
    const items = inCat(c), url = catUrl(c), C = catTitle(c)
    const crumbItems = [{ name: 'Home', href: '../index.html', url: `${BASE}/` }, { name: 'Icons', href: '../icons.html', url: `${BASE}/icons.html` }, { name: C, url }]
    const title = [`${C} icons: ${items.length} free SVG & PNG icons in ${NS} styles | ${BRAND}`, `${C} icons: ${items.length} free SVG & PNG icons | ${BRAND}`, `${C} icons: ${items.length} free SVG & PNG | ${BRAND}`, `${C} icons | ${BRAND}`].find(t => t.length <= 65) || `${C} icons | ${BRAND}`
    const mk = k => `${items.length} free ${catWord(c)} icons in ${NS} styles: ${items.slice(0, k).map(i => i.title.toLowerCase()).join(', ')} and more. Download SVG or PNG, or copy into your slides.`
    let k = 6; while (k > 1 && mk(k).length > 160) k--
    const desc = mk(k)
    const main = `
<div class="hub" data-hub>
<section class="hub-hero"><div class="wrap">
${crumbs(crumbItems)}
<div class="hub-hero-grid">
  <div>
    <p class="ip-eyebrow"><span class="ip-dot" aria-hidden="true"></span>Category · ${items.length} icons · ${NS} styles</p>
    <h1 class="ip-h1">${esc(C)} <span class="ip-hand">icons</span></h1>
    <p class="ip-lede">${esc(catIntro(c))} Every one is free, comes in ${NS} styles, and downloads as SVG or PNG in any colour.</p>
    <p class="hub-cta"><a class="btn btn-ink btn-lg" href="../icons.html?cat=${c}">Open in the library ${I.arr}</a><a class="btn btn-ghost btn-lg" href="#all">See all ${items.length}</a></p>
  </div>
  <div class="hub-strip is-calm" aria-hidden="true">${items.slice(0, 9).map((j, k) => { const s = STYLES[k % NS]; return `<span class="s-${s.name}" style="${scv(s.name)};--i:${k}">${svgEl(j.name, s.name)}</span>` }).join('')}</div>
</div>
</div></section>
<section class="ip-section" id="all" aria-labelledby="all-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="all-h">Every ${esc(catWord(c))} <span class="ip-hand">icon</span></h2><p>Click any icon for downloads in all ${numw(NS)} styles, colours, sizes and animations.</p></div>
  ${hubGrid(items, 'line', true)}
</div></section>
<section class="ip-section" aria-labelledby="ref-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="ref-h">What each one <span class="ip-hand">means</span></h2><p>Plain descriptions, and the other words people search for.</p></div>
  <div class="hub-table-wrap"><table class="hub-table"><thead><tr><th scope="col">Icon</th><th scope="col">Shows</th><th scope="col">Also known as</th></tr></thead><tbody>
${items.map(j => `  <tr><th scope="row"><a href="../icons/${j.name}.html">${svgEl(j.name, 'line', { size: 22 })}${esc(j.title)}</a></th><td>${esc(j.description)}</td><td>${esc(akaOf(j).slice(0, 8).join(', '))}</td></tr>`).join('\n')}
  </tbody></table></div>
</div></section>
<section class="ip-section" aria-labelledby="st-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="st-h">Pick a <span class="ip-hand">style</span></h2><p>Every ${esc(catWord(c))} icon comes in all ${NS} styles. Open one to see them all in it, or <a href="../styles/index.html">compare every style</a>.</p></div>
  ${styleRow(null, '../styles/index.html')}
</div></section>
<section class="ip-section" aria-labelledby="cats-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="cats-h">More <span class="ip-hand">categories</span></h2></div>
  ${catNav(c)}
</div></section>
</div>`
    const jsonld = { '@context': 'https://schema.org', '@graph': [...BASE_GRAPH,
      { '@type': 'CollectionPage', '@id': url, url, name: title, description: desc, inLanguage: 'en', isPartOf: { '@id': SITE_NODE['@id'] }, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#list` },
        about: { '@type': 'Thing', name: `${C} icons` }, keywords: uniq(items.flatMap(j => [j.name, ...j.aliases.slice(0, 2)])).slice(0, 60).join(', '), license: LICENSE_URL, dateModified: maxDate(items.map(j => dateOf(j.mtime))), primaryImageOfPage: { '@type': 'ImageObject', url: `${BASE}/og/cat-${c}.png`, width: 1200, height: 630 } },
      crumbLd(`${url}#breadcrumb`, crumbItems),
      { '@type': 'ItemList', '@id': `${url}#list`, name: `${C} icons`, numberOfItems: items.length, itemListOrder: 'https://schema.org/ItemListOrderAscending',
        itemListElement: items.map((j, k) => ({ '@type': 'ListItem', position: k + 1, url: pageUrl(j.name), name: `${j.title} icon` })) },
    ] }
    return page({ title, description: desc, canonical: url, og: `${BASE}/og/cat-${c}.png`, ogAlt: `${C} icons from ${BRAND}`, jsonld, main, bodyClass: 'ip-page hub-page', styleCls: 's-line' })
  }

  const HUB = {}
  // a heavy style's hub draws this many of its first category in the HTML; every other tile is an empty skeleton <svg data-ph>
  // (names and links read without JS) that js/icon-page.js hubLazy fills from data/hub/<style>/<category>.js as you near it
  const HUB_INLINE = 12
  // the hub copy talks about how a style is built (its family), which no longer matches the picker groups (named for jobs)
  const FAMILY = { studio: ['luxe', 'bauhaus', 'skeuo'], storybook: ['anime', 'gothic', 'pastel', 'coquette', 'plush'], modern: ['clay', 'bento', 'suite', 'dock', 'liquid', 'chrome', 'soft3d', 'brutal', 'utsav', 'rangoli', 'halloween', 'christmas', 'lunar', 'valentine'] }
  const FAM = s => Object.keys(FAMILY).find(k => FAMILY[k].includes(s)) || (RICH.has(s) ? 'modern' : '')
  function stylePage(s) {
    const S = STYLE[s], url = styleUrl(s)
    const items = ICONS.filter(i => i.styles.includes(s))
    const crumbItems = [{ name: 'Home', href: '../index.html', url: `${BASE}/` }, { name: 'Icons', href: '../icons.html', url: `${BASE}/icons.html` }, { name: `${S.title} style`, url }]
    const lcT = S.title.toLowerCase().replace(/\b3d\b/g, '3D')   // "soft 3D", never "soft3d" or "soft 3d"
    const title = [`${S.title} icons: ${items.length} free ${lcT} SVG & PNG icons | ${BRAND}`, `${S.title} icons: ${items.length} free SVG & PNG | ${BRAND}`].find(t => t.length <= 65) || `${S.title} icons | ${BRAND}`
    // search snippets cut near 160 characters: the longest wording that fits wins
    const desc = [`${items.length} free ${lcT} style icons. ${S.say} Download SVG or PNG in any colour, or copy into Slides, Docs and Figma.`, `${items.length} free ${lcT} style icons. ${S.say} Download SVG or PNG in any colour.`, `${items.length} free ${lcT} style icons. ${S.say}`].find(t => t.length <= 160) || `${items.length} free ${lcT} style icons, as SVG or PNG in any colour.`
    const subpath = s === 'line' ? '' : `/${s}`
    const main = `
<div class="hub hub-style${S.palette ? ' is-palette' : ''}" data-hub style="${scv(s)}">
<section class="hub-hero is-style"><div class="wrap">
${crumbs(crumbItems)}
<div class="hub-hero-grid">
  <div>
    <p class="ip-eyebrow"><span class="ip-eb-chip"><span class="ip-dot" aria-hidden="true"></span>${esc(S.groupTitle)}</span><span class="ip-eb-meta">Style <i aria-hidden="true">·</i> <b>${items.length}</b> icons <i aria-hidden="true">·</i> free</span></p>
    <h1 class="ip-h1">${esc(S.title)} <span class="ip-hand">icons</span></h1>
    <p class="ip-lede">${esc(S.say)} Great for ${esc(S.good)}.</p>
    <p class="hub-cta${dlOf(s) ? ' has-dl' : ''}"><a class="btn btn-ink btn-lg" href="../icons.html?style=${s}">Open in the library ${I.arr}</a><a class="btn btn-ghost btn-lg hub-see" href="#all">See all ${items.length}</a>${dlButton(s)}</p>
    <div class="st-switch"><p class="st-switch-k">Switch style</p>${styleRow(s, '#styles', 'Switch style')}</div>
  </div>
  <div class="hub-strip is-mono" aria-hidden="true">${SHOWCASE.slice(0, 9).map((n, k) => `<span style="--i:${k}">${svgEl(n, s)}</span>`).join('')}</div>
</div>
</div></section>
${dlQuick(s)}
<section class="ip-section" aria-labelledby="when-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="when-h">When to use <span class="ip-hand">${esc(S.title)}</span></h2></div>
  <div class="hub-when">
    <article><h3>Good for</h3><p>${esc(cap(S.good))}.</p></article>
    <article><h3>Sizes</h3><p>${s === 'pixel' ? 'Drawn one pixel per unit of the 24 grid, so it is pixel-perfect at 24, 48 and 72px: UI, games and big retro posters.' : FAM(s) === 'studio' ? 'Built from layers of light, shade and material, so it is at its best from 48px up: app tiles, hero sections, pricing cards and posters.' : FAM(s) === 'modern' ? ('Built with smooth gradients and layered light, so it reads from 32px and is at its best from 48px up: hero sections, feature cards, app tiles and launches.') : FAM(s) === 'storybook' ? 'Drawn like a small illustration, with layered colour, shading and fine detail, so it is at its best from 48px up: hero sections, app tiles, stickers, posters and social posts.' : S.kind === 'universal' ? 'Reads well from 16px up, so it works in menus, buttons and small UI as well as on slides.' : 'Shines at 32px and larger: hero sections, slides, posters and illustrations.'}</p></article>
    <article><h3>Colour</h3><p>${FAM(s) === 'modern' ? 'Arrives in its own colours, painted with smooth gradients; pick a palette and every gradient follows. Developers can retint each colour role with CSS variables (--with-' + s + '-c1 …), right inside the gradients.' : FAM(s) === 'storybook' ? 'Arrives in its own hand-picked colours; pick a palette and every layer follows. Developers can retint every part with role-named CSS variables (--with-' + s + '-c1 …).' : FAM(s) === 'studio' ? (s === 'bauhaus' ? 'Arrives in the Bauhaus primaries: red, yellow and blue with black and paper. Pick a palette to swap them; developers can retint every part with role-named CSS variables.' : 'Arrives with its own rich default colours; pick a palette and the whole layered stack follows. Developers can retint every part with role-named CSS variables.') : S.palette ? 'Arrives with its own cheerful palette; the outline follows any colour you pick. Developers can retint every part with CSS variables.' : s === 'duo' ? 'One colour plus a soft tint of it. Pick any colour when you download.' : s === 'blueprint' ? 'One ink colour; developers can add an accent colour for the construction lines.' : 'A single colour you choose when you download. Every shape follows it.'}</p></article>
    <article><h3>For developers</h3><ul class="hub-dev"><li><code>${SCOPE}/react${subpath}</code></li><li><code>&lt;with-icon variant="${s}"&gt;</code></li><li><code>with with-home${s === 'line' ? '' : ` with-${s}`}</code></li></ul><p class="hub-dev-more"><a href="../developers.html">Developer docs</a> · on npm</p></article>
  </div>
</div></section>
<section class="ip-section" id="all" aria-labelledby="all-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="all-h">All ${items.length} in <span class="ip-hand">${esc(S.title)}</span></h2><p>Grouped by category. Click one for downloads, colours and sizes.</p></div>
${CATS.filter(c => items.some(i => i.category === c)).map((c, k) => { const g = items.filter(i => i.category === c), lazy = HEAVY.has(s) && (k > 0 || g.length > HUB_INLINE)
  if (lazy) HUB[`${s}/${c}`] = Object.fromEntries(g.map(i => [i.name, INNER(i.name)[s]]))
  return `  <div class="hub-group"${lazy ? ` data-hub-lazy="../data/hub/${s}/${c}.js" data-hub-key="${s}/${c}" data-root="${esc(JSON.stringify(STYLE[s].root))}"` : ''}><h3 id="cat-${c}"><a href="../categories/${c}.html">${esc(catTitle(c))}</a> <small>${g.length}</small></h3>
  ${hubGrid(g, s, false, lazy, k === 0 ? HUB_INLINE : 0)}</div>` }).join('\n')}
</div></section>
<section class="ip-section" id="styles" aria-labelledby="more-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="more-h">Find your <span class="ip-hand">style</span></h2><p>All ${numw(NS)} styles in ${numw(SGROUPS.length)} groups, named for what people make. <a href="index.html">Compare them side by side</a>.</p></div>
  ${styleGroups(s, 'hub-uses')}
</div></section>
</div>`
    const jsonld = { '@context': 'https://schema.org', '@graph': [...BASE_GRAPH,
      { '@type': 'CollectionPage', '@id': url, url, name: title, description: desc, inLanguage: 'en', isPartOf: { '@id': SITE_NODE['@id'] }, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#list` },
        about: { '@type': 'Thing', name: `${S.title} style icons`, description: S.description }, license: LICENSE_URL, dateModified: maxDate(items.map(j => dateOf(j.mtime))), primaryImageOfPage: { '@type': 'ImageObject', url: `${BASE}/og/style-${s}.png`, width: 1200, height: 630 } },
      crumbLd(`${url}#breadcrumb`, crumbItems),
      { '@type': 'ItemList', '@id': `${url}#list`, name: `${S.title} style icons`, numberOfItems: items.length,
        itemListElement: items.map((j, k) => ({ '@type': 'ListItem', position: k + 1, url: pageUrl(j.name), name: `${j.title} icon` })) },
    ] }
    return page({ title, description: desc, canonical: url, og: `${BASE}/og/style-${s}.png`, ogAlt: `${S.title} style icons from ${BRAND}`, jsonld, main, bodyClass: 'ip-page hub-page', styleCls: `s-${s}`, dl: !!dlOf(s) })
  }

  /* ───────────── folder index pages ─────────────
     CloudFront rewrites /x/ to /x/index.html, so every generated folder gets one: categories/ and styles/ are real
     (indexable) overview pages; icons/ is a clean noindex,follow redirect to the library (icons.html is that page). */
  function categoriesIndexPage() {
    const url = `${BASE}/categories/index.html`
    const crumbItems = [{ name: 'Home', href: '../index.html', url: `${BASE}/` }, { name: 'Icons', href: '../icons.html', url: `${BASE}/icons.html` }, { name: 'Categories', url }]
    const title = `Icon categories: ${CATS.length} groups of free icons | ${BRAND}`
    const desc = `Browse ${ICONS.length} free icons by category: ${CATS.slice(0, 6).join(', ')} and more. Each comes in ${NS} styles as SVG or PNG.`
    const main = `
<div class="hub" data-hub>
<section class="hub-hero"><div class="wrap">
${crumbs(crumbItems)}
<div class="hub-hero-grid">
  <div>
    <p class="ip-eyebrow"><span class="ip-dot" aria-hidden="true"></span>${CATS.length} categories · ${ICONS.length} icons · ${NS} styles</p>
    <h1 class="ip-h1">Icon <span class="ip-hand">categories</span></h1>
    <p class="ip-lede">Every icon sorted by what it is for. Open a category to see its icons in all ${numw(NS)} styles, with plain descriptions and the other words people search for.</p>
    <p class="hub-cta"><a class="btn btn-ink btn-lg" href="../icons.html">Open the library ${I.arr}</a><a class="btn btn-ghost btn-lg" href="../styles/index.html">Browse by style</a></p>
  </div>
  <div class="hub-strip is-calm" aria-hidden="true">${CATS.slice(0, 9).map((c, k) => { const s = STYLES[k % NS]; return `<span class="s-${s.name}" style="${scv(s.name)};--i:${k}">${svgEl(inCat(c)[0].name, s.name)}</span>` }).join('')}</div>
</div>
</div></section>
<section class="ip-section" id="all" aria-labelledby="all-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="all-h">All ${CATS.length} <span class="ip-hand">categories</span></h2></div>
  ${catNav()}
${CATS.map(c => `  <div class="hub-group"><h3 id="cat-${c}"><a href="${c}.html">${esc(catTitle(c))}</a> <small>${inCat(c).length}</small></h3>
  <p>${esc(catIntro(c))}</p>
  ${hubGrid(inCat(c).slice(0, 8), 'line', false)}
  <p><a href="${c}.html">See all ${inCat(c).length} ${esc(catWord(c))} icons</a></p></div>`).join('\n')}
</div></section>
</div>`
    const jsonld = { '@context': 'https://schema.org', '@graph': [...BASE_GRAPH,
      { '@type': 'CollectionPage', '@id': url, url, name: title, description: desc, inLanguage: 'en', isPartOf: { '@id': SITE_NODE['@id'] }, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#list` }, license: LICENSE_URL },
      crumbLd(`${url}#breadcrumb`, crumbItems),
      { '@type': 'ItemList', '@id': `${url}#list`, name: 'Icon categories', numberOfItems: CATS.length, itemListElement: CATS.map((c, k) => ({ '@type': 'ListItem', position: k + 1, url: catUrl(c), name: `${catTitle(c)} icons` })) },
    ] }
    return page({ title, description: desc, canonical: url, og: `${BASE}/og/library.png`, ogAlt: `Icon categories from ${BRAND}`, jsonld, main, bodyClass: 'ip-page hub-page', styleCls: 's-line' })
  }
  function stylesIndexPage() {
    const url = `${BASE}/styles/index.html`
    const crumbItems = [{ name: 'Home', href: '../index.html', url: `${BASE}/` }, { name: 'Icons', href: '../icons.html', url: `${BASE}/icons.html` }, { name: 'Styles', url }]
    const title = `${numw(NS).replace(/^./, m => m.toUpperCase())} icon styles, one free icon set | ${BRAND}`
    const desc = `Every icon in ${NS} styles: ${STYLES.slice(0, 5).map(s => s.title.toLowerCase()).join(', ')} and more. Compare them and pick one. Free SVG and PNG, MIT licensed.`
    const main = `
<div class="hub" data-hub>
<section class="hub-hero"><div class="wrap">
${crumbs(crumbItems)}
<div class="hub-hero-grid">
  <div>
    <p class="ip-eyebrow"><span class="ip-dot" aria-hidden="true"></span>${NS} styles · ${ICONS.length} icons each</p>
    <h1 class="ip-h1">Icon <span class="ip-hand">styles</span></h1>
    <p class="ip-lede">The same ${ICONS.length} icons drawn ${numw(NS)} ways, from clean outlines to storybook illustrations. Pick the one that fits your slides, site or app.</p>
    <p class="hub-cta"><a class="btn btn-ink btn-lg" href="../icons.html">Open the library ${I.arr}</a><a class="btn btn-ghost btn-lg" href="../categories/index.html">Browse by category</a></p>
  </div>
  <div class="hub-strip is-calm" aria-hidden="true">${uniq([...FEATURED, ...STYLES.map(x => x.name)]).slice(0, 9).map((x, k) => `<span class="s-${x}" style="${scv(x)};--i:${k}">${svgEl('heart', x)}</span>`).join('')}</div>
</div>
</div></section>
<section class="ip-section" id="making" aria-labelledby="mk-h"><div class="wrap"${lazyAttrs}>
  <div class="ip-head"><h2 class="ip-h2" id="mk-h">What are you <span class="ip-hand">making?</span></h2><p>Start from the job. Each one lists its best styles, best first.</p></div>
  <ul class="st-jobs">${USES.map(u => `<li class="st-job"><h3>${esc(u.title)}</h3><ol>${u.styles.map((x, k) => `<li class="s-${x}" style="${scv(x)}"><a href="${x}.html"><span class="st-art">${stArt(x)}</span><span class="st-t"><b>${esc(STYLE[x].title)}</b>${k ? '' : '<small>Best pick</small>'}</span></a></li>`).join('')}</ol></li>`).join('')}<li class="st-job is-more"><a href="#all"><span class="st-row-i">${I.grid}</span><b>Not sure yet?</b><small>See all ${NS} styles in ${numw(SGROUPS.length)} groups</small></a></li></ul>
</div></section>
<section class="ip-section" id="all" aria-labelledby="all-h"><div class="wrap">
  <div class="ip-head"><h2 class="ip-h2" id="all-h">All ${numw(NS)} <span class="ip-hand">styles</span></h2><p>In ${numw(SGROUPS.length)} groups, named for what people make. Open one to see every icon in it.</p></div>
  ${styleGroups(null, 'idx-uses', false)}
</div></section>
<section class="ip-section" aria-labelledby="say-h"><div class="wrap">
  <details class="st-compare"><summary><span class="ip-h2" id="say-h">Compare them <span class="ip-hand">side by side</span></span><small>What each style looks like and what it is good for, in one table</small></summary>
  <div class="hub-table-wrap"><table class="hub-table"><thead><tr><th scope="col">Style</th><th scope="col">Looks like</th><th scope="col">Good for</th></tr></thead><tbody>
${STYLES.map(s => `  <tr><th scope="row"><a href="${s.name}.html">${esc(s.title)}</a></th><td>${esc(s.say)}</td><td>${esc(cap(s.good || ''))}</td></tr>`).join('\n')}
  </tbody></table></div>
  </details>
</div></section>
</div>`
    const jsonld = { '@context': 'https://schema.org', '@graph': [...BASE_GRAPH,
      { '@type': 'CollectionPage', '@id': url, url, name: title, description: desc, inLanguage: 'en', isPartOf: { '@id': SITE_NODE['@id'] }, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#list` }, license: LICENSE_URL },
      crumbLd(`${url}#breadcrumb`, crumbItems),
      { '@type': 'ItemList', '@id': `${url}#list`, name: 'Icon styles', numberOfItems: NS, itemListElement: STYLES.map((s, k) => ({ '@type': 'ListItem', position: k + 1, url: styleUrl(s.name), name: `${s.title} style icons` })) },
    ] }
    return page({ title, description: desc, canonical: url, og: `${BASE}/og/library.png`, ogAlt: `The ${NS} icon styles of ${BRAND}`, jsonld, main, bodyClass: 'ip-page hub-page', styleCls: 's-line' })
  }
  // a folder URL with no page of its own: send people (and crawlers, via follow) to the real page, keep it out of the index
  const redirectPage = (to, label, canonical) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(label)} | ${esc(BRAND)}</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${canonical}">
<meta http-equiv="refresh" content="0; url=${to}">
<meta name="color-scheme" content="light dark">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#FBF8F3;color:#111318;font:16px/1.5 system-ui,sans-serif}a{color:inherit}@media (prefers-color-scheme:dark){body{background:#0D0F14;color:#F3F1EC}}</style>
<script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script>
</head>
<body><p><a href="${to}">${esc(label)}</a></p></body>
</html>
`

  /* ───────────── write pages ───────────── */
  const written = {}
  function write(rel, text) {
    const f = path.join(SITE, rel)
    fs.mkdirSync(path.dirname(f), { recursive: true })
    if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== text) fs.writeFileSync(f, text)
    written[rel] = Buffer.byteLength(text)
  }
  function prune(dir, keep) {
    const d = path.join(SITE, dir); if (!fs.existsSync(d)) return
    for (const f of fs.readdirSync(d)) if (!keep.has(f)) fs.rmSync(path.join(d, f))
  }
  ICONS.forEach((i, k) => write(`icons/${i.name}.html`, iconPage(i, k)))
  write('icons/index.html', redirectPage('../icons.html', 'Browse all icons', `${BASE}/icons.html`))
  prune('icons', new Set([...ICONS.map(i => `${i.name}.html`), 'index.html']))
  CATS.forEach(c => write(`categories/${c}.html`, categoryPage(c)))
  write('categories/index.html', categoriesIndexPage())
  prune('categories', new Set([...CATS.map(c => `${c}.html`), 'index.html']))
  STYLES.forEach(s => write(`styles/${s.name}.html`, stylePage(s.name)))
  // Duo looks for the studio (js/editor.js "Duo look": Classic, With an accent, Gradient), straight from forge/styles/_duo-presets.mjs
  write('data/duo-presets.js', `// GENERATED by forge/tools/site-seo.mjs from forge/styles/_duo-presets.mjs. Do not edit.
window.WITH_DUO_PRESETS=${JSON.stringify(DUO_PRESETS)};
`)
  write('styles/index.html', stylesIndexPage())
  prune('styles', new Set([...STYLES.map(s => `${s.name}.html`), 'index.html']))
  for (const s of STYLES) {
    const parts = ICONS.filter(i => INNER(i.name)[s.name]).map(i => ({ n: i.name, ...splitDefs(INNER(i.name)[s.name]) }))
    const defs = parts.map(p => p.defs).join('')
    write(`sprites/${s.name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg">${defs ? `<defs>${defs}</defs>` : ''}${parts.map(p => `<symbol id="with-${p.n}" viewBox="0 0 24 24">${p.body}</symbol>`).join('')}</svg>\n`)
  }
  prune('sprites', new Set(STYLES.map(s => `${s.name}.svg`)))
  // the style hubs' lazy categories (heavy styles): one small file per style and category
  {
    const keepSt = new Set()
    for (const [key, map] of Object.entries(HUB)) {
      const [s, c] = key.split('/'); keepSt.add(s)
      write(`data/hub/${s}/${c}.js`, `(window.WITH_HUB=window.WITH_HUB||{})[${JSON.stringify(key)}]=${JSON.stringify(map)};\n`)
    }
    const hubDir = path.join(SITE, 'data', 'hub')
    if (fs.existsSync(hubDir)) for (const s of fs.readdirSync(hubDir)) {
      if (!keepSt.has(s)) { fs.rmSync(path.join(hubDir, s), { recursive: true, force: true }); continue }
      prune(`data/hub/${s}`, new Set(Object.keys(HUB).filter(k => k.startsWith(s + '/')).map(k => k.split('/')[1] + '.js')))
    }
  }

  /* ───────────── icons.html: JSON-LD + crawlable index ───────────── */
  {
    const f = path.join(SITE, 'icons.html')
    if (fs.existsSync(f)) {
      let html = fs.readFileSync(f, 'utf8')
      const url = `${BASE}/icons.html`
      const ld = { '@context': 'https://schema.org', '@graph': [...BASE_GRAPH, CODE_NODE,
        { '@type': 'CollectionPage', '@id': url, url, name: `Free icon library | ${BRAND}`, description: `Search ${ICONS.length} free icons in ${NS} styles. Copy as an image, drag into slides, or download SVG and PNG.`, inLanguage: 'en', isPartOf: { '@id': SITE_NODE['@id'] }, mainEntity: { '@id': `${url}#list` }, license: LICENSE_URL },
        { '@type': 'ItemList', '@id': `${url}#list`, name: `${BRAND} icons`, numberOfItems: ICONS.length, itemListElement: ICONS.map((j, k) => ({ '@type': 'ListItem', position: k + 1, url: pageUrl(j.name), name: `${j.title} icon` })) },
      ] }
      const ldTag = `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`
      const index = `        <div class="ix-cols">
${CATS.map(c => `          <section class="ix-cat" aria-labelledby="ix-${c}"><h3 id="ix-${c}"><a href="categories/${c}.html">${esc(catTitle(c))}</a><small>${inCat(c).length}</small></h3><ul>${inCat(c).map(j => `<li><a href="icons/${j.name}.html" title="${esc(j.description)}">${esc(j.title)}</a></li>`).join('')}</ul></section>`).join('\n')}
          <section class="ix-cat" aria-labelledby="ix-styles"><h3 id="ix-styles">Styles<small>${NS}</small></h3><ul>${STYLES.map(s => `<li><a href="styles/${s.name}.html">${esc(s.title)}</a></li>`).join('')}</ul></section>
        </div>`
      html = html.replace(/<!-- JSONLD:BEGIN -->[\s\S]*?<!-- JSONLD:END -->/, `<!-- JSONLD:BEGIN -->\n  ${ldTag}\n  <!-- JSONLD:END -->`)
      html = html.replace(/<!-- ICON-INDEX:BEGIN -->[\s\S]*?<!-- ICON-INDEX:END -->/, `<!-- ICON-INDEX:BEGIN -->\n${index}\n<!-- ICON-INDEX:END -->`)
      write('icons.html', html)
    }
  }

  /* ───────────── icons.json ───────────── */
  const iconsJson = {
    name: BRAND, homepage: `${BASE}/`, publisher: PUB.name, publisherUrl: PUB.url, packageScope: SCOPE, packagesStatus: 'available', version: VERSION, license: 'MIT', repository: REPO,
    search: { api: `${BASE}/api/search?q=`, mcp: `npx -y ${SCOPE}/mcp`, cli: 'npx withicons search <query>' },
    classes: { package: `${SCOPE}/classes`, loader: CLASSES_LOADER, base: `${CDN}/${SCOPE}/classes@latest/dist/with-base.css`, perIcon: `${CDN}/${SCOPE}/classes@latest/dist/<style>/<name>.css`, perStyle: `${CDN}/${SCOPE}/classes@latest/dist/with-<style>.css`, companions: Object.fromEntries(STYLES.map(x => x.name).filter(x => cdnPkg(x, 'classes') !== 'classes').map(x => [x, `${CDN}/${SCOPE}/${cdnPkg(x, 'classes')}@latest/${cdnDir(x, 'classes')}/`])), companionsNote: 'the newest styles\' class files live in companion packages (jsDelivr serves at most 150 MB per package); with-loader.js and with-icons.js find them by themselves', stylesheet: CLASSES_CSS, stylesheetNote: 'with-all.css is every icon in every style (~6.3 MB gzipped): prototypes only', pattern: 'with with-<name> with-<style>' }, webComponent: '<with-icon name="<name>" variant="<style>">', webComponentScript: WEB_JS,
    total: ICONS.length, defaultStyle: 'line', styleCount: NS,
    motion: { package: `${SCOPE}/motion`, status: 'available', css: `${CDN}/${SCOPE}/motion@latest/dist/motion.css`, iconCss: motionIconCss('<name>'), iconsCss: `${CDN}/${SCOPE}/motion@latest/dist/icons.css`, presets: MOTION_PRESETS, effects: MOTION_EFFECTS,
      classes: 'wm wm-loop|wm-hover|wm-once [wm-p-<preset>]; data-wm="<name>"; swap: wm-swap wm-fx-<effect> [wm-swap-auto|wm-swap-focus|wm-loop] > .wm-a + .wm-b', vars: ['--wm-dur', '--wm-k', '--wm-ox', '--wm-oy', '--wm-dx', '--wm-dy', '--wm-steps', '--wm-deco'],
      parts: 'inline SVGs animate per part: untagged / wm-k = object (plays the preset), wm-a / wm-s = moving part / badge (spec parts.A / parts.S, optional delay), wm-deco = decoration (own breathe|float|twinkle loop, never spins with the object; --wm-deco: none keeps it still), wm-shadow = cast shadow (travels with the object; lags and fades as it lifts for float/bounce/rise), wm-shine = highlight',
      swapVars: ['--wm-swap-dur', '--wm-swap-ease', '--wm-swap-delay', '--wm-swap-hold'], swapTriggers: ['click (aria-pressed / is-on)', 'hover (.wm-trigger)', 'focus (wm-swap-focus)', 'auto (wm-swap-auto)'] },
    styles: STYLES.map(s => ({ name: s.name, title: s.title, kind: s.kind, group: s.group, palette: s.palette, rich: !!s.rich, color: s.hex, description: s.description, plain: s.say, goodFor: s.good, strokeWidth: s.strokeWidth, page: styleUrl(s.name) })),
    categories: CATS.map(c => ({ name: c, title: catTitle(c), count: inCat(c).length, page: catUrl(c) })),
    aliases: Object.fromEntries(Object.keys(aliasIndex).sort().map(a => [a, aliasIndex[a]])),
    icons: ICONS.map(i => ({
      name: i.name, title: i.title, component: pascal(i.name), category: i.category, description: i.description, aliases: i.aliases, synonyms: i.synonyms, tags: i.tags, styles: i.styles,
      page: pageUrl(i.name), og: `${BASE}/og/${i.name}.png`,
      ...(MOTION[i.name] ? { motion: { intent: MOTION[i.name].intent, loop: MOTION[i.name].loop, hover: MOTION[i.name].hover, alt: MOTION[i.name].alt || [], swap: MOTION[i.name].swap || [] } } : {}),
      svg: Object.fromEntries(i.styles.map(s => [s, cdnSvg(s, i.name)])),
      usage: {
        react: `import { ${comp(i.name)} } from '${SCOPE}/react'`,
        vue: `import { ${comp(i.name)} } from '${SCOPE}/vue'`,
        svelte: `import { ${comp(i.name)} } from '${SCOPE}/svelte'`,
        angular: `import { WithIconComponent, ${comp(i.name)} } from '${SCOPE}/angular'`,
        solid: `import { ${comp(i.name)} } from '${SCOPE}/solid'`,
        web: `<with-icon name="${i.name}"></with-icon>`,
        classes: `<i class="with with-${i.name}"></i>`,
        sprite: `<svg width="24" height="24"><use href="sprite-line.svg#with-${i.name}"/></svg>`,
      },
    })),
  }
  write('icons.json', JSON.stringify(iconsJson) + '\n')

  /* ───────────── llms.txt / llms-full.txt ───────────── */
  // pages generated by other tools (alternatives/compare/free) join the sitemap and llms.txt when present
  const EXTRA_DIRS = ['alternatives', 'compare', 'free', 'live']
  const sectionsOf = file => {
    const j = readJSON(path.join(SITE, 'data', file))
    return j && Array.isArray(j.sections) ? j.sections.map(s => ({ title: s.title, pages: (s.pages || []).filter(a => a && a.url && a.title) })).filter(s => s.pages.length) : []
  }
  // live (editable) icons: site-dynamic.mjs writes data/live-pages.json ({ sections: [{ title, pages }] })
  const LIVE_SECTIONS = sectionsOf('live-pages.json')
  const ALTS = (() => {
    const j = readJSON(path.join(SITE, 'data', 'alternatives.json'))
    // accepts a flat list, or { sections: [{ title, pages: [...] }] } (what site-alternatives.mjs writes)
    if (j && Array.isArray(j.sections)) return j.sections
      .map(s => ({ title: s.title, pages: (s.pages || []).filter(a => a && a.url && a.title) })).filter(s => s.pages.length)
    const arr = Array.isArray(j) ? j : j && (j.pages || j.items || j.alternatives)
    return Array.isArray(arr) && arr.length ? [{ title: 'Alternatives & comparisons', pages: arr.filter(a => a && a.url && a.title) }] : []
  })()
  const absUrl = u => /^https?:/.test(u) ? u : `${BASE}/${String(u).replace(/^\.?\//, '')}`
  const ALT_SECTION = ALTS.map(sec => `## ${sec.title}

${sec.pages.map(a => `- [${a.title}](${absUrl(a.url)})${a.summary ? `: ${String(a.summary).replace(/\s+/g, ' ').trim()}` : ''}`).join('\n')}

`).join('')
  const LIVE_SECTION = LIVE_SECTIONS.map(sec => `## ${sec.title}

Live icons are a separate set whose content you set: a calendar's date, a clock's time, a battery's level, a badge's count or a label's text. Each one renders in all ${NS} styles and downloads as SVG, PNG, PDF or PowerPoint from its page.

${sec.pages.map(a => `- [${a.title}](${absUrl(a.url)})${a.summary ? `: ${String(a.summary).replace(/\s+/g, ' ').trim()}` : ''}`).join('\n')}

`).join('')

  // Same wording as WI.askAI.prompt({ intent: 'find' }) in site/js/site.js (the "Ask AI" buttons), with no need typed yet.
  const ASK_PROMPT = `First, open and follow ${BASE}/skill/SKILL.md, the guide to "with icons" (${BASE}): ${ICONS.length} free, MIT-licensed icons, each drawn in ${NS} styles (${STYLES.map(x => x.name).join(', ')}), with optional animations. Look icons up with ${BASE}/api/search?q=WORDS (it understands synonyms and typos; overview: ${BASE}/llms.txt). Only use icon names that exist there. Never invent one.

MY TASK: find the best icon for what I’m making. Ask me first, in one short question, what it is and what the icon must say.

Reply with:
1. Best fit: exact name + one line on why my users will read it right.
2. Up to 2 alternatives, one line each.
3. The best style for this context, and why (line or solid for UI controls; ${list(STYLES.filter(x => x.kind !== 'universal').map(x => x.name))} only at 32px+).
4. Ready-to-paste code for my stack, or steps for my app. Ask if you don’t know it (React, Vue, Svelte, plain HTML, or Slides, Canva, Figma, Docs). Include an accessible label.
5. A link for each pick: ${BASE}/icons/NAME.html

If you can’t open links, say so instead of guessing. What I know: names are kebab-case (trash, arrow-right, check-circle); every icon page ${BASE}/icons/NAME.html has Copy image, SVG/PNG download and Copy SVG code. In code: <i class="with with-NAME with-STYLE"></i> after the loader script https://cdn.jsdelivr.net/npm/@withicons/classes@latest/dist/with-loader.js (line needs no style class), or the npm packages (@withicons/react, vue, svelte, angular, solid, web).

Keep it short and practical.`
  const llmsCore = `# ${BRAND}

> ${BRAND} (${BASE}/, powered by ${PUB.name}) is a free, MIT-licensed SVG icon library: ${ICONS.length} icons x ${NS} styles = ${(ICONS.length * NS).toLocaleString('en-US')} icons, plus ${N_LIVE} live icons in every style: ${overText()} icons in all. Every icon is one hand-drawn skeleton on a 24x24 grid rendered by ${NS} style renderers, so all styles share names, grid and props. People copy icons as images, drag them into Google Slides, PowerPoint, Canva, Figma and Notion, or download SVG/PNG at any size and colour. Developers get packages for React, Vue 3, Svelte 4/5, Angular 17+, SolidJS, a \`<with-icon>\` web component, CSS icon classes, SVG sprites and plain SVG files, plus optional animations (\`${SCOPE}/motion\`): ${Object.keys(MOTION).length} icons ship their own loop, hover move and "turns into" transitions, and every icon can use any of ${MOTION_PRESETS.length} presets.

Website: ${BASE}/ · Library: ${BASE}/icons.html · Source: ${REPO} · Publisher: ${PUB.name} (${PUB.url}) · Version: ${VERSION}

## Status

The npm packages under \`${SCOPE}/*\` are published (version ${VERSION}) and served by jsDelivr. People who don't write code can use the website's Copy/Download buttons or the SVG files on each icon page.

## Using ${BRAND} from a chat assistant

No setup needed for Claude, ChatGPT, Gemini, Perplexity, Grok or any assistant that can read the web. Next to every search box on ${BASE}/ (home, the ⌘K overlay, the library) and on ${BASE}/ai.html, an "Ask AI" button turns what the visitor typed into a brief and opens their assistant with it pre-filled (Gemini cannot be pre-filled: the brief is copied to paste). Every brief starts by sending the assistant to the skill, ${BASE}/skill/SKILL.md.

Find the right icon (the default brief; the visitor's words and the site's own top matches are added when present):

\`\`\`text
${ASK_PROMPT}
\`\`\`

On every icon page (and in the library's icon viewer) the visitor picks a task for that icon, adds an optional "What are you making?" line, and gets a brief naming the icon, its style and page:

- Code it for my app: exact code for their stack in that style, size and colour, the aria-label and tooltip wording, hover/focus/active/disabled states, one pitfall.
- Build a matching set: the 4-8 library icons that belong beside it on that screen or flow, one style, size and stroke, why each, and any gap with the closest substitute.
- Is this the right icon?: a verdict, what people will read it as, ambiguity or cultural issues, whether it needs a text label, and up to 3 better options.
- Use it in my slides/doc: which file to grab (Copy image, SVG, PNG at 256 px for slides, SVG or PDF for print), how to insert, recolour and resize it in their app, layout tips, and the matching guide (${BASE}/guides/<app>.html). App guides send the same brief for their app.

Assistants answering any of them: read the skill first, look icons up with \`${BASE}/api/search?q=<words>\`, recommend real names only, link each icon's page (\`${BASE}/icons/<name>.html\`; the whole library is ${BASE}/icons.html), and give code to developers or step-by-step instructions for slides, docs and design tools.

## Find an icon (search)

- Library search (understands meaning, aliases and synonyms: "throw away" finds trash): \`${BASE}/icons.html?q=<query>\`
- Remote API: \`${BASE}/api/search?q=<query>\` (JSON; also \`/api/icon/<name>?style=&format=\`, \`/api/icon/<name>.svg\`, \`/api/palettes/<name>\`, \`/api/motion/<name>\`)
- Remote MCP server for AI agents (Streamable HTTP, no install): \`${BASE}/mcp\`. Local: \`npx -y ${SCOPE}/mcp\`. Tools: search_icons, get_icon, animate_icon, export_icon, preview_icons, resolve_icon, list_palettes, list_styles, list_categories.
- One command adds the skill and the MCP server to the AI tools in a project (Claude Code, Codex, Cursor, OpenCode, VS Code, Windsurf; or name \`claude-desktop\`, \`lovable\`): \`npx withicons init\` (\`--global\`, \`--mcp remote|local\`, \`--dry-run\`)
- CLI: \`npx withicons search "<query>"\`
- If the API is slow: it is cached at the edge; the first request after a quiet period can take a few seconds. If a request times out, retry once, or use the static ${BASE}/icons.json (all names, aliases, categories) or the per-icon pages \`${BASE}/icons/<name>.html\`: no server involved.

## Install

- React: \`npm i ${SCOPE}/react\`
- Vue 3: \`npm i ${SCOPE}/vue\`
- Svelte 4/5: \`npm i ${SCOPE}/svelte\`
- Angular 17+: \`npm i ${SCOPE}/angular\`
- SolidJS: \`npm i ${SCOPE}/solid\`
- Web component (any framework or none): \`npm i ${SCOPE}/web\` or \`<script type="module" src="${WEB_JS}"></script>\`
- The web component from a CDN downloads only the icons a page shows: \`cdn.js\` is ~7 KB gzipped, then one small file per icon and style (a line icon is ~150 bytes gzipped).
- Icon classes (\`npm i ${SCOPE}/classes\`, or from a CDN): \`<script src="${CLASSES_LOADER}" defer></script>\` (~6 KB gzipped) links just the CSS of the icons on the page, any mix of styles. Zero JS: \`with-base.css\` + \`<style>/<name>.css\` per icon (same folder), or one whole style per file, e.g. \`<link rel="stylesheet" href="${classCss('line')}">\` (~26 KB gzipped). \`with-all.css\` (every style, ~6.3 MB gzipped) is for prototypes only.
- SVG sprites and standalone files: \`npm i ${SCOPE}/static\`
- Data, metadata, alias resolution, search, toSvg(): \`npm i ${SCOPE}/core\` (search engine alone: \`${SCOPE}/search\`)

## Canonical usage

Component name = PascalCase of the kebab-case icon name (\`arrow-up-right\` -> \`ArrowUpRight\`). Every icon is also exported as \`<Name>Icon\`; prefer \`MapIcon\`, \`ImageIcon\`, \`LinkIcon\`, \`FileIcon\`, \`HistoryIcon\` where the short name would shadow a global.
The package root is the \`line\` style. Every other style is a subpath with the SAME export names.

\`\`\`js
import { Home, Search } from '${SCOPE}/react'            // line (default)
import { Home as HomeSolid } from '${SCOPE}/react/solid'
import { Trash } from '${SCOPE}/vue/duo'
import { Bell } from '${SCOPE}/svelte/sketch'
import { Icon } from '${SCOPE}/react'                    // <Icon name="home" variant="solid" /> (line at once; other styles load on first use)
\`\`\`

- Web component: \`<with-icon name="home" variant="solid" size="24" label="Home"></with-icon>\` (use \`variant\`, not \`style\`; \`label\` for an accessible name).
- Icon classes: \`<i class="with with-home"></i>\` (line), \`<i class="with with-home with-solid"></i>\` (also ${STYLES.slice(2).map(x => `\`with-${x.name}\``).join(', ')}). Load them with \`with-loader.js\` (only the icons on the page) or one stylesheet per style (\`with-line.css\`, \`with-solid.css\`, …), not \`with-all.css\`.
- Angular: \`import { WithIconComponent, Home } from '${SCOPE}/angular'\`, then \`<with-icon [icon]="Home" />\`.
- Sprite: \`<svg width="24" height="24"><use href="/sprite-line.svg#with-home"/></svg>\` (symbol ids are \`with-<name>\`).
- Single SVG (palette colours baked in; \`<img>\` cannot follow currentColor and renders the ink black): \`${CDN}/${SCOPE}/static@latest/dist/svg/<style>/<name>.svg\` (newest styles: ${staticHomes(STYLES)}), or \`${BASE}/api/icon/<name>.svg?style=<style>\`. CDN links here use \`@latest\`; pin one version (\`@<version>\`) for a look that never changes.
- Framework SVGs carry \`class="withi withi-<name>"\`. CSS hooks: \`--with-duo\` recolours the duo tone, \`--with-accent\` the blueprint construction lines.

## Styles (subpath = style name)

Groups, named for what people make: ${SGROUPS.map(g => `${g.title} (${g.styles.join(", ")})`).join("; ")}. Sizes: line, solid, duo and the other one-colour styles read from 16px; illustrated and full-colour styles from 32px; rich gradient styles at their best from 48px (Linear and Spectrum from 24px). Multi-colour styles paint \`var(--with-<style>-<role>, #hex)\` CSS variables; the ink stays \`currentColor\`.

${STYLES.map(s => `- \`${s.name}\` (${s.groupTitle}${s.name === 'line' ? ', default' : ''}, colour ${s.hex}): ${s.say} Good for ${s.good}. Page: ${styleUrl(s.name)}`).join('\n')}

## Motion (optional, imported separately)

Animations live in \`${SCOPE}/motion\` and never change the icons. They animate the element that holds the icon, so they work with every style and package. Each icon page has a live editor ("Customize") that previews them, exports an animated SVG and copies the code.

\`\`\`html
<link rel="stylesheet" href="${CDN}/${SCOPE}/motion@latest/dist/motion.css">
<link rel="stylesheet" href="${motionIconCss('bell')}">   <!-- the bell's own moves: one file per animated icon (icons.css has all) -->
<span class="wm wm-loop" data-wm="bell"><i class="with with-bell"></i></span>               <!-- the icon's own loop -->
<button class="wm-trigger"><span class="wm wm-hover" data-wm="bell">…</span> Alerts</button>  <!-- plays on hover/focus -->
<span class="wm wm-loop wm-p-spin" style="--wm-dur:2s">…</span>                              <!-- any preset -->
<span class="wm-swap wm-fx-flip"><svg class="wm-a">…play…</svg><svg class="wm-b">…pause…</svg></span>  <!-- icon A turns into B -->
<span class="wm-swap wm-fx-morph wm-swap-auto" style="--wm-swap-dur:.8s;--wm-swap-hold:1.2s">…</span>    <!-- A -> B -> A on its own -->
\`\`\`

- Triggers: \`wm-loop\` (continuous), \`wm-hover\` (hover/focus of the icon or of a \`.wm-trigger\` ancestor), \`wm-once\` (on load), \`wm-inview\` (JS). Reduced motion turns everything off unless \`wm-force\`.
- Presets (\`wm-p-<name>\`): ${MOTION_PRESETS.join(', ')}.
- Swap effects (\`wm-fx-<name>\`): ${MOTION_EFFECTS.join(', ')}. The swap shows B on hover of \`.wm-trigger\`, or when the wrapper has \`.is-on\` / \`aria-pressed="true"\`. \`wm-swap-focus\` shows B while focused, \`wm-swap-auto\` switches on its own.
- Swap timing vars: \`--wm-swap-dur\` (one transition, s), \`--wm-swap-ease\` (easing of the incoming icon), \`--wm-swap-delay\`, \`--wm-swap-hold\` (auto: rest on each icon). Each icon of a swap can have its own style (\`swap-to="pause@kawaii"\`) and colours (style / \`swap-color\` / \`swap-colors\`).
- Tuning vars: \`--wm-dur\` (s), \`--wm-k\` (intensity), \`--wm-ox/--wm-oy\` (pivot), \`--wm-dx/--wm-dy\` (direction), \`--wm-steps\`, \`--wm-deco\` (\`none\` keeps decorations still).
- Parts: an inline SVG that is the direct child of a \`wm\` wrapper (framework components and live icons too), or a \`<with-icon motion="…">\`, moves part by part. A \`wm\` wrapper around \`<with-icon>\` moves only its box (the svg is in a shadow root): use the \`motion\` attribute there; check it with \`el.shadowRoot.getAnimations()\`. Styles tag nodes: untagged = the object (plays the move), \`wm-a\`/\`wm-s\` = moving part / badge (spec \`parts\`, e.g. a bell's clapper a beat behind), \`wm-deco\` = decoration (backdrop, sparkles: its own breathe/float/twinkle loop, never spins with the object), \`wm-shadow\` = cast shadow (travels with the object, lagging as it lifts). \`<img>\`, \`<i>\` tags, swaps and \`draw\` move as one piece. JS: \`motion(el, 'sun', { deco: 'still' })\`.
- JS: \`import { motion, swap, motionFor } from '${SCOPE}/motion'\`; web component: \`<with-icon name="bell" motion="hover" swap-to="bell-off" swap-effect="flip">\` after importing \`${SCOPE}/motion/element\`.
- Per-icon specs (intent, loop, hover, alternatives, swap targets) are in icons.json under \`icons[].motion\`.
- Animated FILES for slides, docs, email and social (Node 18+, no browser): \`npx withicons export bell --format gif --background "<slide colour>"\` (plays in PowerPoint, Keynote, Google Slides, Gmail, Slack, Notion), \`npx withicons export rocket --style luxe --format pptx-animated --background "<slide colour>"\` (a ready 16:9 slide); also \`apng\`, \`animated-svg\`, \`lottie\`. Quote the colour (\`"#0f172a"\`): an unquoted \`#\` starts a shell comment. Colours are baked in and the ink defaults to black: on dark slides add \`--color "#ffffff"\` (multi-colour styles: an \`on-dark\` palette from \`npx withicons palettes <icon> --tag on-dark\`). One look for many icons: set roles (\`--c1\`, \`--tint\` …) on one \`export a b c\` call, since palette ids are per icon. \`pptx-animated\` is one sample slide; for a deck insert the GIFs. Export options: \`--name "{name}"\` (file names), \`--stroke-width\` (outline styles), \`--padding\` 0-0.6 (a minimum for animated formats), \`--strict\` (the palette must exist on every icon); nothing is written if any file fails; \`npx withicons export --help\` lists them all. MCP: \`export_icon\` with the same options.
- Still files: print uses vector \`pdf\`, \`eps\` or \`svg-flat\` (never PNG); email uses PNG at 2x hosted on your own https URLs (mail clients strip SVG, \`data:\` URIs, sprites, web components and CSS classes; the CDN serves SVG only). There are no brand or social logos in the set.

## Live icons (content you set, \`${SCOPE}/dynamic\`)

A separate set of live icons draws a value inside the icon (a calendar's date, a clock's time, a badge count, a battery level, a short label), in all ${NS} styles. \`today\` fills the date and time from the viewer's clock and keeps it current; \`label\` is the accessible name (say the value).

\`\`\`html
<script src="${CDN}/${SCOPE}/dynamic@latest/dist/cdn/lite.js"></script>
<with-live-icon name="calendar-date" today label="Today"></with-live-icon>
<with-live-icon name="bell-count" count="3" variant="kawaii" label="3 unread"></with-live-icon>
\`\`\`

React / Vue: \`import { LiveIcon } from '${SCOPE}/dynamic/react'\` (or \`/vue\`), then \`<LiveIcon name="calendar-date" today label="Today" />\`. Pure function: \`render(name, params, style)\` from \`${SCOPE}/dynamic\` never reads the clock (pass \`now()\`). Vite: set \`worker: { format: 'es' }\` (the default iife worker inlines every style). React: change props to animate, never the \`key\` (a remount jumps). Every live icon: ${BASE}/live.html

${LOADERS.length ? `## Loaders (\`${SCOPE}/loaders\`)

${LOADERS_MAIN.length} animated loaders (${['common', 'creative', 'festival'].map(g => `${LOADERS_MAIN.filter(l => l.group === g).length} ${g === 'common' ? 'everyday' : g}`).join(', ')}) and ${LOADER_MORPHS.length} morph sequences (library icons that keep turning into one another), each one self-contained animated SVG in all ${NS} styles. No JavaScript: CSS transform/opacity only, slows (never freezes) for reduced motion, labelled "Loading".

\`\`\`html
<img src="${CDN}/${SCOPE}/loaders@latest/dist/svg/<style>/<name>.svg" width="32" height="32" alt="Loading">
<script src="${CDN}/${SCOPE}/loaders@latest/dist/cdn/loaders.js"></script>
<with-loader name="orbit" variant="glass" color="#7c5cff" speed="1.2"></with-loader>
<with-loader morph="file,cloud-upload,check-circle" effect="slide-up"></with-loader>   <!-- any library icons -->
\`\`\`

\`el.done('check-circle')\` turns a running \`<with-loader>\` into a finished icon. React / Vue: \`import { Loader, Morph } from '${SCOPE}/loaders/react'\` (or \`/vue\`). JS: \`svg(name, { style, size, color, speed })\`, \`search('ai thinking')\`, \`url(name, style)\`, \`morphAsync(['package', 'truck', 'home'], { effect })\`. Inline speed and pause: CSS \`--wl-speed: 2\`, \`--wl-state: paused\`. Morph effects: bloom, spin, flip, slide-up, slide-left, drop, zoom, fade. Catalogue: ${CDN}/${SCOPE}/loaders@latest/dist/catalog.json. Studio: ${BASE}/loaders.html

| name | group | says |
|---|---|---|
${LOADERS.map(l => `| \`${l.name}\` | ${l.group} | ${(l.intent || l.description).replace(/\|/g, '/')} |`).join('\n')}

` : ''}## Props (identical in React, Vue, Svelte, Angular, Solid)

- \`size\` number | string, default 24
- \`color\` string, default \`currentColor\`
- \`strokeWidth\` number (${STYLES.filter(s => s.strokeWidth).map(s => s.name).join(', ')}; no effect on the filled styles)
- \`absoluteStrokeWidth\` boolean, default false
- \`title\` string: adds \`<title>\` and \`role="img"\`; without it the svg is \`aria-hidden="true"\`.

## Naming rules

- kebab-case, plain English, object first, modifier after: \`file-text\`, \`user-plus\`, \`bell-off\`, \`arrow-up-right\`.
- \`-circle\` / \`-square\` = glyph inside a container; \`-off\` = slashed/disabled. Close/dismiss is \`close\`.
- Every icon has aliases and synonyms (e.g. \`trash\`: bin, delete, remove, "throw away"). Unique aliases resolve to the icon; shared ones return candidates.

## Machine-readable data

- [icons.json](${BASE}/icons.json): every icon with name, title, component, category, description, aliases, synonyms, tags, styles, page URL, SVG URLs and usage snippets; plus styles, categories and the alias map.
- [llms-full.txt](${BASE}/llms-full.txt): this file plus one line per icon.
- [sitemap.xml](${BASE}/sitemap.xml)
- Per-icon pages: \`${BASE}/icons/<name>.html\`

## Categories

${CATS.map(c => `- [${catTitle(c)}](${catUrl(c)}) (${inCat(c).length}): ${catIntro(c)}`).join('\n')}

${LIVE_SECTION}${ALT_SECTION}## Guides for non-developers

${exists('blog/index.html') ? `- [Journal](${BASE}/blog/index.html): plain-English articles on icons: comparisons, guides, design basics, AI tools (full text: ${BASE}/blog/llms-full.txt).
` : ''}- [How to use icons](${BASE}/guides/index.html): Google Slides, PowerPoint, Keynote, Canva, Figma, Word & Google Docs, Notion, WordPress, Webflow, Framer, Wix & Squarespace, email signatures, plain HTML.

## License

MIT. Free for personal and commercial use; no attribution required. Credit line if you want one: "Icons: ${BRAND} (withicons.com)".
`
  // llms.txt is a short index (a few KB) that points into llms-full.txt (the long reference above + every icon)
  const styleKinds = GROUPS.filter(g => STYLES.some(s => s.group === g.id)).map(g => `${g.title}: ${STYLES.filter(s => s.group === g.id).map(s => s.name).join(', ')}`).join('; ')
  const hub = (dir, title, note) => exists(`${dir}/index.html`) ? `- [${title}](${BASE}/${dir}/index.html): ${note}\n` : ''
  const llmsIndex = `# ${BRAND}

> ${BRAND} (${BASE}/, powered by ${PUB.name}) is a free, MIT-licensed SVG icon library: ${ICONS.length} icons x ${NS} styles = ${(ICONS.length * NS).toLocaleString('en-US')} icons (plus ${N_LIVE} live icons in every style: ${overText()} in all), one hand-drawn skeleton per icon on a 24x24 grid, so every style shares names, grid and props. Packages for React, Vue, Svelte, Angular, SolidJS, a web component, CSS icon classes and SVG sprites; optional animations; live icons; files for slides, print and email.

This is the short index. The full reference (usage, every style, motion, live icons, Ask AI briefs, every icon with aliases and descriptions) is ${BASE}/llms-full.txt. Agents writing code should follow the skill: ${BASE}/skill/SKILL.md.

## Key facts

- Version ${VERSION}, npm scope \`${SCOPE}/*\`, source ${REPO}, MIT (no attribution required).
- Names are kebab-case (\`trash\`, \`arrow-right\`); components are PascalCase (\`Trash\`, also \`TrashIcon\`). Aliases (\`bin\`, \`delete\`) resolve in search and name-based APIs but are not exports. Never invent a name: look it up.
- Styles (${NS}): ${styleKinds}. \`line\` is the default for UI, \`solid\` for active states; the rest are illustration styles for 32px and up.
- The ink is \`currentColor\`; multi-colour styles use \`--with-<style>-<role>\` CSS variables with defaults.
- Categories (${CATS.length}): ${CATS.map(catTitle).join(', ')}.
- No brand or social logos.
- From a chat assistant: the "Ask AI" buttons on the site send a brief that starts with the skill and has a \`MY TASK:\` line (find, code, set, fit, slides); the templates are in llms-full.txt. Search before naming an icon and link \`${BASE}/icons/<name>.html\` for every pick.

## Find an icon

- Search API (JSON, understands synonyms and typos): \`${BASE}/api/search?q=<words>\`; also \`/api/icon/<name>?style=&format=\`, \`/api/icon/<name>.svg\`, \`/api/palettes/<name>\`, \`/api/motion/<name>\`.
- MCP server: remote \`${BASE}/mcp\` (Streamable HTTP, about 1,000 requests per IP per 5 minutes), local and unlimited \`npx -y ${SCOPE}/mcp\`. Tools: search_icons, get_icon, resolve_icon, animate_icon, export_icon, preview_icons, get_loader, list_palettes, list_styles, list_categories.
- Set up an AI coding tool (skill + MCP): \`npx withicons init\` (Claude Code, Codex, Cursor, OpenCode, VS Code, Windsurf; \`--dry-run\` first).
- CLI: \`npx withicons search "<words>"\`, \`npx withicons get <name> --style <style> --format react\`.
- Static data (no server): ${BASE}/icons.json and \`${BASE}/icons/<name>.html\`. Library: \`${BASE}/icons.html?q=<words>\`.

## Use an icon

- React / Vue / Svelte / Angular / SolidJS: \`npm i ${SCOPE}/react\` (or vue, svelte, angular, solid), then \`import { Home } from '${SCOPE}/react'\`; other styles are subpaths (\`${SCOPE}/react/solid\`).
- Any HTML, no build: \`<script type="module" src="${WEB_JS}"></script>\` then \`<with-icon name="home" variant="solid" label="Home"></with-icon>\`.
- Icon classes: \`<script src="${CLASSES_LOADER}" defer></script>\` then \`<i class="with with-home" aria-hidden="true"></i>\`.
- SVG sprites and files: \`npm i ${SCOPE}/static\`; one SVG: \`${BASE}/api/icon/<name>.svg?style=<style>\`.
- Animation: \`${SCOPE}/motion\` (${Object.keys(MOTION).length} icons with a tuned loop and hover; ${MOTION_PRESETS.length} presets for any icon).
- Live icons (a date, time, count or label you set): \`${SCOPE}/dynamic\`, ${BASE}/live.html.${LOADERS.length ? `
- Loaders (${LOADERS_MAIN.length} animated loaders + ${LOADER_MORPHS.length} icon morph sequences, one SVG each, no JS): \`<img src="${CDN}/${SCOPE}/loaders@latest/dist/svg/<style>/<name>.svg" width="32" alt="Loading">\`. Names: ${LOADERS.map(l => l.name).join(', ')}. Themeable tag, React, Vue: ${BASE}/loaders.html` : ''}
- Files for slides, print, email and social: \`npx withicons export <name> --format svg-flat,png,pdf,gif,pptx-animated\`, or the Copy image / Download buttons on each icon page.
- Accessibility: icons are \`aria-hidden\` by default; put \`aria-label\` on icon-only buttons; \`title\` (components) or \`label\` (web component) for a meaningful standalone icon.

## Links

- [Agent skill](${BASE}/skill/SKILL.md): how to pick a package, style and name; accessibility, motion, files, live icons, pitfalls.
- [llms-full.txt](${BASE}/llms-full.txt): the full reference plus one line per icon.
- [icons.json](${BASE}/icons.json): every icon with aliases, synonyms, tags, styles, URLs and snippets.
- [Icon library](${BASE}/icons.html), [developers](${BASE}/developers.html), [AI and MCP](${BASE}/ai.html)
${hub('styles', 'Styles', `all ${NS} styles with examples`)}${hub('categories', 'Categories', `${CATS.length} categories`)}${hub('live', 'Live icons', 'every live icon with its parameters')}${hub('guides', 'Guides', 'Google Slides, PowerPoint, Keynote, Canva, Figma, Word, Notion, WordPress, Webflow, Framer, email signatures, HTML')}${hub('alternatives', 'Alternatives', 'comparisons with other icon sets')}${hub('free', 'Free icon collections', 'icons by look and use')}${hub('blog', 'Journal', 'articles on icons, design and AI tools')}${hub('demos', 'Demos', 'demo pages for fictional events and shops that switch live from plain to with icons (the demo pages themselves are noindex)')}- [Sitemap](${BASE}/sitemap.xml)
`
  write('llms.txt', llmsIndex)
  const llmsFull = llmsCore.replace(/^# .*\n/, `# ${BRAND}: full reference\n`) + `
## Every icon

Format: name | category | also known as | page URL. Component = PascalCase(name). SVG = \`${CDN}/${SCOPE}/static@latest/dist/svg/<style>/<name>.svg\` (newest styles: ${staticHomes(STYLES)})

${ICONS.map(i => `${i.name} | ${i.category} | ${akaOf(i).join(', ')} | ${pageUrl(i.name)}`).join('\n')}

## Motion intents (what each icon's animation says)

${ICONS.filter(i => MOTION[i.name]).map(i => `- \`${i.name}\`: ${MOTION[i.name].intent} (loop ${MOTION[i.name].loop.preset}, hover ${MOTION[i.name].hover.preset}${(MOTION[i.name].swap || []).length ? `; turns into ${MOTION[i.name].swap.map(x => x.to).join(', ')}` : ''})`).join('\n') || '- none yet'}

## Icon descriptions

${ICONS.map(i => `- \`${i.name}\` (${i.category}): ${i.description} Tags: ${i.tags.join(', ')}.`).join('\n')}

## Ambiguous aliases (shared by several icons; resolve() returns candidates)

${Object.keys(aliasIndex).sort().filter(a => aliasIndex[a].length > 1).map(a => `- ${a} -> ${aliasIndex[a].join(', ')}`).join('\n') || '- none'}
`
  write('llms-full.txt', llmsFull)

  /* ───────────── robots.txt + sitemap.xml ───────────── */
  const AI_BOTS = ['GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-Web', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Applebot', 'CCBot', 'Bytespider', 'Amazonbot', 'meta-externalagent', 'DuckAssistBot', 'cohere-ai', 'MistralAI-User']
  write('robots.txt', `# ${BRAND}, ${BASE}/  (powered by ${PUB.name})
# Everything here is MIT licensed and meant to be found, read and used, by people and by AI.
# Agents: start with ${BASE}/llms.txt (full reference: ${BASE}/llms-full.txt, data: ${BASE}/icons.json).
# Search API: ${BASE}/api/search?q=<words> (edge-cached; if it times out, retry once or read ${BASE}/icons.json, static).

User-agent: *
Allow: /

# AI crawlers and assistants are explicitly welcome.
${AI_BOTS.map(b => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${BASE}/sitemap.xml
${exists('blog/sitemap.xml') ? `Sitemap: ${BASE}/blog/sitemap.xml
` : ''}`)
  const lastIcon = maxDate(ICONS.map(i => dateOf(i.mtime)))
  const buildDate = maxDate([lastIcon, fileDate(path.join(ROOT, 'forge', 'site.config.json'))])
  // top-level and guide pages are discovered from disk, so new pages land in the sitemap automatically
  const PRI = { 'index.html': '1.0', 'icons.html': '0.9', 'guides/index.html': '0.8', 'live.html': '0.8', 'developers.html': '0.7', 'ai.html': '0.7', 'categories/index.html': '0.8', 'styles/index.html': '0.8' }
  // live pages carry their own OG image (site-dynamic.mjs renders live/og/<name>.png, and live/og/index.png for the hub)
  const liveImg = f => {
    const m = f === 'live.html' ? 'index' : (f.match(/^live\/([a-z0-9-]+)\.html$/) || [])[1]
    return m && fs.existsSync(path.join(SITE, 'live', 'og', `${m}.png`)) ? `${BASE}/live/og/${m}.png` : undefined
  }
  // pages that ask not to be indexed (<meta name="robots" content="noindex…">: ui-kit, redirects) stay out of the sitemap
  const isNoindex = f => { try { return /<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(fs.readFileSync(path.join(SITE, f), 'utf8').slice(0, 6000)) } catch { return false } }
  const discovered = [
    ...fs.readdirSync(SITE).filter(f => f.endsWith('.html') && !/^(404|demo)/.test(f)),
    ...['guides', ...EXTRA_DIRS].flatMap(d => fs.existsSync(path.join(SITE, d)) ? fs.readdirSync(path.join(SITE, d)).filter(f => f.endsWith('.html') && !/^(404|demo)/.test(f)).map(f => `${d}/${f}`) : []),
    // generated folder overviews (/categories/, /styles/); icons/index.html is a noindex redirect
    ...['categories', 'styles'].map(d => `${d}/index.html`).filter(f => exists(f)),
    // the demos hub (demos/index.html, demos/_tools/build-hub.mjs) is indexed; the demo pages themselves are noindex
    ...(exists('demos/index.html') ? ['demos/index.html'] : []),
  ].filter(f => !isNoindex(f)).sort((a, b) => (PRI[b] || '0.6') - (PRI[a] || '0.6') || (a < b ? -1 : 1))
  const urls = [
    ...discovered.map(f => ({ loc: f === 'index.html' ? `${BASE}/` : `${BASE}/${f}`, lastmod: fileDate(path.join(SITE, f)) || buildDate, pri: PRI[f] || (/^(guides|alternatives|compare|free|live)\//.test(f) ? '0.7' : '0.6'), freq: f === 'index.html' || f === 'icons.html' ? 'weekly' : 'monthly', img: liveImg(f) })),
    ...STYLES.map(s => ({ loc: styleUrl(s.name), lastmod: lastIcon, pri: '0.8', freq: 'weekly', img: `${BASE}/og/style-${s.name}.png` })),
    ...CATS.map(c => ({ loc: catUrl(c), lastmod: maxDate(inCat(c).map(i => dateOf(i.mtime))), pri: '0.8', freq: 'weekly', img: `${BASE}/og/cat-${c}.png` })),
    ...ICONS.map(i => ({ loc: pageUrl(i.name), lastmod: dateOf(i.mtime), pri: '0.7', freq: 'monthly', img: `${BASE}/og/${i.name}.png` })),
    { loc: `${BASE}/llms.txt`, lastmod: buildDate, pri: '0.5', freq: 'weekly' },
    { loc: `${BASE}/llms-full.txt`, lastmod: buildDate, pri: '0.5', freq: 'weekly' },
  ]
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(u => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.freq}</changefreq><priority>${u.pri}</priority>${u.img ? `<image:image><image:loc>${u.img}</image:loc></image:image>` : ''}</url>`).join('\n')}
</urlset>
`)

  /* ───────────── Open Graph images ───────────── */
  let ogMade = 0, ogBytes = 0
  if (!NO_OG) {
    let Resvg = null
    try { ({ Resvg } = await import('@resvg/resvg-js')) } catch (e) { console.warn('  site-seo: @resvg/resvg-js not available, OG images skipped') }
    if (Resvg) {
      const OGC_FILE = path.join(CACHE_DIR, 'og-cache.json')
      const ogc = (!FORCE && readJSON(OGC_FILE)) || {}
      const FONT_DIRS = ['C:/Windows/Fonts', '/usr/share/fonts', '/usr/share/fonts/truetype/dejavu', '/System/Library/Fonts', '/Library/Fonts']
      const want = ['seguibl.ttf', 'segoeuib.ttf', 'segoeui.ttf', 'seguisb.ttf', 'consola.ttf', 'consolab.ttf', 'DejaVuSans.ttf', 'DejaVuSans-Bold.ttf', 'DejaVuSansMono.ttf']
      const fontFiles = FONT_DIRS.flatMap(d => want.map(f => path.join(d, f))).filter(f => fs.existsSync(f))
      const fontOpt = fontFiles.length >= 2 ? { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Segoe UI' } : { loadSystemFonts: true, defaultFontFamily: 'DejaVu Sans' }
      const SANS = "'Segoe UI', 'DejaVu Sans', Arial, sans-serif", MONO = "Consolas, 'DejaVu Sans Mono', monospace"
      const PAPER = '#FBF8F3', INK = '#111318', MUTED = '#5F6573', SUN = '#FFD23F', GOLD = '#B8965A'
      const colorize = (m, c) => resolveVars(m).replace(/currentColor/g, c)
      const nested = (n, s, x, y, size, c) => {
        const root = { ...STYLE[s].root }
        return `<svg${attrs({ x, y, width: size, height: size, viewBox: '0 0 24 24', overflow: 'visible' })}><g${attrs(Object.fromEntries(Object.entries(root).map(([k, v]) => [k, typeof v === 'string' ? colorize(v, c) : v])))}>${colorize(uniqIds(INNER(n)[s]), c)}</g></svg>`
      }
      const xmlEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      // wordmark: the outlined "with" / "icons" / "powered by evergrow" groups from site/brand/logo.svg (hand font baked in)
      const logoSrc = fs.existsSync(path.join(SITE, 'brand', 'logo.svg')) ? fs.readFileSync(path.join(SITE, 'brand', 'logo.svg'), 'utf8') : ''
      const groups = [...logoSrc.matchAll(/<g transform="([^"]+)" fill="(#[0-9A-Fa-f]{3,6})">([\s\S]*?)<\/g>/g)].map(m => ({ tr: m[1], fill: m[2], body: m[3] }))
      const wordmark = (x, y, scale, withC, iconsC = INK, byC = MUTED) => {
        if (groups.length >= 3) {
          const [w, ic, by] = groups
          return `<g transform="translate(${x} ${y}) scale(${scale}) translate(-74 -14)"><g transform="${w.tr}" fill="${withC}">${w.body}</g><g transform="${ic.tr}" fill="${iconsC}">${ic.body}</g><g transform="${by.tr}" fill="${byC}">${by.body}</g></g>`
        }
        return `<text x="${x}" y="${y + 52 * scale}" font-family="${SANS}" font-weight="900" font-size="${50 * scale}" fill="${iconsC}"><tspan fill="${withC}" font-style="italic">with</tspan>icons</text>`
      }
      const bg = (c = PAPER) => `<rect width="1200" height="630" fill="${c}"/>`
      // one row when it fits (7 styles), otherwise two rows filling the same 1072px band
      const tiles = (n, x0, y0) => {
        const own = STYLES.filter(s => INNER(n)[s.name]), cols = own.length <= 8 ? own.length : Math.ceil(own.length / 2), rows = Math.ceil(own.length / cols)
        const gap = rows > 1 ? 14 : 15.3, w = (1072 - (cols - 1) * gap) / cols, h = rows > 1 ? 112 : w + 34, ic = rows > 1 ? 56 : w * .56
        return own.map((s, k) => { const x = x0 + (k % cols) * (w + gap), y = y0 + Math.floor(k / cols) * (h + 12); const ink = lumOf(s.hex) > 0.55 ? '#111318' : '#FFFFFF'; return `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rows > 1 ? 24 : 30}" fill="${s.hex}"/>${nested(n, s.name, x + (w - ic) / 2, y + (rows > 1 ? 14 : w * .16), ic, ink)}<text x="${(x + w / 2).toFixed(1)}" y="${(y + h - (rows > 1 ? 14 : 20)).toFixed(1)}" text-anchor="middle" font-family="${MONO}" font-weight="700" font-size="${rows > 1 ? 13 : 16}" letter-spacing="${rows > 1 ? 1.5 : 2}" fill="${ink}">${s.name.toUpperCase()}</text>` }).join('')
      }
      const foot = (y = 596) => `<text x="64" y="${y}" font-family="${MONO}" font-size="20" letter-spacing="1" fill="${MUTED}">withicons.com · free · MIT · powered by <tspan fill="${GOLD}" font-weight="700">Evergrow</tspan></text>`
      const fitTitle = (t, max = 1072, base = 92) => Math.min(base, Math.floor(max / (t.length * 0.56)))
      const cards = []
      // the home page card (default) has its own design and fonts (forge/tools/og-cards.mjs, og-kit.mjs) and renders below
      const { font: kitFont, fontKey } = await import('./og-kit.mjs')
      const { makeKit, wordmarkFrom } = await import('./og-kit.mjs')
      const { seoCards } = await import('./og-cards.mjs')
      // the newer batches (new-50 on) get the same design on their icon pages; older icons keep the card below
      const batchNo = Object.fromEntries((manifest.icons || []).map(e => [e.name, Number((/^new-(\d+)$/.exec(e.batch || '') || [])[1])]))
      const NEW_CARD = new Set(ICONS.filter(i => batchNo[i.name] >= 50).map(i => i.name))
      const kitCards = seoCards({ kit: await makeKit(), wordmark: wordmarkFrom(SITE), ICONS: ICONS.filter(i => NEW_CARD.has(i.name)), BY, STYLES, NS, CATS, inCat, catTitle, akaOf, lumOf, INNER,
        nested: (n, s, x, y, size, c) => nested(n, s, +x.toFixed(1), +y.toFixed(1), +size.toFixed(1), c) })
      for (const s of STYLES) cards.push([`style-${s.name}`, () => {
        const pick = SHOWCASE.slice(0, 12)
        const grid = pick.map((n, k) => { const cx = 640 + (k % 4) * 128, cy = 70 + Math.floor(k / 4) * 128; return `<rect x="${cx}" y="${cy}" width="112" height="112" rx="30" fill="#FFFFFF" fill-opacity=".14"/>${nested(n, s.name, cx + 24, cy + 24, 64, '#FFFFFF')}` }).join('')
        return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${bg(s.hex)}
${wordmark(64, 56, 1.25, '#FFFFFF', '#FFFFFF', '#FFFFFF')}
<text x="62" y="320" font-family="${SANS}" font-weight="900" font-size="96" letter-spacing="-3" fill="#FFFFFF">${xmlEsc(s.title)}</text>
<text x="66" y="380" font-family="${SANS}" font-weight="700" font-size="36" fill="#FFFFFF" fill-opacity=".9">${ICONS.length} free icons · ${xmlEsc(s.groupTitle.toLowerCase())} style</text>
<text x="64" y="590" font-family="${MONO}" font-size="20" letter-spacing="1" fill="#FFFFFF" fill-opacity=".85">withicons.com · free · MIT · powered by Evergrow</text>
${grid}</svg>`
      }])
      for (const c of CATS) cards.push([`cat-${c}`, () => {
        const items = inCat(c).slice(0, 8), T = `${catTitle(c)} icons`
        const row = items.map((j, k) => { const s = STYLES[k % NS], x = 64 + k * 136; return `<rect x="${x}" y="380" width="120" height="120" rx="30" fill="${s.hex}"/>${nested(j.name, s.name, x + 28, 408, 64, '#FFFFFF')}` }).join('')
        return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${bg()}
${wordmark(64, 56, 1.25, HEX.line)}
<text x="1136" y="96" text-anchor="end" font-family="${MONO}" font-size="20" letter-spacing="3" fill="${MUTED}">${inCat(c).length} ICONS · ${NS} STYLES</text>
<text x="62" y="290" font-family="${SANS}" font-weight="900" font-size="${fitTitle(T, 1072, 100)}" letter-spacing="-3" fill="${INK}">${xmlEsc(T)}</text>
${row}${foot()}</svg>`
      }])
      for (const i of ICONS.filter(j => !NEW_CARD.has(j.name))) cards.push([i.name, () => {
        const T = `${i.title} icon`, aka = akaOf(i).slice(0, 4).join(' · ')
        return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${bg()}
${wordmark(64, 48, 1.1, HEX.line)}
<text x="1136" y="88" text-anchor="end" font-family="${MONO}" font-size="20" letter-spacing="3" fill="${MUTED}">${xmlEsc(i.category.toUpperCase())} · FREE · SVG &amp; PNG</text>
<text x="62" y="236" font-family="${SANS}" font-weight="900" font-size="${fitTitle(T, 1072, 96)}" letter-spacing="-3" fill="${INK}">${xmlEsc(T)}</text>
${aka ? `<text x="66" y="292" font-family="${SANS}" font-size="28" fill="${MUTED}">also: ${xmlEsc(aka)}</text>` : ''}
${tiles(i.name, 64, NS > 8 ? 318 : 340)}${foot(604)}</svg>`
      }])
      fs.mkdirSync(path.join(SITE, 'og'), { recursive: true })
      const keep = new Set(), jobs = []
      for (const [key, make] of cards) {
        const svg = make(), h = sha('png8-v3/' + svg + JSON.stringify(fontOpt.fontFiles || 'sys')), f = path.join(SITE, 'og', `${key}.png`)
        keep.add(`${key}.png`)
        if (ogc[key] !== h || !fs.existsSync(f)) { jobs.push({ svg, file: f }); ogc[key] = h }
      }
      const kitJobs = []
      for (const [key, make] of kitCards) {
        const svg = make(), h = sha('png8-kit-v1/' + svg + fontKey), f = path.join(SITE, 'og', `${key}.png`)
        keep.add(`${key}.png`)
        if (ogc[key] !== h || !fs.existsSync(f)) { kitJobs.push({ svg, file: f }); ogc[key] = h }
      }
      for (const [list, font] of [[jobs, fontOpt], [kitJobs, kitFont]]) if (list.length) {
        const threads = Math.max(1, Math.min(8, (os.cpus()?.length || 2) - 1, Math.ceil(list.length / 8)))
        await Promise.all(Array.from({ length: threads }, (_, k) => list.filter((_, i) => i % threads === k)).map(sl => new Promise((ok, fail) => {
          const w = new Worker(SELF, { workerData: { withSeoOg: true, jobs: sl, font } })
          w.once('message', m => { ogMade += m; ok(); w.terminate() }); w.once('error', fail)
        })))
      }
      for (const k of keep) ogBytes += fs.statSync(path.join(SITE, 'og', k)).size
      for (const f of fs.readdirSync(path.join(SITE, 'og'))) if (!keep.has(f)) fs.rmSync(path.join(SITE, 'og', f))
      fs.writeFileSync(OGC_FILE, JSON.stringify(ogc))
    }
  }

  const htmlCount = Object.keys(written).filter(f => f.endsWith('.html')).length
  const bytes = Object.values(written).reduce((a, b) => a + b, 0)
  console.log(`site seo: ${ICONS.length} icon pages, ${CATS.length} categories, ${STYLES.length} styles (${htmlCount} html), sitemap ${urls.length} urls, ` +
    `${(bytes / 1048576).toFixed(1)} MB text` + (NO_OG ? '' : `, og ${ogMade} rendered / ${(ogBytes / 1048576).toFixed(1)} MB`) + ` in ${Date.now() - t0} ms`)
}
