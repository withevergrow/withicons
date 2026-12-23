// forge/tools/og-kit.mjs: shared toolkit for the 1200x630 Open Graph cards (site-seo.mjs: site/og/*.png,
// site-dynamic.mjs: site/live/og/*.png).
//
// - Type is the site's own: Bricolage Grotesque (titles), JetBrains Mono (labels), Instrument Serif italic (accents).
//   resvg cannot read woff2, so static TTF instances of the site fonts live in forge/assets/og-fonts (OFL, licences beside them).
// - Every piece of text is MEASURED with resvg before it is placed: fit() shrinks and wraps a title into its box, clip()
//   shortens a line with an ellipsis, so text never runs into the artwork or off the card, whatever the icon or style name.
// - Same input, same bytes: no dates, no randomness.
import fs from 'fs'
import path from 'path'
import { ROOT } from '../lib/load.mjs'

export const W = 1200, H = 630, M = 72                  // canvas and the safe margin (Slack, X, LinkedIn, iMessage crop little)
export const PAPER = '#FBF8F3', INK = '#111318', MUTED = '#5F6573', LINE = '#E9E2D6', SUN = '#FFD23F', GOLD = '#B8965A', BLUE = '#2F5BFF'
export const SANS = "'Bricolage Grotesque', 'DejaVu Sans', sans-serif"
export const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace"
export const SERIF = "'Instrument Serif', serif"

const FONT_DIR = path.join(ROOT, 'forge', 'assets', 'og-fonts')
export const fontFiles = fs.existsSync(FONT_DIR) ? fs.readdirSync(FONT_DIR).filter(f => f.endsWith('.ttf')).sort().map(f => path.join(FONT_DIR, f)) : []
export const font = { fontFiles, loadSystemFonts: fontFiles.length === 0, defaultFontFamily: fontFiles.length ? 'Bricolage Grotesque' : 'DejaVu Sans' }
// part of every cache key: a font change re-renders every card
export const fontKey = fontFiles.map(f => `${path.basename(f)}:${fs.statSync(f).size}`).join(',')

export const xe = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function makeKit() {
  const { Resvg } = await import('@resvg/resvg-js')
  const memo = new Map()
  // advance width of `text` at font-size 100 (ink box; resvg lays it out with the real font)
  const width100 = (text, family, weight, italic) => {
    const k = `${family}|${weight}|${italic ? 1 : 0}|${text}`
    if (memo.has(k)) return memo.get(k)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20000" height="300"><text x="0" y="150" font-family="${family}" font-weight="${weight}"${italic ? ' font-style="italic"' : ''} font-size="100" xml:space="preserve">${xe(text)}</text></svg>`
    const b = text.trim() ? new Resvg(svg, { font }).getBBox() : null
    const w = b ? b.x + b.width : 0
    memo.set(k, w)
    return w
  }
  const measure = (text, { size = 32, family = SANS, weight = 800, italic = false, ls = 0 } = {}) =>
    width100(text, family, weight, italic) * size / 100 + ls * Math.max(0, [...text].length - 1)

  // the largest size (step 2, from max down to min) at which `text` fits maxW in at most maxLines lines (greedy word wrap);
  // at min it still wraps, then clips the last line
  function fit(text, { maxW, max = 96, min = 40, maxLines = 2, family = SANS, weight = 800, ls = s => -s * 0.03, oneLine = 0.8 } = {}) {
    const words = String(text).split(/\s+/).filter(Boolean)
    // one line wins while it can stay at 80% of the largest size or more: a short title never breaks word by word
    for (let size = max; size >= Math.max(min, max * oneLine); size -= 2) {
      const l = typeof ls === 'function' ? ls(size) : ls
      if (measure(String(text), { size, family, weight, ls: l }) <= maxW) return { size, lines: [String(text)], ls: l }
    }
    for (let size = max; size >= min; size -= 2) {
      const o = { size, family, weight, ls: typeof ls === 'function' ? ls(size) : ls }
      const lines = []
      let cur = ''
      let ok = true
      for (const w of words) {
        const t = cur ? `${cur} ${w}` : w
        if (measure(t, o) <= maxW) { cur = t; continue }
        if (!cur || measure(w, o) > maxW) { ok = false; break }
        lines.push(cur); cur = w
      }
      if (ok && cur) lines.push(cur)
      if (ok && lines.length <= maxLines) return { size, lines: balance(words, lines.length, o, maxW) || lines, ls: o.ls }
    }
    const o = { size: min, family, weight, ls: typeof ls === 'function' ? ls(min) : ls }
    return { size: min, lines: [clip(text, maxW, o)], ls: o.ls }
  }
  // the same words in n lines with the shortest longest line (no lone word left on the last line)
  function balance(words, n, o, maxW) {
    if (n < 2) return null
    let best = null, bestW = Infinity
    const rec = (start, left, acc) => {
      if (left === 1) {
        const l = words.slice(start).join(' '), w = measure(l, o)
        if (w > maxW) return
        const worst = Math.max(w, ...acc.map(a => a.w))
        if (worst < bestW) { bestW = worst; best = [...acc.map(a => a.l), l] }
        return
      }
      for (let end = start + 1; end <= words.length - left + 1; end++) {
        const l = words.slice(start, end).join(' '), w = measure(l, o)
        if (w > maxW) break
        rec(end, left - 1, [...acc, { l, w }])
      }
    }
    if (words.length <= 14) rec(0, n, [])
    return best
  }
  // `text` shortened with an ellipsis until it fits maxW
  function clip(text, maxW, o = {}) {
    if (measure(text, o) <= maxW) return text
    let t = String(text)
    while (t.length > 1 && measure(t + '…', o) > maxW) t = t.slice(0, -1).trimEnd()
    return t.replace(/[\s·,;:-]+$/, '') + '…'
  }
  // a list joined by sep, keeping only the items that fit maxW whole
  function fitList(items, maxW, sep, o) {
    const out = []
    for (const it of items) { if (measure([...out, it].join(sep), o) > maxW) break; out.push(it) }
    return out.join(sep)
  }
  const text = (t, { x, y, size, family = SANS, weight = 800, fill = INK, ls = 0, anchor, italic = false, opacity } = {}) =>
    `<text x="${r1(x)}" y="${r1(y)}" font-family="${family}" font-weight="${weight}" font-size="${r1(size)}"${ls ? ` letter-spacing="${r1(ls)}"` : ''}${anchor ? ` text-anchor="${anchor}"` : ''}${italic ? ' font-style="italic"' : ''}${opacity != null ? ` fill-opacity="${opacity}"` : ''} fill="${fill}" xml:space="preserve">${xe(t)}</text>`
  // a fitted title block: returns { svg, bottom } (bottom = baseline of the last line)
  function title(fitted, { x, y, fill = INK, lh = 1.02 }) {
    const svg = fitted.lines.map((l, k) => text(l, { x, y: y + k * fitted.size * lh, size: fitted.size, fill, ls: fitted.ls })).join('')
    return { svg, bottom: y + (fitted.lines.length - 1) * fitted.size * lh }
  }
  // a rounded mono label ("pill"); returns { svg, w }
  function pill(label, { x, y, h = 40, size = 15, fill = '#FFFFFF', stroke = LINE, color = INK, anchor = 'start', pad = 18, weight = 700 } = {}) {
    const w = measure(label, { size, family: MONO, weight, ls: 1.6 }) + pad * 2
    const x0 = anchor === 'end' ? x - w : x
    return { w, svg: `<rect x="${r1(x0)}" y="${r1(y)}" width="${r1(w)}" height="${h}" rx="${h / 2}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.5"` : ''}/>${text(label, { x: x0 + pad, y: y + h / 2 + size * 0.36, size, family: MONO, weight, fill: color, ls: 1.6 })}` }
  }
  // a row of pills from x, left to right, stopping before maxX
  function pills(labels, { x, y, maxX, gap = 10, ...o }) {
    let cx = x, out = ''
    for (const l of labels) {
      const p = pill(l, { ...o, x: cx, y })
      if (cx + p.w > maxX) break
      out += p.svg; cx += p.w + gap
    }
    return out
  }
  // Everything on a finished card that touches something it should not: [] when the card is clean. Boxes are the real ink
  // boxes (resvg), for every line of text, tile, pill, icon and the wordmark. Rules: text stays inside the canvas margin,
  // two texts never touch, and a text is either wholly inside a tile / pill or clear of it and of every icon.
  const inkMemo = new Map()
  const ink = el => {
    if (!inkMemo.has(el)) {
      const b = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${el}</svg>`, { font }).getBBox()
      inkMemo.set(el, b ? [b.x, b.y, b.x + b.width, b.y + b.height] : null)
    }
    return inkMemo.get(el)
  }
  function overlaps(svg) {
    const num = (el, a) => +((el.match(new RegExp(`\\s${a}="(-?[\\d.]+)"`)) || [])[1] || 0)
    const box = el => [num(el, 'x'), num(el, 'y'), num(el, 'x') + num(el, 'width'), num(el, 'y') + num(el, 'height')]
    let body = svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>')).replace(/<defs>[\s\S]*?<\/defs>/, '')
    const icons = [...body.matchAll(/<svg\b[^>]*>/g)].map(m => box(m[0]))
    body = body.replace(/<svg\b[\s\S]*?<\/svg>/g, '')
    const texts = [...body.matchAll(/<text\b[\s\S]*?<\/text>/g)].map(m => ({ t: m[0].replace(/<[^>]+>/g, ''), b: ink(m[0]) })).filter(x => x.b)
    const mark = body.match(/<g transform="translate\([^>]*>[\s\S]*<\/g>(?=<|$)/)
    if (mark) texts.push({ t: '(wordmark)', b: ink(mark[0].replace(/<text\b[\s\S]*?<\/text>|<rect\b[^>]*>/g, '')) })
    const rects = [...body.matchAll(/<rect\b[^>]*>/g)].filter(m => !/filter=/.test(m[0])).map(m => box(m[0])).filter(b => b[2] - b[0] < W)
    const hit = (a, b, gap = 0) => a[0] < b[2] + gap && b[0] < a[2] + gap && a[1] < b[3] + gap && b[1] < a[3] + gap
    const inside = (a, b) => a[0] >= b[0] && a[1] >= b[1] && a[2] <= b[2] && a[3] <= b[3]
    const out = []
    texts.forEach(({ t, b }, i) => {
      if (b[0] < M - 8 || b[2] > W - M + 8 || b[1] < 24 || b[3] > H - 24) out.push(`"${t}" leaves the margin`)
      texts.slice(i + 1).forEach(o => { if (hit(b, o.b, 2)) out.push(`"${t}" touches "${o.t}"`) })
      for (const r of rects) if (hit(b, r) && !inside(b, r)) out.push(`"${t}" crosses a tile edge`)
      for (const r of icons) if (hit(b, r)) out.push(`"${t}" touches an icon`)
    })
    return out
  }
  return { measure, fit, clip, fitList, text, title, pill, pills, overlaps }
}

// the outlined wordmark ("with" / "icons" / "powered by evergrow") from site/brand/logo.svg, hand font baked in.
// Returns (x, y, scale, colours) => svg; y is the top of the "icons" cap height.
export function wordmarkFrom(siteDir) {
  const f = path.join(siteDir, 'brand', 'logo.svg')
  const src = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''
  const groups = [...src.matchAll(/<g transform="([^"]+)" fill="(#[0-9A-Fa-f]{3,6})">([\s\S]*?)<\/g>/g)].map(m => ({ tr: m[1], body: m[3] }))
  return (x, y, scale, { withC = BLUE, iconsC = INK, byC = MUTED, by = true } = {}) => {
    if (groups.length >= 3) {
      const [w, ic, b] = groups
      return `<g transform="translate(${x} ${y}) scale(${scale}) translate(-74 -14)"><g transform="${w.tr}" fill="${withC}">${w.body}</g><g transform="${ic.tr}" fill="${iconsC}">${ic.body}</g>${by ? `<g transform="${b.tr}" fill="${byC}">${b.body}</g>` : ''}</g>`
    }
    return `<text x="${x}" y="${y + 40 * scale}" font-family="${SANS}" font-weight="800" font-size="${46 * scale}" fill="${iconsC}"><tspan fill="${withC}" font-family="${SERIF}" font-style="italic">with</tspan>icons</text>`
  }
}

const r1 = v => Math.round(v * 10) / 10
