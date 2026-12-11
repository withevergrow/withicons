// forge/hand/clay/fishing-rod.mjs — a teal clay fishing rod: a long rod tapering from a thick grip at the lower left to a
// fine tip at the upper right, a round reel with a crank on its underside, and from the tip a thin line falling to a
// red-and-white clay bobber with a small hook below it (line, bobber and hook are the moving part, wm-a). The generated
// drawing read as a music note or a cane; drawn for the clay model (_clay-core build), same light as the family.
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

const TEAL = { c1: '#2CC4B0', tint: '#D0F7F0', shadow: '#09424A', c2: '#FF5B6E' }
const H = [3.2, 20.6], TIP = [18.4, 3.6], REEL = [8, 18, 2.3], BOB = [19.6, 13.6, 2.25]

export default function render(icon) {
  const name = (icon && icon.name) || 'fishing-rod'
  const n = 30, rod = Array.from({ length: n + 1 }, (_, i) => [H[0] + (TIP[0] - H[0]) * i / n, H[1] + (TIP[1] - H[1]) * i / n])
  const body = unionSets([
    setOf([ribbon(rod, (_, i, t) => 2.6 - 1.7 * t).outer]),
    setOf([disc(H[0], H[1], 1.3)]),
    setOf([disc(TIP[0], TIP[1], 0.4)]),
    setOf([disc(REEL[0], REEL[1], REEL[2])]),
  ])
  const sk = skeleton(name,
    [pin(REEL[0], REEL[1], 'K'), pin(BOB[0], BOB[1], 'A')],
    [body, setOf([disc(BOB[0], BOB[1], BOB[2])])],
    [])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // grip: a darker wrap on the handle end, under the clay shading
  const face = nodes.findIndex(nd => nd[1] && nd[1].stroke && nd[1].class === 'wm-k')
  const grip = intersectSets(setOf([ribbon(rod.slice(0, 8), () => 3).outer]), body)
  nodes.splice(face + 1, 0, ['path', { d: ringD(grip), fill: col('shadow'), 'fill-opacity': 0.35, class: 'wm-k' }])
  // the line: from the tip down to the bobber, then the hook below it
  const [bx, by, br] = BOB
  const line = `M${TIP[0]} ${TIP[1]}Q${bx + 0.6} ${TIP[1] + 3} ${bx} ${by - br + 0.2}M${bx} ${by + br - 0.2}V${by + br + 2.4}Q${bx} ${by + br + 4} ${bx - 1.1} ${by + br + 4}Q${bx - 2} ${by + br + 4} ${bx - 2.1} ${by + br + 3.1}`
  const back = nodes.findIndex(nd => nd[1] && /wm-a/.test(nd[1].class || ''))
  nodes.splice(back, 0, ['path', { d: T(line), stroke: col('ink'), 'stroke-opacity': 0.85, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-a' }])
  // white cap on the bobber's top half, a stem on top
  const [cx, cy] = tf(bx, by), r = br * K.SCALE
  nodes.push(['path', { d: `M${r2(cx - r + 0.12)} ${r2(cy - 0.1)}A${r2(r - 0.12)} ${r2(r - 0.12)} 0 0 1 ${r2(cx + r - 0.12)} ${r2(cy - 0.1)}Z`, fill: col('shine'), 'fill-opacity': 0.88, class: 'wm-a' }])
  nodes.push(['path', { d: ellD(cx - r * 0.35, cy - r * 0.5, r * 0.22, r * 0.14, -35), fill: col('shine'), class: 'wm-shine' }])
  // a pale hub on the reel and a crank arm out of it
  const [rx, ry] = tf(REEL[0] + 0.15, REEL[1] + 0.15), [kx, ky] = tf(REEL[0] + 2.4, REEL[1] + 0.9)
  nodes.push(['path', { d: `M${rx} ${ry}L${kx} ${ky}`, stroke: col('shadow'), 'stroke-opacity': 0.75, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }])
  nodes.push(['path', { d: ellD(rx + 0.08, ry + 0.1, 0.82, 0.82), fill: col('shadow'), 'fill-opacity': 0.35, class: 'wm-k' }])
  nodes.push(['path', { d: ellD(rx, ry, 0.78, 0.78), fill: col('tint'), class: 'wm-k' }])
  nodes.push(['path', { d: ellD(kx, ky, 0.55, 0.55), fill: col('shadow'), 'fill-opacity': 0.8, class: 'wm-k' }])
  return nodes.map(nd => recolor(nd, TEAL))
}
