// forge/hand/clay/ant.mjs — a red clay ant in side view, facing right: three clear body segments (a big round abdomen,
// a small thorax and a round head joined by narrow waists), six slim elbowed legs (the far three set back in shadow),
// a glossy eye and two elbowed antennae (the moving part, wm-a). The generated drawing fused it into a thin-legged blob
// that read as a dog; here each segment is its own lump for the clay model (_clay-core build), same light as the family.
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

const RED = { c1: '#F0505C', tint: '#FFD7DB', shadow: '#5A0B22' }
const NEAR = [
  [[14.4, 13.4], [16.6, 15.8], [18.4, 20]],
  [[13, 13.9], [13.2, 16.7], [12.4, 20]],
  [[11.6, 13.6], [9.8, 16.6], [7.9, 20]],
]
// the far legs: the same legs set back up and to the right, in shadow
const FAR = NEAR.map(l => l.map(([x, y], i) => [x + 1.2, y - (i ? 0.55 : 0.2)]))

export default function render(icon) {
  const name = (icon && icon.name) || 'ant'
  const body = unionSets([
    setOf([ell(5.9, 13.1, 4.6, 3.6, -14)]),           // abdomen
    setOf([ell(10.9, 13, 1.1, 0.78, -10)]),         // petiole (narrow waist)
    setOf([ell(13.2, 12.4, 2.6, 1.8, -14)]),           // thorax
    setOf([ell(15.8, 11.4, 0.95, 0.72, -20)]),          // neck
    setOf([ell(18.3, 10.2, 3, 2.65, -8)]),           // head
    ...NEAR.map(l => roundStrokeSet(l, 1.05)),
  ])
  // pressed bands on the abdomen and a glossy eye
  const cuts = [{ open: [[5.2, 9.8], [5.7, 13.1], [5.4, 16.5]] }, { open: [[3.2, 10.6], [3.5, 13.4], [3.4, 16]] }, [ell(19.5, 9.4, 0.78, 0.86)]]
  const sk = skeleton(name, [pin(5.9, 13.1, 'K'), pin(13.2, 12.4, 'K'), pin(18, 10.4, 'K')], [body], cuts)
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // far legs behind the body
  const back = nodes.findIndex(nd => nd[1] && nd[1].class === 'wm-k')
  nodes.splice(back, 0, ['path', { d: T(FAR.map(l => 'M' + l.map(p => p.join(' ')).join('L')).join('')), stroke: col('shadow'), 'stroke-opacity': 0.7, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }])
  // elbowed antennae
  const ant = 'M19.2 7.9L19.8 4.9L22.4 3.4M17.6 7.8L17.5 4.6L19.5 2.7'
  nodes.push(['path', { d: T(ant), stroke: col('c1'), 'stroke-width': 0.78, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }])
  nodes.push(['path', { d: T(ant), stroke: col('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.78, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }])
  for (const [x, y] of [[22.4, 3.4], [19.5, 2.7]]) { const [cx, cy] = tf(x, y); nodes.push(['path', { d: ellD(cx, cy, 0.5, 0.5), fill: col('c1'), class: 'wm-a' }]) }
  return nodes.map(nd => recolor(nd, RED))
}
