// forge/hand/clay/signal-zero.mjs — no signal in clay: the four signal bars at full size (the same footprint as
// signal-high) in a dim, pale lilac-grey clay, with a small pink candy badge carrying a white cross in the empty corner
// above the short bars. The generated drawing shrank to four tiny dots that vanished at 24px. Drawn for the clay model
// (_clay-core build): K bars, an S badge with raised glyph piping, same light as the family.
import { parsePath, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, intersectSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { colorsFor } from '../../styles/_clay-color.mjs'
import { K } from '../../styles/_clay-model.mjs'

const r2 = n => Math.round(n * 100) / 100
// skeleton space -> the clay model's drawing space (scale about the centre, lifted for wall + shadow)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const T = d => d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (m, a, b) => tf(+a, +b).join(' '))
const ringD = R => R.map(r => 'M' + r.map(p => tf(p[0], p[1]).join(' ')).join('L') + 'Z').join('')
const rings = d => parsePath(d).map(s => s.pts)
const disc = (x, y, r) => circle(x, y, r, 0.2)
const ell = (cx, cy, rx, ry, rot = 0) => {
  const c = Math.cos(rot * Math.PI / 180), s = Math.sin(rot * Math.PI / 180)
  return Array.from({ length: 56 }, (_, i) => { const t = i / 56 * 2 * Math.PI, x = rx * Math.cos(t), y = ry * Math.sin(t); return [cx + x * c - y * s, cy + x * s + y * c] })
}
// a tiny closed loop: tells the model which plate a fill belongs to (its tube is a disc hidden inside that fill)
const pin = (x, y, plate = 'K') => ({ pts: [[x, y], [x + 0.04, y], [x, y + 0.04]], closed: true, plate })
const lineOf = (d, plate = 'K') => parsePath(d).map(s => ({ pts: s.pts, closed: s.closed, plate }))
// a skeleton in the shape the clay model reads: lines (plates), fills (region sets), cutouts (closed sets or open lines)
function skeleton(name, lines, fills, cuts = []) {
  return {
    name, paths: [],
    lines: lines.flat().map((l, i) => ({ ...l, pathId: 'p' + i })),
    fills: fills.map(set => ({ set })),
    cutouts: cuts.map(c => ({ subs: c.open ? [{ pts: c.open, closed: false }] : c.map(pts => ({ pts, closed: true })) })),
  }
}
// palettes still set the roles; only the fallback hex of these roles changes
function recolor(n, map) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-([a-z0-9]+), #[0-9A-Fa-f]+\)/g, (m, r) => map[r] ? `var(--with-clay-${r}, ${map[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, map))] : [tag, b]
}

const DIM = { c1: '#B4AFD6', tint: '#F2F0FF', shadow: '#2C2858' }
const rrect = (x0, y0, x1, y1, r) => rings(`M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`)
const BARS = [[4.5, 15.5], [9.5, 11.5], [14.5, 7.5], [19.5, 3.5]]
const B = [5.9, 6.6, 2.55]

export default function render(icon) {
  const name = (icon && icon.name) || 'signal-zero'
  const bars = BARS.map(([x, top]) => setOf(rrect(x - 1.6, top, x + 1.6, 20.5, 1.4)))
  const k = 0.9
  const lines = [
    ...BARS.map(([x, top]) => pin(x, (top + 20.5) / 2, 'K')),
    { pts: disc(B[0], B[1], B[2]), closed: true, plate: 'S' },
    { pts: [[B[0] - k, B[1] - k], [B[0] + k, B[1] + k]], closed: false, plate: 'S' },
    { pts: [[B[0] + k, B[1] - k], [B[0] - k, B[1] + k]], closed: false, plate: 'S' },
  ]
  const sk = skeleton(name, lines, [unionSets(bars)])
  const nodes = build(sk)
  if (!nodes) return nodes
  return nodes.map(nd => recolor(nd, DIM))
}
