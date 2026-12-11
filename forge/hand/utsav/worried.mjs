// utsav worried: a marigold face (gold inner line) with knocked-out worried brows tilted up in the middle, two oval eyes and a wavy mouth, and a peacock-teal sweat drop sitting on the upper-right rim inside the keyline.
import { parsePath, area } from '../../kernel/geom.mjs'
import * as F from '../../styles/_utsav-sfield.mjs'
import { C, U, loopsD, discD, num } from '../../styles/_utsav-core.mjs'

const INK = { stroke: C.ink, 'stroke-width': U.INK, 'stroke-linejoin': 'round' }
const r2 = v => Math.round(v * 100) / 100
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
const rod = (d, col, w, cls = 'wm-k') => [['path', { d, stroke: C.ink, 'stroke-width': r2(w + 2 * U.INK), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }], ['path', { d, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]]
const P = (d, fill, cls = 'wm-k', w = U.INK) => ['path', { d, fill, ...INK, 'stroke-width': w, class: cls }]
// a polygon from points
const poly = pts => 'M' + pts.map(p => `${num(p[0])} ${num(p[1])}`).join('L') + 'Z'

// the face mass with its features cut through it (knockouts like the sibling faces)
function face() {
  const M = F.region([parsePath(discD(12, 12, 9.5), 0.1)[0].pts], 1)
  const H = F.strokes([
    { pts: [[7.5, 8.6], [10, 7.5]] }, { pts: [[14, 7.5], [16.5, 8.6]] },
  ], 1.4, 1)
  F.region([parsePath('M8.1 11.75A1 1.3 0 1 0 10.1 11.75A1 1.3 0 1 0 8.1 11.75Z', 0.1)[0].pts, parsePath('M13.9 11.75A1 1.3 0 1 0 15.9 11.75A1 1.3 0 1 0 13.9 11.75Z', 0.1)[0].pts], 1, H)
  const wave = []
  for (let i = 0; i <= 32; i++) { const t = i / 32; wave.push([8.5 + 7 * t, 16.5 - 0.6 * Math.sin(t * Math.PI * 3)]) }
  F.strokes([{ pts: wave }], 1.3, 1, H)
  F.subtract(M, H)
  return loopsD(F.trace(M, 0.03))
}
const DROP = 'M19.25 2.5C20.4 4.15 21.5 5.35 21.5 6.65A2.25 2.25 0 0 1 17 6.65C17 5.35 18.1 4.15 19.25 2.5Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'worried'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 3, 15, 21.5)]],
    P(face(), `url(#${g})`), ...trim(discD(12, 12, 9.5), 'wm-shine', 3),
    P(DROP, C.c4, 'wm-s'),
    ['path', { d: 'M18.1 6.35Q18.15 5.5 18.75 4.8', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-s' }],
  ]
}
