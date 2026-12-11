// forge/hand/clay/hand-coins.mjs — a clay hand offering coins: an open hand in warm skin clay, palm up with the thumb raised,
// over a pink candy cuff, holding a staggered stack of three gold coins whose rims are pressed in as creases and whose
// top face carries a recessed centre. The generated drawing was an orange blob over a yellow hand; the coin rims and
// the open palm make both parts read. Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

// a skeleton in the shape the clay model expects: each part has a centreline d (stroked as a clay tube) and an
// optional exact fill f; closed cutouts become pits / dents, open ones pressed creases
function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// only the fallbacks change: every colour stays a role variable, so palettes still recolour it
function recolor(n, MAP) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-(\w+), #[0-9A-Fa-f]+\)/g, (m, r) => MAP[r] ? `var(--with-clay-${r}, ${MAP[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, MAP))] : [tag, b]
}
const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const poly = pts => 'M' + pts.map(p => p.map(r2).join(' ')).join('L') + 'Z'
const ring = (cx, cy, rx, ry = rx, n = 40, rot = 0) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI, c = Math.cos(rot), s = Math.sin(rot), x = rx * Math.cos(t), y = ry * Math.sin(t); return [cx + x * c - y * s, cy + x * s + y * c] })
const shrink = (pts, k) => { const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; return pts.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]) }

// gold coins (the body), skin hand (the secondary part), a pink cuff (candy)
const COLORS = { c2: '#F2BE96', c3: '#FF7AB6' }
const RX = 4.1, RY = 1.55, TH = 1.55
// three coins, bottom to top: [cx, top-face cy]
const COINS = [[14.6, 11.1], [15.3, 8.95], [14.8, 6.8]]
const coin = ([cx, cy]) => { const top = ring(cx, cy, RX, RY, 36).filter(p => p[1] <= cy), bot = ring(cx, cy + TH, RX, RY, 36).filter(p => p[1] >= cy + TH); return [...bot.sort((a, b) => b[0] - a[0]), ...top.sort((a, b) => a[0] - b[0])] }
// the hand: palm up, fingers out to the right and curling up at the tips, the thumb raised at the left
const HAND = 'M5.6 14.6C6.6 14.3 7.4 13.6 7.9 12.6L8.5 11.5C8.9 10.8 9.9 10.9 10.1 11.7C10.3 12.6 10 13.6 9.6 14.5L9.3 15.4H15.8C17.3 15.4 18.6 14.8 19.6 13.9C20.4 13.2 21.6 13.7 21.4 14.8C21.1 16.6 19.6 18.4 17.6 19.3C16.4 19.8 15.1 20.1 13.8 20.1H5.6Z'
const HAND_C = 'M7.2 16.6H16.4'
const CUFF = poly([[2.6, 13.7], [5.4, 13.7], [5.8, 14.2], [5.8, 20.5], [5.4, 21], [2.6, 21], [2.2, 20.5], [2.2, 14.2]])
const CUFF_C = poly(ring(4, 17.35, 0.3, 1.6, 12))

export default function render(icon) {
  const name = (icon && icon.name) || 'hand-coins'
  const parts = COINS.map(c => ({ d: poly(ring(c[0], c[1] + TH / 2, 1.3, 0.3, 12)), f: poly(coin(c)), plate: 'K' }))
  // rims: where each coin's face meets its edge, and where it sits on the coin below
  const cuts = COINS.map(([cx, cy]) => 'M' + ring(cx, cy, RX - 0.25, RY - 0.1, 36).filter(p => p[1] > cy + 0.05).sort((a, b) => a[0] - b[0]).map(p => p.map(r2).join(' ')).join('L'))
  const nodes = build(skeleton(name, [
    ...parts,
    { d: HAND_C, f: HAND, plate: 'A' },
    { d: CUFF_C, f: CUFF, plate: 'S' },
  ], cuts))
  return nodes && nodes.map(n => recolor(n, COLORS))
}
void ellD; void tf
