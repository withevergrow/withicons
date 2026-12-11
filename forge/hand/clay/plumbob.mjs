// forge/hand/clay/plumbob.mjs — a floating green clay crystal: a tall slim double pyramid (the upper point taller), seen
// slightly turned, with a lime-lit left facet, a deep green right facet split by a soft centre ridge and a girdle where
// the halves meet, two small sparkles beside it. Run through the clay light (_clay-core build) so it keeps the family's
// wall, glow, lip, specular and ground shadow; the facets are laid on the face under the clay's own shading.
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

const TOP = [12, 1], BOT = [12, 23], L = [5.2, 13.3], R = [18.8, 13.1], F = [10.8, 15]
const GREEN = { c1: '#33C46A', tint: '#D9FBC4', shadow: '#0B4A2A', accent: '#C2F55E', c2: '#7FE07A' }

export default function render(icon) {
  const name = (icon && icon.name) || 'plumbob'
  const raw = setOf([[TOP, R, BOT, L]])
  const gem = dilate(erode(raw, 0.55), 0.45)      // soft clay corners, the points kept slim
  const sk = skeleton(name, [pin(11.6, 11, 'K')], [gem])
  let nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  const clip = ring => intersectSets(setOf([ring]), gem)
  // facets, under the clay shading: lit lime upper-left, darker right, deepest lower-right
  const facets = [
    ['path', { d: ringD(clip([TOP, F, L])), fill: col('accent'), 'fill-opacity': 0.62, class: 'wm-k' }],
    ['path', { d: ringD(clip([TOP, R, F])), fill: col('shadow'), 'fill-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: ringD(clip([L, F, BOT])), fill: col('c2'), 'fill-opacity': 0.28, class: 'wm-k' }],
    ['path', { d: ringD(clip([F, R, BOT])), fill: col('shadow'), 'fill-opacity': 0.4, class: 'wm-k' }],
  ]
  const face = nodes.findIndex(n => n[1] && n[1].stroke && n[1].class === 'wm-k')
  nodes.splice(face + 1, 0, ...facets)
  // ridge and girdle: thin lit edges
  nodes.push(['path', { d: T(`M${TOP[0]} ${TOP[1] + 1.2}L${F[0]} ${F[1]}L${BOT[0]} ${BOT[1] - 1}`), stroke: col('shine'), 'stroke-opacity': 0.55, 'stroke-width': 0.32, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shine' }])
  nodes.push(['path', { d: T(`M${L[0] + 0.7} ${L[1] + 0.15}L${F[0]} ${F[1]}`), stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.32, 'stroke-linecap': 'round', class: 'wm-shine' }])
  nodes.push(['path', { d: T(`M${F[0]} ${F[1]}L${R[0] - 0.7} ${R[1] + 0.1}`), stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.32, 'stroke-linecap': 'round', class: 'wm-k' }])
  // sparkles
  const star = (x, y, r) => T(`M${x} ${y - r}Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z`)
  nodes.push(['path', { d: star(20.4, 4.6, 1.7), fill: col('accent'), class: 'wm-deco' }])
  nodes.push(['path', { d: star(4, 6.6, 1.05), fill: col('c1'), class: 'wm-deco' }])
  return nodes.map(n => recolor(n, GREEN))
}
