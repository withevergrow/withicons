// utsav octopus: a round marigold head with two eyes, pink cheeks and a smile, and five thick tentacles fanning out from under it with outward-curling tips and cream sucker dots.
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

// a friendly octopus: a round marigold head with two eyes, pink cheeks and a smile, and five thick tentacles
// fanning out from under it, their tips curling outwards, with cream sucker dots
const HEAD = 'M12 2.75C16.25 2.75 18.75 5.75 18.75 9.5C18.75 12.25 17.5 14 15.5 14.75H8.5C6.5 14 5.25 12.25 5.25 9.5C5.25 5.75 7.75 2.75 12 2.75Z'
const ARMS = [
  'M8 13C6.5 15 4.5 15.5 3.5 17.25C2.75 18.75 3.75 20.25 5.25 19.75',
  'M9.75 14C9 16.25 7.5 17.75 7.75 19.75C7.95 21.1 9.5 21.25 10.1 20.4',
  'M12 14.25C12 16.75 12.25 18.5 13 19.75C13.6 20.75 15 20.5 15 19.5',
  'M14.25 14C15 16.25 16.5 17.5 17.75 18.25C18.75 18.85 19.6 18 19.1 17.25',
  'M16 13C17.75 14.75 19.5 15 20.75 14.75C21.6 14.55 21.6 13.5 20.9 13.25',
]

export default function render(icon) {
  const n = (icon && icon.name) || 'octopus'
  const g = `wg-utsav-${n}-0`
  // the tentacles as one traced shape (round, even weight) tucked under the head
  const T = F.field(1)
  F.strokes(ARMS.map(d => ({ pts: parsePath(d, 0.1)[0].pts })), 2.3, 0.6, T)
  const arms = loopsD(F.trace(T, 0.03))
  // sucker dots along each tentacle's middle stretch
  let dots = ''
  for (const d of ARMS) {
    const p = parsePath(d, 0.1)[0].pts
    for (const f of [0.45, 0.65]) { const [x, y] = p[Math.round(f * (p.length - 1))]; dots += discD(x, y, 0.32) }
  }
  return [
    ['defs', {}, [grad(g, 10, 2.5, 14, 21)]],
    ['path', { d: arms, fill: `url(#${g})`, ...INK, class: 'wm-a' }],
    ['path', { d: dots, fill: C.shine, class: 'wm-a' }],
    ['path', { d: HEAD, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(HEAD, 'wm-shine'),
    ['path', { d: discD(14.6, 5.6, 0.55) + discD(16.3, 7.4, 0.4) + discD(9, 5.5, 0.35), fill: C.shine, class: 'wm-shine' }],
    ...eye(9.75, 9.5, 0.85),
    ...eye(14.25, 9.5, 0.85),
    ['path', { d: discD(8.25, 11.6, 0.65) + discD(15.75, 11.6, 0.65), fill: C.c3, class: 'wm-k' }],
    ['path', { d: 'M10.75 11.75Q12 12.9 13.25 11.75', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
  ]
}
