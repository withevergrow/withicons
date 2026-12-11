// forge/hand/clay/hockey.mjs — an ice hockey stick and puck in clay: a sturdy wooden stick whose shaft runs down from the
// upper right to a broad, slightly angled blade lying on the ice (a dark tape wrap on the blade and the grip), and a
// dark puck sitting on the ice just beside the heel (the moving part, wm-a). The generated stick was a thin awkward L
// with a loose orange blob; drawn for the clay model (_clay-core build), same light as the family.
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

const WOOD = { c1: '#E0A465', tint: '#FCEBD6', shadow: '#4A230C', c2: '#3E3956' }
const TOP = [18, 2.8], HEEL = [10.4, 17.4]
const BLADE = 'M11.6 16.4C11.8 18.3 11.4 20 9.8 20.4H3.6C2.4 20.4 1.8 19.4 2.2 18.4C2.5 17.6 3.2 17.3 4 17.3H8.6C9.6 17.3 10.4 16.9 10.9 16.2Z'
const PUCK = [16.6, 19.2, 2.7, 1.5]

export default function render(icon) {
  const name = (icon && icon.name) || 'hockey'
  const n = 24, shaft = Array.from({ length: n + 1 }, (_, i) => [TOP[0] + (HEEL[0] - TOP[0]) * i / n, TOP[1] + (HEEL[1] - TOP[1]) * i / n])
  const stick = unionSets([
    setOf([ribbon(shaft, () => 2.7).outer]),
    setOf([disc(TOP[0], TOP[1], 1.6)]),
    setOf(rings(BLADE)),
  ])
  const sk = skeleton(name,
    [pin(TOP[0], TOP[1], 'K'), pin(6.4, 18.8, 'K'), pin(PUCK[0], PUCK[1], 'A')],
    [stick, setOf([ell(PUCK[0], PUCK[1], PUCK[2], PUCK[3])])])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // tape: a dark wrap on the blade and on the grip end, under the clay shading
  const face = nodes.findIndex(nd => nd[1] && nd[1].stroke && nd[1].class === 'wm-k')
  const tape = unionSets([
    intersectSets(setOf(rings('M4.4 16H8.4V21.4H4.4Z')), stick),
    intersectSets(setOf([ribbon(shaft.slice(0, 5), () => 3).outer, disc(TOP[0], TOP[1], 2)]), stick),
  ])
  nodes.splice(face + 1, 0, ['path', { d: ringD(tape), fill: col('c2'), 'fill-opacity': 0.82, class: 'wm-k' }])
  // the puck's lit top face and rim line
  const [cx, cy] = tf(PUCK[0], PUCK[1] - 0.35)
  nodes.push(['path', { d: ellD(cx, cy, PUCK[2] * K.SCALE * 0.8, PUCK[3] * K.SCALE * 0.5), fill: col('tint'), 'fill-opacity': 0.28, class: 'wm-a' }])
  return nodes.map(nd => recolor(nd, WOOD))
}
