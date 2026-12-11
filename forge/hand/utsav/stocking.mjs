// utsav stocking: the Christmas stocking in festive dress, a tall marigold leg that bends at a pink heel into a foot with a pink toe, a fluffy scalloped cream cuff with a hanging loop, and a small rangoli rosette on the leg.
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
const rod = (d, col, w, cls) => [['path', { d, stroke: C.ink, 'stroke-width': r2(w + 2 * U.INK), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }], ['path', { d, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]]
const eye = (x, y, r, cls = 'wm-k') => [['circle', { cx: x, cy: y, r, fill: C.ink, class: cls }], ['circle', { cx: r2(x + r * 0.32), cy: r2(y - r * 0.32), r: r2(Math.max(0.22, r * 0.36)), fill: C.shine, class: cls }]]

const P = (d, fill, cls = 'wm-k', w = U.INK) => ['path', { d, fill, ...INK, 'stroke-width': w, class: cls }]
// a small rangoli rosette: eight pink petals round a gold bindu
function rosette(x, y, R, cls = 'wm-shine') {
  let d = ''
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a), w = R * 0.34
    const b = [x + ca * R * 0.3, y + sa * R * 0.3], t = [x + ca * R, y + sa * R], m = [x + ca * R * 0.62, y + sa * R * 0.62]
    d += `M${num(b[0])} ${num(b[1])}Q${num(m[0] - sa * w)} ${num(m[1] + ca * w)} ${num(t[0])} ${num(t[1])}Q${num(m[0] + sa * w)} ${num(m[1] - ca * w)} ${num(b[0])} ${num(b[1])}z`
  }
  return [['path', { d, fill: C.c3, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: cls }], ['path', { d: discD(x, y, Math.max(0.42, R * 0.24)), fill: C.edge, stroke: C.ink, 'stroke-width': 0.24, class: cls }]]
}

const BODY = 'M7.25 7.5H15.25V13.25C15.25 14.25 16 15 17 15H17.5A3.25 3.25 0 0 1 17.5 21.5H12.5C9.25 21.5 7.25 19.1 7.25 16Z'
const HEEL = 'M7.25 16.25C7.25 19.25 9.25 21.5 12.5 21.5C12.25 19.25 10 16.75 7.25 16.25Z'
const TOE = 'M17.5 15A3.25 3.25 0 0 1 17.5 21.5C16.25 20.25 16.1 16.4 17.5 15Z'
// a fluffy cuff: scallops along the top and bottom edges
function cuff(x0, x1, y0, y1, k) {
  const w = (x1 - x0) / k, r = w / 2
  let d = `M${x0} ${y0 + 0.6}`
  for (let i = 0; i < k; i++) d += `A${num(r)} ${num(r * 0.8)} 0 0 1 ${num(x0 + w * (i + 1))} ${y0 + 0.6}`
  d += `V${y1 - 0.6}`
  for (let i = k - 1; i >= 0; i--) d += `A${num(r)} ${num(r * 0.8)} 0 0 1 ${num(x0 + w * i)} ${y1 - 0.6}`
  return d + 'Z'
}
const CUFF = cuff(5.75, 16.75, 2.75, 8.25, 4)

export default function render(icon) {
  const n = (icon && icon.name) || 'stocking'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 7, 15, 21.5)]],
    ...rod('M15.75 3.25C15.75 1.1 19.1 1.1 19.1 3.25C19.1 4.4 18.25 5 17 5', C.edge, 0.55, 'wm-k'),
    P(BODY, `url(#${g})`), ...trim(BODY),
    P(HEEL, C.c3), P(TOE, C.c3),
    ...rosette(11.25, 12.25, 1.9),
    P(CUFF, C.shine),
    ['path', { d: discD(8.5, 5.5, 0.4) + discD(11.25, 5.5, 0.4) + discD(14, 5.5, 0.4), fill: C.c3, class: 'wm-deco' }],
  ]
}
