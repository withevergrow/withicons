// forge/hand/clay/shrimp.mjs — an orange clay shrimp curled into one C: a plump head at the upper right with a pointed
// rostrum, a glossy eye and two long feelers sweeping back over the top, a body of pressed segment bands that narrows
// round the left and tucks under into a three-lobed tail fan at the lower right, small legs along the inner curve.
// The generated drawing broke into fragments; here one tapering ribbon carries the whole body for the clay model
// (_clay-core build), same light as the family.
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

const ORANGE = { c1: '#FF8A4C', tint: '#FFE2CC', shadow: '#6B1E05', c2: '#FFD84A' }
const CX = 11.4, CY = 12, R = 6.3, A0 = -30, A1 = -285
const at = (t, r = R) => { const a = (A0 + (A1 - A0) * t) * Math.PI / 180; return [CX + r * Math.cos(a), CY + r * Math.sin(a)] }
const W = t => 6.2 - 3.6 * t

export default function render(icon) {
  const name = (icon && icon.name) || 'shrimp'
  const spine = Array.from({ length: 61 }, (_, i) => at(i / 60))
  const [hx, hy] = spine[0], [tx, ty] = spine.at(-1)
  const body = unionSets([
    setOf([ribbon(spine, (_, i, t) => W(t)).outer]),
    setOf([ell(hx - 0.2, hy + 0.2, 3.3, 3.1, 20)]),
    setOf([[[hx + 1, hy - 2.4], [hx + 5.4, hy - 2.6], [hx + 2.6, hy - 0.4]]]),   // rostrum
    ...[-46, -12, 22].map(a => { const r = a * Math.PI / 180; return setOf([ell(tx + 2.3 * Math.cos(r), ty + 2.3 * Math.sin(r), 2.2, 1.1, a)]) }),   // tail fan
  ])
  // segment bands: creases across the body
  const bands = [0.22, 0.34, 0.46, 0.58, 0.7, 0.82].map(t => { const w = W(t) * 0.36, [ax, ay] = at(t, R - w), [bx, by] = at(t, R + w), [mx, my] = at(t + 0.012); return { open: [[ax, ay], [mx, my], [bx, by]] } })
  const eye = [disc(hx + 0.6, hy - 0.9, 0.72)]
  const sk = skeleton(name, [pin(...at(0.4), 'K'), pin(hx - 0.4, hy + 0.4, 'K')], [body], [...bands, eye])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // small legs along the inner curve, tucked behind the body
  const legs = [0.12, 0.22, 0.32, 0.42, 0.52].map(t => { const [ax, ay] = at(t, R - W(t) * 0.42), [bx, by] = at(t + 0.03, R - W(t) * 0.42 - 1.6); return `M${ax} ${ay}L${bx} ${by}` }).join('')
  const back = nodes.findIndex(nd => nd[1] && nd[1].class === 'wm-k')
  nodes.splice(back, 0, ['path', { d: T(legs), stroke: col('shadow'), 'stroke-opacity': 0.55, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }])
  // two long feelers sweeping back over the top
  nodes.push(['path', { d: T(`M${hx + 1.4} ${hy - 1.9}C${hx} ${hy - 6.4} ${hx - 6} ${hy - 7.2} ${hx - 11.2} ${hy - 3.4}M${hx + 0.4} ${hy - 2.4}C${hx - 1.6} ${hy - 5.4} ${hx - 5} ${hy - 6} ${hx - 8.6} ${hy - 4.8}`), stroke: col('shadow'), 'stroke-opacity': 0.75, 'stroke-width': 0.42, 'stroke-linecap': 'round', class: 'wm-k' }])
  return nodes.map(nd => recolor(nd, ORANGE))
}
