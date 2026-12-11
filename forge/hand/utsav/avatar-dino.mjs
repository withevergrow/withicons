// utsav avatar-dino: a friendly little dinosaur side-on facing right, one marigold shape with a round head, long neck, plump body, stubby legs and a tapering tail, three pink back plates, a big eye with a catch-light, a nostril, a smile and a pink cheek.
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

const BODY = 'M2.25 18.75C4.75 18.9 6.5 16.25 8 14.5C9.25 13 10.75 12.25 12 11.5C12.6 10.6 12.4 9.5 12.4 8.25C12.4 5.75 14.1 4 16.4 4C18.9 4 20.75 5.5 20.75 7.6C20.75 9.4 19.25 10.4 17.5 10.4C16.5 10.4 16 11.1 16 12.1C16 13.6 17.25 14.9 17.25 17.1C17.25 18.5 16.75 19.4 16 20V21.5H13.25V20.4H10.5V21.5H7.75V19.9C5.75 19.75 4.25 19.5 2.25 18.75Z'
// a rounded spike standing off the back at (x, y), pointing along (ux, uy)
const spike = (x, y, ux, uy, h, w) => {
  const tx = x + ux * h, ty = y + uy * h, px = -uy * w, py = ux * w
  return `M${num(x + px)} ${num(y + py)}L${num(tx)} ${num(ty)}L${num(x - px)} ${num(y - py)}Z`
}

export default function render(icon) {
  const n = (icon && icon.name) || 'avatar-dino'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 4, 14, 21.5)]],
    P(spike(6.6, 16.1, -0.62, -0.78, 2.6, 1.15) + spike(9.4, 13.5, -0.5, -0.87, 2.9, 1.25) + spike(12.25, 11.4, -0.85, -0.53, 2.6, 1.15), C.c3, 'wm-a'),
    P(BODY, `url(#${g})`), ...trim(BODY),
    ...eye(16.9, 6.9, 1.05),
    ['path', { d: 'M17.75 8.9C18.5 9.35 19.4 9.3 20.1 8.75', fill: 'none', stroke: C.ink, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: 19.6, cy: 6.1, r: 0.32, fill: C.ink, class: 'wm-k' }],
    ['circle', { cx: 15.2, cy: 8.6, r: 0.7, fill: C.c3, class: 'wm-deco' }],
  ]
}
