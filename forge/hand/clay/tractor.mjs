// forge/hand/clay/tractor.mjs — a red clay farm tractor in side view, facing right: a tall cab with a dark glass window
// over a big gold rear wheel, a long low hood running forward to a small gold front wheel, and an exhaust stack rising
// from the hood. Each wheel sits in an arch cut clear of the body, so cab, hood and wheels stay separate pieces (the
// generated drawing fused them into one lump). Same model and light as the generator (_clay-core build), as on car.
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

const RED = { c1: '#F2524F', tint: '#FFD9D4', shadow: '#5E0F1E', c2: '#FFC53D' }
const RW = [6.9, 16.3, 4.9], FW = [18.7, 18.6, 2.6]
const rrect = (x0, y0, x1, y1, r) => rings(`M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`)
const WINDOW = [[5.7, 4.5], [10.2, 4.5], [10.2, 9.9], [5.7, 9.9]]

export default function render(icon) {
  const name = (icon && icon.name) || 'tractor'
  const body = unionSets([
    setOf(rrect(3.6, 2.6, 12.2, 13.2, 1.6)),        // cab
    setOf(rrect(10.5, 9, 21.6, 15.6, 1.9)),          // hood
    setOf(rrect(14.9, 3.6, 16.5, 10, 0.7)),          // exhaust stack
  ])
  const sk = skeleton(name,
    [pin(8, 11.6, 'K'), pin(16.5, 12.4, 'K'), pin(RW[0], RW[1], 'A'), pin(FW[0], FW[1], 'A')],
    [body, setOf([disc(RW[0], RW[1], RW[2])]), setOf([disc(FW[0], FW[1], FW[2])])],
    [[disc(RW[0], RW[1], RW[2] + 1.15)], [disc(FW[0], FW[1], FW[2] + 1.05)], [WINDOW]])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // tinted glass in the window, a pale lit corner
  nodes.push(['path', { d: ringD([[[6.05, 4.85], [9.85, 4.85], [9.85, 9.55], [6.05, 9.55]]]), fill: col('shadow'), 'fill-opacity': 0.62, class: 'wm-k' }])
  nodes.push(['path', { d: ringD([[[6.5, 5.3], [8.3, 5.3], [6.5, 7.6]]]), fill: col('shine'), 'fill-opacity': 0.45, class: 'wm-shine' }])
  // hubs: a red cap in each gold wheel, with a dark dimple
  for (const [x, y, r] of [RW, FW]) {
    const [cx, cy] = tf(x, y), k = K.SCALE, h = r * 0.48
    nodes.push(['path', { d: ellD(cx + 0.12, cy + 0.16, h * k, h * k), fill: col('shadow'), 'fill-opacity': 0.3, class: 'wm-a' }])
    nodes.push(['path', { d: ellD(cx, cy, h * k, h * k), fill: col('c1'), class: 'wm-a' }])
    nodes.push(['path', { d: ellD(cx - h * 0.3, cy - h * 0.32, h * 0.4, h * 0.26, -40), fill: col('shine'), 'fill-opacity': 0.7, class: 'wm-shine' }])
    nodes.push(['path', { d: ellD(cx + 0.05, cy + 0.06, h * 0.32, h * 0.32), fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-a' }])
  }
  return nodes.map(n => recolor(n, RED))
}
