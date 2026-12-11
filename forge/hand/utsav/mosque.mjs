// utsav mosque: a marigold prayer hall under one clear onion dome on a pink drum, a gold crescent on a short finial over the dome, a pink arched door, and one tall minaret at the right with a pink balcony and a pointed cap.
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

const HALL = 'M3 15.75A.75 .75 0 0 1 3.75 15H15.25A.75 .75 0 0 1 16 15.75V21.5H3Z'
const DRUM = 'M4.5 13.25H14.5V15H4.5Z'
const DOME = 'M4.9 13.25C4.4 10.5 6.25 8.85 8.25 7.85C8.95 7.5 9.35 7 9.5 6.4C9.65 7 10.05 7.5 10.75 7.85C12.75 8.85 14.6 10.5 14.1 13.25Z'
const SHAFT = 'M17.5 10.75H20.5V21.5H17.5Z'
const BALC = 'M16.75 11.5H21.25V13H16.75Z'
const CAP = 'M17.4 10.75L19 6.75L20.6 10.75Z'
const DOOR = 'M7.75 21.5V18.5A1.75 1.75 0 0 1 11.25 18.5V21.5Z'
// a crescent: the disc (cx, cy, r) less a disc shifted up and right
function crescent(cx, cy, r, ox, oy, r2_) {
  const X = cx + ox, Y = cy + oy, d = Math.hypot(ox, oy)
  const a = (r * r - r2_ * r2_ + d * d) / (2 * d), h = Math.sqrt(r * r - a * a)
  const ux = ox / d, uy = oy / d, mx = cx + ux * a, my = cy + uy * a
  const p1 = [mx - uy * h, my + ux * h], p2 = [mx + uy * h, my - ux * h]
  return `M${num(p1[0])} ${num(p1[1])}A${r} ${r} 0 1 0 ${num(p2[0])} ${num(p2[1])}A${r2_} ${r2_} 0 1 1 ${num(p1[0])} ${num(p1[1])}Z`
}

export default function render(icon) {
  const n = (icon && icon.name) || 'mosque'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 7, 6, 12, 21.5)]],
    ...rod('M9.5 6.6V5.1', C.accent, 0.45, 'wm-k'),
    P(crescent(9.5, 3.85, 1.65, 0.75, -0.6, 1.3), C.accent, 'wm-s', 0.5),
    P(DOME, `url(#${g})`), ...trim(DOME),
    P(DRUM, C.c3),
    P(HALL, `url(#${g})`), ...trim(HALL),
    P(DOOR, C.c3, 'wm-k'),
    P(SHAFT, `url(#${g})`, 'wm-a'),
    P(CAP, C.c3, 'wm-a'),
    P(BALC, C.c3, 'wm-a'),
    ['path', { d: discD(5.25, 17.75, 0.45) + discD(13.75, 17.75, 0.45) + discD(19, 15.5, 0.4) + discD(19, 18.25, 0.4), fill: C.shine, stroke: C.ink, 'stroke-width': 0.3, class: 'wm-shine' }],
    ['path', { d: discD(19, 6.3, 0.45), fill: C.accent, stroke: C.ink, 'stroke-width': 0.3, class: 'wm-a' }],
  ]
}
