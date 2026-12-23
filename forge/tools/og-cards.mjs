// forge/tools/og-cards.mjs: the home page's Open Graph card (site/og/default.png, 1200x630), drawn as SVG and rendered by
// site-seo.mjs, and the same design for every icon page, style and category.
//
// One layout for every card: a text column on the left (wordmark, label, fitted title, details) and an artwork panel on
// the right (a hero tile plus a grid of tiles). The column is 520px wide and every line in it is measured (og-kit.mjs),
// so titles shrink or wrap instead of running into the artwork, and nothing is cut off at the edge.
import { W, H, M, PAPER, INK, MUTED, LINE, SUN, GOLD, SANS, MONO, xe } from './og-kit.mjs'

const COL = 520                       // text column: x = M .. M + COL
const AX = 640, AW = W - M - AX       // artwork panel: x = 640 .. 1128 (488 px), y = M .. H - M (486 px)
const AY = M, AH = H - 2 * M

// the parts every card shares (also used by the live icon cards in site-dynamic.mjs): the svg start, the measured text
// column and the footer line
export function layout(kit, wordmark) {
  const svgOpen = (bg = PAPER) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><filter id="og-sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter></defs><rect width="${W}" height="${H}" fill="${bg}"/>`
  // the left column: wordmark, label, title, a line under it, then pills; returns svg
  const column = ({ label, title, sub, chips, color = INK, muted = MUTED, chipFill = '#FFFFFF', chipStroke = LINE, chipColor = INK, mark = {}, underline = false, max = 92, maxLines = 2 }) => {
    let out = wordmark(M, M - 4, 0.96, mark)
    const t = kit.fit(title, { maxW: COL, max, min: 44, maxLines })
    const lh = 1.04
    const block = t.lines.length * t.size * lh
    // the title block sits centred between the wordmark (ends ~y 150) and the pills (y 470), label above it
    const labelH = label ? 44 : 0, subH = sub ? 52 : 0
    const top = 166 + Math.max(0, (300 - (labelH + block + subH)) / 2)
    if (label) out += kit.pill(label, { x: M, y: top, h: 32, size: 13, fill: chipFill, stroke: chipStroke, color: chipColor, pad: 14 }).svg
    const y1 = top + labelH + t.size * 0.86
    const tt = kit.title(t, { x: M - 3, y: y1, fill: color, lh })
    out += tt.svg
    if (underline) {
      const last = t.lines[t.lines.length - 1], wl = kit.measure(last, { size: t.size, ls: t.ls })
      out += `<rect x="${M - 2}" y="${tt.bottom + t.size * 0.16}" width="${Math.min(COL, wl + 4)}" height="${Math.max(8, t.size * 0.13)}" rx="${Math.max(4, t.size * 0.065)}" fill="${SUN}"/>`
    }
    if (sub) {
      const o = { size: 26, weight: 500 }
      out += kit.text(kit.clip(sub, COL, o), { x: M, y: tt.bottom + (underline ? 66 : 50), size: 26, weight: 500, fill: muted })
    }
    if (chips && chips.length) out += kit.pills(chips, { x: M, y: 478, maxX: M + COL, h: 38, size: 14, fill: chipFill, stroke: chipStroke, color: chipColor, pad: 16 })
    return out
  }
  const foot = (fill = MUTED, gold = GOLD) => kit.text('withicons.com', { x: M, y: H - 44, size: 18, family: MONO, weight: 700, fill, ls: 1 }) +
    `<text x="${M + kit.measure('withicons.com', { size: 18, family: MONO, weight: 700, ls: 1 }) + 14}" y="${H - 44}" font-family="${MONO}" font-weight="500" font-size="18" letter-spacing="1" fill="${fill}" xml:space="preserve">· free forever · powered by <tspan fill="${gold}" font-weight="700">Evergrow</tspan></text>`
  return { svgOpen, column, foot }
}
export const PANEL = { x: AX, y: AY, w: AW, h: AH }

// d: { kit, wordmark, ICONS, BY, STYLES, NS, CATS, inCat, catTitle, akaOf, nested, lumOf, countLabel }
export function seoCards(d) {
  const { kit, wordmark, ICONS, BY, STYLES, NS, CATS, inCat, catTitle, akaOf, nested, lumOf } = d
  const S = Object.fromEntries(STYLES.map(s => [s.name, s]))
  const has = (n, s) => !!(S[s] && BY[n] && d.INNER(n)[s])
  const nIcons = ICONS.length.toLocaleString('en-US')
  const { svgOpen, column, foot } = layout(kit, wordmark)

  // one tile: a mono style sits on its own colour (white or ink drawing), a multi-colour style on white with a hairline
  const tile = (n, s, x, y, w, { r = Math.round(w * 0.24), on, glass = false } = {}) => {
    const st = S[s]
    const ink = st.palette ? INK : (lumOf(st.hex) > 0.55 ? INK : '#FFFFFF')
    const back = glass ? `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${r}" fill="#FFFFFF" fill-opacity=".16"/>`
      : st.palette ? `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${r}" fill="#FFFFFF" stroke="${LINE}" stroke-width="1.5"/>`
        : `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${r}" fill="${st.hex}"/>`
    const ic = w * 0.56
    return back + nested(n, s, x + (w - ic) / 2, y + (w - ic) / 2, ic, glass ? on : ink)
  }
  // the hero: a big white tile with a soft shadow, the icon at 62%
  const hero = (n, s, x, y, w, { label } = {}) => {
    const r = Math.round(w * 0.2), ic = w * 0.62
    return `<rect x="${x + 6}" y="${y + 18}" width="${w - 12}" height="${w - 12}" rx="${r}" fill="#3A2F1C" fill-opacity=".16" filter="url(#og-sh)"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${r}" fill="#FFFFFF" stroke="${LINE}" stroke-width="1.5"/>` +
      nested(n, s, x + (w - ic) / 2, y + (w - ic) / 2 - (label ? 10 : 0), ic, INK) +
      (label ? kit.text(label, { x: x + w / 2, y: y + w - 22, size: 14, family: MONO, weight: 700, fill: MUTED, ls: 2.4, anchor: 'middle' }) : '')
  }
  // a 4x4 panel: the hero over the top-left 2x2, twelve tiles around it. items: [[icon, style], ...] (13: hero first)
  const mosaic = (items, heroLabel) => {
    const gap = 16, c = (AW - 3 * gap) / 4, hw = 2 * c + gap
    const oy = AY + (AH - (4 * c + 3 * gap)) / 2
    const cells = []
    for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) if (!(row < 2 && col < 2)) cells.push([AX + col * (c + gap), oy + row * (c + gap)])
    const [h, ...rest] = items
    return hero(h[0], h[1], AX, oy, hw, { label: heroLabel }) + rest.slice(0, 12).map(([n, s], k) => tile(n, s, cells[k][0], cells[k][1], c)).join('')
  }
  // a grid of `cols` x `rows` tiles centred in the panel
  const grid = (items, cols, rows, o = {}) => {
    const gap = 16, c = (AW - (cols - 1) * gap) / cols, oy = AY + (AH - (rows * c + (rows - 1) * gap)) / 2
    return items.slice(0, cols * rows).map(([n, s], k) => tile(n, s, AX + (k % cols) * (c + gap), oy + Math.floor(k / cols) * (c + gap), c, o)).join('')
  }

  // the style that best shows an icon big: soft 3D, then other rich styles, then line
  const heroStyle = n => ['soft3d', 'clay', 'glass', 'liquid', 'luxe', 'skeuo', 'line'].find(s => has(n, s)) || STYLES.find(s => has(n, s.name))?.name
  // twelve contrasting styles for the small tiles
  const MIX = ['line', 'solid', 'duo', 'sticker', 'pixel', 'kawaii', 'bauhaus', 'sketch', 'chrome', 'retro', 'brutal', 'glass', 'gloss', 'luxe', 'pastel', 'blueprint', 'anime', 'clay', 'dock', 'engrave']
  const mixFor = (n, not) => MIX.filter(s => s !== not && has(n, s)).slice(0, 12)

  const cards = []
  // home, the library, loaders and every content page (they all share og/default.png)
  cards.push(['default', () => {
    const icons = ['home', 'heart', 'bell', 'camera', 'star', 'search', 'calendar', 'trash', 'mail', 'settings', 'palette', 'gift', 'sun', 'music', 'cloud'].filter(n => BY[n])
    const items = [['rocket', heroStyle('rocket')], ...icons.slice(0, 12).map((n, k) => [n, MIX.filter(s => has(n, s))[k % 12] || 'line'])].filter(([n, s]) => BY[n] && s)
    return svgOpen() + column({ title: 'Free icons for slides, docs & sites', max: 76, maxLines: 2, underline: true, sub: `${nIcons} icons · ${NS} styles · click to copy`, chips: ['SVG', 'PNG', 'REACT', 'FIGMA', 'MIT'] }) +
      mosaic(items, 'SOFT 3D') + foot() + '</svg>'
  }])
  // one card per icon page
  for (const i of ICONS) cards.push([i.name, () => {
    const hs = heroStyle(i.name), mix = mixFor(i.name, hs)
    const aka = akaOf(i)
    const sub = aka.length ? `also ${kit.fitList(aka, COL - 70, ', ', { size: 26, weight: 500 })}` : `${NS} styles · SVG & PNG`
    return svgOpen() + column({ label: i.category.toUpperCase(), title: `${i.title} icon`, max: 92, maxLines: 2, sub, chips: [`${i.styles ? i.styles.length : NS} STYLES`, 'SVG', 'PNG', 'FREE'] }) +
      mosaic([[i.name, hs], ...mix.map(s => [i.name, s])], S[hs].title.toUpperCase()) + foot() + '</svg>'
  }])
  // one card per style: the style's own colour, nine of its icons on the right
  const NINE = ['home', 'heart', 'bell', 'camera', 'star', 'search', 'calendar', 'rocket', 'gift']
  for (const s of STYLES) cards.push([`style-${s.name}`, () => {
    // white text only where it keeps 3:1 contrast
    const dark = lumOf(s.hex) <= 0.3, on = dark ? '#FFFFFF' : INK, white = '#FFFFFF'
    const items = NINE.filter(n => has(n, s.name)).map(n => [n, s.name])
    return svgOpen(s.hex) + column({ label: s.groupTitle.toUpperCase(), title: `${s.title} icons`, sub: `${nIcons} free icons in this style`, chips: ['SVG', 'PNG', 'REACT', 'MIT'], color: on, muted: on,
      chipFill: 'none', chipStroke: on, chipColor: on, mark: dark ? { withC: white, iconsC: white, byC: white } : { withC: INK, iconsC: INK, byC: INK } }) +
      grid(items, 3, 3, { glass: !S[s.name].palette, on }) + foot(on, on) + '</svg>'
  }])
  // one card per category: nine of its icons in the showcase style
  for (const c of CATS) cards.push([`cat-${c}`, () => {
    const all = inCat(c), items = all.slice(0, 9).map(i => [i.name, heroStyle(i.name)])
    return svgOpen() + column({ label: 'CATEGORY', title: `${catTitle(c)} icons`, sub: `${all.length} icons · ${NS} styles`, chips: ['SVG', 'PNG', 'REACT', 'MIT'] }) +
      grid(items, 3, Math.ceil(Math.min(9, items.length) / 3)) + foot() + '</svg>'
  }])
  return cards
}
