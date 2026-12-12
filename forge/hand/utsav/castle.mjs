// utsav castle: three marigold towers with pink pointed roofs sitting on them (the middle one tallest), joined by crenellated curtain walls, with an arched ink gate, arched windows and gold finials.
import { parsePath, area } from '../../kernel/geom.mjs'
import * as F from '../../styles/_utsav-sfield.mjs'
import { C, U, loopsD, discD, num } from '../../styles/_utsav-core.mjs'

const INK = { stroke: C.ink, 'stroke-width': U.INK, 'stroke-linejoin': 'round' }
const r2 = v => Math.round(v * 100) / 100
const pt = (x, y) => num(x) + ' ' + num(y)
// the rings of a path set `k` inward (anything thinner than 2 * U.GOLD_MIN dropped)
function inset(d, k) {
  const M = F.region(parsePath(d, 0.1).map(s => s.pts), k + 1.5)
  for (let i = 0; i < M.length; i++) M[i] += k
  return F.trace(F.open(M, U.GOLD_MIN), 0.04, 0.6)
}
// evenly spaced points along a closed loop
function along(loop, sp) {
  const n = loop.length, seg = []
  let L = 0
  for (let i = 0; i < n; i++) { const a = loop[i], b = loop[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(l); L += l }
  const k = Math.round(L / sp), step = L / k, out = []
  let i = 0, acc = 0
  for (let q = 0; q < k; q++) {
    const t = (q + 0.5) * step
    while (i < n - 1 && acc + seg[i] < t) { acc += seg[i]; i++ }
    const a = loop[i], b = loop[(i + 1) % n], u = seg[i] ? (t - acc) / seg[i] : 0
    out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u])
  }
  return out
}
// the style's fine gold double line inside a shape, plus cream bindu dot-work on broad outer loops
function trim(d, cls = 'wm-shine', dots = 0) {
  const out = []
  const g = inset(d, U.GOLD_IN)
  if (g.length) out.push(['path', { d: loopsD(g), fill: 'none', stroke: C.edge, 'stroke-width': U.GOLD_W, 'stroke-linejoin': 'round', class: cls }])
  if (dots) {
    let s = ''
    for (const l of inset(d, 1.6)) {
      if (area(l) >= 0) continue
      let x0 = 99, y0 = 99, x1 = -99, y1 = -99
      for (const [x, y] of l) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y) }
      if (Math.min(x1 - x0, y1 - y0) < dots) continue
      for (const [x, y] of along(l, 1.5)) s += discD(x, y, U.BINDU)
    }
    if (s) out.push(['path', { d: s, fill: C.shine, class: cls }])
  }
  return out
}
const grad = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
// a two-layer rod: ink under a coloured core
const rod = (d, col, w, cls) => [['path', { d, stroke: C.ink, 'stroke-width': r2(w + 2 * U.INK), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }], ['path', { d, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]]
const eye = (x, y, r, cls = 'wm-k') => [['circle', { cx: x, cy: y, r, fill: C.ink, class: cls }], ['circle', { cx: r2(x + r * 0.32), cy: r2(y - r * 0.32), r: r2(Math.max(0.22, r * 0.36)), fill: C.shine, class: cls }]]
// field helpers: a filled region, a round stroke of width w, and the traced outline of a field
const areaF = d => F.region(parsePath(d, 0.05).map(s => s.pts), 3)
const lineF = (d, w, into = null) => F.strokes(parsePath(d, 0.05).map(s => ({ pts: s.pts, closed: s.closed })), w, 3, into)
const outline = T => loopsD(F.trace(T, 0.03))

const WALL = 'M5.5 21V13H7V11.5H8.5V13H15.5V11.5H17V13H18.5V21Z'
const LT = 'M2.5 9.5H6V21H2.5Z', CT = 'M9.5 8H14.5V21H9.5Z', RT = 'M18 9.5H21.5V21H18Z'
const ROOFS = 'M1.9 9.75L4.25 4.75L6.6 9.75ZM8.9 8.25L12 2.75L15.1 8.25ZM17.4 9.75L19.75 4.75L22.1 9.75Z'
const arch = (cx, y0, y1, w) => `M${r2(cx - w)} ${y1}V${r2(y0 + w)}A${w} ${w} 0 0 1 ${r2(cx + w)} ${r2(y0 + w)}V${y1}Z`

export default function render(icon) {
  const n = (icon && icon.name) || 'castle'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 6, 15, 21)]],
    ['path', { d: WALL, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: LT + RT + CT, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(LT + CT + RT, 'wm-shine'),
    ['path', { d: ROOFS, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: discD(4.25, 4.3, 0.5) + discD(12, 2.3, 0.55) + discD(19.75, 4.3, 0.5), fill: C.accent, ...INK, 'stroke-width': 0.4, class: 'wm-deco' }],
    ['path', { d: arch(12, 16, 21, 1.6) + arch(4.25, 12.5, 15.5, 0.65) + arch(19.75, 12.5, 15.5, 0.65) + arch(12, 10.5, 13, 0.65), fill: C.ink, ...INK, class: 'wm-k' }],
  ]
}
