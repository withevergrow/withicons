// utsav dhak: the Durga Puja drum side-on, a big marigold barrel with its cream left head facing out, a pink rope zigzag laced over it, a small cream kash-plume on top and one gold drumstick above the head.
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

const BODY = 'M5.5 11.25H17.75C20.75 12.5 20.75 20 17.75 21.25H5.5Z'
const HEAD = 'M5.5 11.25A2.4 5 0 1 1 5.5 21.25A2.4 5 0 1 1 5.5 11.25Z'
const LACE = 'M9.25 11.6L11.5 20.9L13.75 11.6L16 20.9L18.25 11.9'
const leaf = (bx, by, tx, ty, w) => {
  const dx = tx - bx, dy = ty - by, l = Math.hypot(dx, dy), nx = -dy / l * w, ny = dx / l * w
  const m = [bx + dx * 0.55, by + dy * 0.55]
  return `M${num(bx)} ${num(by)}Q${num(m[0] + nx)} ${num(m[1] + ny)} ${num(tx)} ${num(ty)}Q${num(m[0] - nx)} ${num(m[1] - ny)} ${num(bx)} ${num(by)}Z`
}

export default function render(icon) {
  const n = (icon && icon.name) || 'dhak'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 10, 11, 14, 21)]],
    P(leaf(14.5, 11.25, 11.75, 4.75, 1.3) + leaf(15.25, 11.25, 15.75, 3.25, 1.3) + leaf(16, 11.25, 19.5, 5.25, 1.3), C.shine, 'wm-deco', 0.5),
    P(BODY, `url(#${g})`), ...trim(BODY),
    ...rod(LACE, C.c3, 0.7, 'wm-a'),
    P(HEAD, C.shine),
    ['path', { d: 'M5.5 12.5A1.6 3.75 0 1 1 5.5 20A1.6 3.75 0 1 1 5.5 12.5Z', fill: 'none', stroke: C.c3, 'stroke-width': 0.5, class: 'wm-shine' }],
    ...rod('M2.5 3.5L6.25 9.25', C.accent, 1, 'wm-k'),
    P(discD(2.5, 3.5, 0.95), C.c3, 'wm-k', 0.5),
  ]
}
