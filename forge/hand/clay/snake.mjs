// forge/hand/clay/snake.mjs — a green clay snake in an S curve: a round head on top with a glossy eye and a pink forked
// tongue flicking out to the right, a plump body that swings left, right and back, tapering to a thin tail on the
// ground, with a golden belly stripe running along it. The generated drawing was a lumpy S-shaped mass with no head or
// tail. Body width is drawn as a tapering ribbon for the clay model (_clay-core build), same light as the family.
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
import { ribbon } from '../../kernel/geom.mjs'

const GREEN = { c1: '#45C46E', tint: '#D6F7C9', shadow: '#0B4630', c2: '#FFC53D' }
const SPINE = 'M14.6 8C13.8 10.8 18.9 11.6 19 15.4C19.1 18.9 15.4 20.2 12.6 18.6C10.2 17.2 8.8 15.2 6.2 15.9C4.4 16.4 3.6 18 2.2 18.9'
// drawn at 1:1, then grown 14% about the body's centre to the family's optical size
const G = 1.14, g = d => d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (m, a, b) => `${r2(11.6 + (a - 11.6) * G)} ${r2(13.2 + (b - 13.2) * G)}`)
const W0 = t => t < 0.12 ? 3 + t / 0.12 * 1.2 : t < 0.45 ? 4.2 : 4.2 - (t - 0.45) / 0.55 * 3.7
const W = t => W0(t) * G
const pt = (x, y) => g(`${x} ${y}`).split(' ').map(Number)

export default function render(icon) {
  const name = (icon && icon.name) || 'snake'
  const spine = parsePath(g(SPINE))[0].pts
  const body = unionSets([
    solidOf(ribbon(spine, (_, i, t) => W(t))),
    setOf([disc(spine[0][0], spine[0][1], 1.45)]),
    setOf([ell(...pt(14.4, 5.9), 3.9 * G, 2.9 * G, -6)]),
    setOf([disc(spine.at(-1)[0], spine.at(-1)[1], 0.25)]),
  ])
  const eye = [ell(...pt(15.3, 4.6), 0.74, 0.88)]
  const sk = skeleton(name, [pin(...pt(14.2, 6), 'K'), pin(...pt(18.4, 15.2), 'K')], [body], [eye])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // belly stripe: a narrow golden ribbon on the lower side of the body, under the clay's own shading
  const n = spine.length
  const belly = spine.slice(Math.round(n * 0.08), Math.round(n * 0.9))
  const off = belly.map((p, i) => {
    const q = belly[Math.min(i + 1, belly.length - 1)], o = belly[Math.max(i - 1, 0)]
    const dx = q[0] - o[0], dy = q[1] - o[1], L = Math.hypot(dx, dy) || 1, t = (i + n * 0.08) / n
    const k = W(t) * 0.24
    return [p[0] - dy / L * k, p[1] + dx / L * k]
  })
  const stripe = intersectSets(solidOf(ribbon(off, (_, i, t) => W(0.08 + t * 0.82) * 0.34)), body)
  const face = nodes.findIndex(nd => nd[1] && nd[1].stroke && nd[1].class === 'wm-k')
  nodes.splice(face + 1, 0, ['path', { d: ringD(stripe), fill: col('c2'), 'fill-opacity': 0.9, class: 'wm-k' }])
  // dark scale spots along the back
  for (const f of [0.2, 0.32, 0.45, 0.58, 0.7, 0.82]) {
    const i = Math.round(n * f), p = spine[i], q = spine[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy)
    const k = -W(f) * 0.2, [cx, cy] = tf(p[0] - dy / L * k, p[1] + dx / L * k), a = Math.atan2(dy, dx) * 180 / Math.PI
    nodes.splice(face + 2, 0, ['path', { d: ellD(cx, cy, W(f) * 0.2, W(f) * 0.13, a), fill: col('shadow'), 'fill-opacity': 0.32, class: 'wm-k' }])
  }
  // forked tongue
  nodes.push(['path', { d: T(g('M18.1 6.4L19.7 6.4M19.7 6.4L20.7 5.5M19.7 6.4L20.7 7.3')), stroke: col('c3'), 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }])
  return nodes.map(nd => recolor(nd, GREEN))
}
function solidOf(rb) { return setOf([rb.outer]) }
