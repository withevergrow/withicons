// utsav hot-dog: a side-view marigold bun split around a long rani-pink sausage that sticks out at both ends, with a clean gold mustard zigzag along the top.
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

// side view: the back of the bun, the sausage lying in it (sticking out at both ends), the front of the bun
const BACK = 'M5 12C5 8 7.25 5.5 10.25 5.5H13.75C16.75 5.5 19 8 19 12Z'
const DOG = 'M4.25 8.5H19.75A2.5 2.5 0 0 1 19.75 13.5H4.25A2.5 2.5 0 0 1 4.25 8.5Z'
const FRONT = 'M4.25 12.25H19.75C19.75 16.75 17.75 19.25 14.5 19.25H9.5C6.25 19.25 4.25 16.75 4.25 12.25Z'
const MUSTARD = 'M6 10.9L7.25 9.75L8.5 10.9L9.75 9.75L11 10.9L12.25 9.75L13.5 10.9L14.75 9.75L16 10.9L17.25 9.75L18.5 10.9'

export default function render(icon) {
  const n = (icon && icon.name) || 'hot-dog'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 10, 5.5, 14, 19.5)]],
    ['path', { d: BACK, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BACK, 'wm-shine'),
    ['path', { d: DOG, fill: C.c3, ...INK, class: 'wm-a' }],
    ['path', { d: 'M2.7 10.5Q3.1 9.65 3.95 9.5M21.3 10.5Q20.9 9.65 20.05 9.5', stroke: C.shine, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: MUSTARD, stroke: C.ink, 'stroke-width': 1.35, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: MUSTARD, stroke: C.edge, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: FRONT, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(FRONT, 'wm-shine', 3.2),
  ]
}
