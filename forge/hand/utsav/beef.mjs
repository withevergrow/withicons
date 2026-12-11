// utsav beef: a T-bone steak, an irregular rose-pink cut with a cream fat rim along its outer edge, a cream T-bone splitting it into two lobes, and cream marbling streaks in the meat.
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

const CUT = 'M3.75 10.25C3.5 6.5 6.5 4.25 10 4.5C12.25 4.65 13.5 5.75 15.5 5.5C18.5 5.1 20.75 7.25 20.5 10.5C20.25 13.5 18.5 14.5 18 16.5C17.4 19 15.25 20.5 12.5 20C10 19.6 9.25 18 7.25 17.25C5 16.4 4 13.25 3.75 10.25Z'
const FAT = 'M15.5 5.5C18.5 5.1 20.75 7.25 20.5 10.5C20.25 13.5 18.5 14.5 18 16.5C17.4 19 15.25 20.5 12.5 20L12.75 18.6C14.75 18.9 16.2 17.9 16.65 16.1C17.25 13.75 18.85 12.9 19.05 10.4C19.25 8 17.75 6.6 15.65 6.9Z'
const BONE = 'M6 8.5C8.25 7.4 10.5 7.25 12.75 7.6M9.6 7.4C10.1 10.4 10.75 13.25 11.25 17'

export default function render(icon) {
  const n = (icon && icon.name) || 'beef'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 4.5, 14, 20, C.c3, C.c2)]],
    P(CUT, `url(#${g})`), ...trim(CUT),
    P(FAT, C.shine, 'wm-k', 0.45),
    ...rod(BONE, C.shine, 1.6, 'wm-a'),
    ['path', { d: 'M13.25 10C14.25 9.4 15.25 10.25 16.5 9.6M13.5 13.25C14.5 12.75 15.25 13.6 16.25 13.1M5.75 12.25C6.5 12 7.25 12.6 8 12.25', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
