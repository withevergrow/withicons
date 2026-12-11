// forge/hand/clay/tickets-plane.mjs — a sky-blue clay boarding pass: a plump ticket with a round notch bitten out of
// each side and a perforated row of dimples that splits off the stub, and a pink candy plane (top view, climbing to the
// upper right) pressed into the main part. The generated drawing smeared the plane into a jagged blob on a plain slab;
// here the ticket shape and the plane silhouette are drawn for the clay model (_clay-core build), same light and wall.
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

const SKY = { c1: '#4EA8FF', tint: '#DCEEFF', shadow: '#0E2D70', c3: '#FF5C97' }
// a plane pointing up (local units), mirrored, then turned to climb to the upper right
const HALF = [[0, -4.4], [0.42, -4.1], [0.85, -3.2], [0.85, -1.15], [4.5, 0.85], [4.5, 1.85], [0.85, 0.95], [0.85, 2.75], [2.1, 3.7], [2.1, 4.4], [0, 3.95]]
function plane(cx, cy, k, deg) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const pts = [...HALF, ...HALF.slice(1, -1).reverse().map(([x, y]) => [-x, y])]
  return pts.map(([x, y]) => [cx + (x * c - y * s) * k, cy + (x * s + y * c) * k])
}
const rrect = (x0, y0, x1, y1, r) => rings(`M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`)

export default function render(icon) {
  const name = (icon && icon.name) || 'tickets-plane'
  const ticket = setOf(rrect(1.6, 4.4, 22.4, 19.6, 2.4))
  const PX = 9.2, PY = 12
  const sk = skeleton(name,
    [pin(12, 12, 'K'), pin(PX, PY, 'S')],
    [ticket, setOf([plane(PX, PY, 1.1, 45)])],
    [[disc(1.6, 12, 2.1)], [disc(22.4, 12, 2.1)], ...[7.4, 10.45, 13.55, 16.6].map(y => [disc(16.4, y, 0.62)])])
  const nodes = build(sk)
  if (!nodes) return nodes
  return nodes.map(n => recolor(n, SKY))
}
