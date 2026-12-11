// forge/hand/clay/kayak.mjs — an orange clay kayak seen from above: a long hull pointed at both ends with a pressed
// ridge running fore and aft and a dark oval cockpit in the middle, and a blue double-bladed paddle laid across the deck
// behind the cockpit, its two spoon blades clear of the hull on both sides (the moving part, wm-a). The generated drawing
// read as a crossed-out leaf. Hull and paddle are each run through the clay model (_clay-core build) and stacked, so the
// paddle lies on the deck with its own wall and light.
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

const HULL_C = { c1: '#FF8B42', tint: '#FFC497', shadow: '#6B1E05', c2: '#4EA8FF' }
const HULL = 'M0.9 12.4C3 10.1 7 8.8 12 8.8C17 8.8 21 10.1 23.1 12.4C21 14.7 17 16 12 16C7 16 3 14.7 0.9 12.4Z'
const PA = [16.6, 2], PB = [12.8, 22.4]

function paddle(name) {
  const n = 24, shaft = Array.from({ length: n + 1 }, (_, i) => [PA[0] + (PB[0] - PA[0]) * i / n, PA[1] + (PB[1] - PA[1]) * i / n])
  const a = Math.atan2(PB[1] - PA[1], PB[0] - PA[0]) * 180 / Math.PI
  const u = [(PB[0] - PA[0]) / Math.hypot(PB[0] - PA[0], PB[1] - PA[1]), (PB[1] - PA[1]) / Math.hypot(PB[0] - PA[0], PB[1] - PA[1])]
  const b1 = [PA[0] + u[0] * 2.2, PA[1] + u[1] * 2.2], b2 = [PB[0] - u[0] * 2.2, PB[1] - u[1] * 2.2]
  const set = unionSets([setOf([ribbon(shaft, () => 1.05).outer]), setOf([ell(...b1, 3, 1.3, a)]), setOf([ell(...b2, 3, 1.3, a)])])
  return skeleton(name, [pin(...b1, 'K'), pin(...b2, 'K')], [set])
}

export default function render(icon) {
  const name = (icon && icon.name) || 'kayak'
  const cockpit = [ell(9.2, 12.4, 2.9, 1.65)]
  const sk = skeleton(name, [pin(5, 12.4, 'K'), pin(19, 12.4, 'K')], [setOf(rings(HULL))],
    [cockpit])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // the cockpit: a dark opening with a seat back
  const [cx, cy] = tf(9.2, 12.5)
  nodes.push(['path', { d: T('M2.6 12.4H5.8M12.6 12.4H21.4'), stroke: col('shadow'), 'stroke-opacity': 0.3, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }])
  nodes.push(['path', { d: T('M2.7 12.05H5.8M12.6 12.05H21.3'), stroke: col('shine'), 'stroke-opacity': 0.45, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }])
  nodes.push(['path', { d: ellD(cx, cy, 2.15, 1.12), fill: col('ink'), 'fill-opacity': 0.72, class: 'wm-k' }])
  // the paddle: its own clay piece (no second ground shadow), recoloured to the c2 role, laid on top
  const out = nodes.map(nd => recolor(nd, HULL_C))
  const pk = build(paddle(name)).map(nd => recolor(nd, { shadow: '#0E2D70' }))
  const defs = out[0][0] === 'defs' ? out[0][2] : null
  const pdefs = pk[0][0] === 'defs' ? pk.shift()[2] : []
  const shift = defs ? defs.length : 0
  const reid = s => s.replace(/wg-clay-([a-z0-9-]+?)-(\d+)\b/g, (m, nm, k) => `wg-clay-${nm}-${+k + shift}`)
  const toC2 = s => s.replace(/var\(--with-clay-c1, #[0-9A-Fa-f]+\)/g, 'var(--with-clay-c2, #4EA8FF)').replace(/var\(--with-clay-tint, #[0-9A-Fa-f]+\)/g, 'var(--with-clay-tint, #DCEEFF)')
  const fix = n => { const [t, a, kids] = n, b = {}; for (const k in a) b[k] = typeof a[k] === 'string' ? toC2(reid(a[k])) : a[k]; if (b.class === 'wm-k') b.class = 'wm-a'; return kids ? [t, b, kids.map(fix)] : [t, b] }
  const keep = pk.filter(n => n[1].class !== 'wm-shadow').map(fix)
  const used = JSON.stringify(keep)
  for (const g of pdefs.map(fix)) if (used.includes(`url(#${g[1].id})`)) defs.push(g)
  return [...out, ...keep]
}
