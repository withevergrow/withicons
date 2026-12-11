// forge/hand/clay/hand-helping.mjs — a helping hand in clay: a pink open hand reaching in from the left, palm up with its
// thumb along the top and the fingers curling up at the right, and a blue hand reaching down from the upper right with
// its fingers tucked into that palm and its thumb out to the side, both kept inside the canvas. The generated drawing
// was a clipped slug; here each hand is its own clay piece (_clay-core build: K pink, A blue behind), same light.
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

const COL = { c1: '#FF86B4', tint: '#FFE1EE', shadow: '#5E1038', c2: '#5FAEFF' }
const LOW = 'M1.6 12.8H6.8C8.4 12.8 9.8 13.4 10.8 14.2L11.6 14.9H14.4L15.4 15L18.5 12.3A1.75 1.75 0 0 1 21 14.7L17.2 18.8C16.2 19.7 15 20.3 13.6 20.3H1.6Z'
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`
// the upper hand, drawn pointing straight down about its palm, then turned 40deg and set at the upper right
const C = [15.7, 8.9], A = 40 * Math.PI / 180, S = 1.12
const place = ([x, y]) => [r2(C[0] + S * (x * Math.cos(A) - y * Math.sin(A))), r2(C[1] + S * (x * Math.sin(A) + y * Math.cos(A)))]
const placeSet = set => set.map(r => r.map(place))

export default function render(icon) {
  const name = (icon && icon.name) || 'hand-helping'
  const upper = unionSets([
    setOf(rings(rr(-1.9, -7.2, 1.9, -2.8, 0.9))),     // wrist
    setOf(rings(rr(-2.6, -3.6, 2.6, 1.8, 1.6))),      // palm
    ...[[-1.78, 3.9], [-0.6, 4.7], [0.6, 4.9], [1.78, 4.3]].map(([x, y]) => roundStrokeSet([[x, 0.2], [x, y]], 1.2)),   // four fingers
    roundStrokeSet([[-2.2, -1.6], [-4.1, 1.5]], 1.85),  // thumb
  ])
  const lines = [pin(6, 16.6, 'K'), pin(18.6, 14.6, 'K'), pin(...place([0, -1.2]), 'A')]
  const cuts = [
    { open: [[9.6, 18.4], [14.3, 18.4], [15.5, 17.9], [15.9, 16.65], [15.5, 15.4], [14.3, 14.9]] },   // the thumb along the top
    { open: [[3.6, 13.5], [3.6, 19.6]] },                                                         // wrist
  ]
  const sk = skeleton(name, lines, [setOf(rings(LOW)), placeSet(upper)], cuts)
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // finger lines and the cuff line on the upper hand
  const g = [[-1.19, 1.6], [-1.19, 3.6], [0, 1.6], [0, 4.4], [1.19, 1.6], [1.19, 3.8], [-1.9, -4.4], [1.9, -4.4]].map(place)
  nodes.push(['path', { d: T(`M${g[0].join(' ')}L${g[1].join(' ')}M${g[2].join(' ')}L${g[3].join(' ')}M${g[4].join(' ')}L${g[5].join(' ')}M${g[6].join(' ')}L${g[7].join(' ')}`), stroke: col('shadow'), 'stroke-opacity': 0.38, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }])
  return nodes.map(nd => recolor(nd, COL))
}
