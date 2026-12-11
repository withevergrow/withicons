// utsav ant: an ant walking right in side view, three distinct marigold segments (abdomen, thorax, head) joined by narrow waists, six jointed legs and two elbowed antennae with pink tips on the head.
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

// an ant walking right in side view: three distinct marigold segments (big abdomen, small thorax, round head)
// joined by narrow waists, six jointed legs (the far three a shade deeper, behind the body) and two elbowed
// antennae with pink tips springing from the head
const ABDOMEN = 'M1.75 14C1.75 11.5 3.5 10.5 5.75 10.5C8 10.5 9.25 12 9.25 13.75C9.25 15.5 7.75 17 5.5 17C3.5 17 1.75 16 1.75 14Z'
const THORAX = 'M10.25 13C10.25 11.9 11.1 11.25 12.25 11.25C13.4 11.25 14.25 11.9 14.25 12.9C14.25 14 13.4 14.6 12.25 14.6C11.1 14.6 10.25 14.1 10.25 13Z'
const HEAD = 'M15.25 10.75C15.25 9.25 16.4 8.15 17.9 8.15C19.4 8.15 20.5 9.25 20.5 10.75C20.5 12.25 19.4 13.35 17.9 13.35C16.4 13.35 15.25 12.25 15.25 10.75Z'
const NEAR = 'M13.5 14.1L16.25 15.75L18 19.75M12.25 14.5L12.5 17.25L11.5 20.25M11.1 14.2L8.75 16.5L6.75 19.25'
const FAR = 'M13.75 13.4L17.5 13.9L20.25 16.5M12.75 13.75L14.5 16.5L14.75 19.5M11.5 13.5L10.5 16.25L9.25 19'
const ANT = 'M18.75 8.4L19.75 5.75L22 5.25M17.25 8.2L17.25 4.75L19.25 3'

export default function render(icon) {
  const n = (icon && icon.name) || 'ant'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 10, 8, 13, 17)]],
    ...rod(FAR, C.c2, 0.55, 'wm-k'),
    ...rod(ANT, C.c3, 0.55, 'wm-a'),
    ['path', { d: discD(22, 5.25, 0.6) + discD(19.25, 3, 0.6), fill: C.c3, ...INK, 'stroke-width': 0.4, class: 'wm-a' }],
    // narrow waists between the segments
    ...rod('M9 13.6L10.6 13.2M13.9 12.4L15.5 11.9', C.c2, 0.6, 'wm-k'),
    ['path', { d: ABDOMEN, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(ABDOMEN, 'wm-shine'),
    ['path', { d: HEAD, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...rod(NEAR, C.c1, 0.55, 'wm-k'),
    ['path', { d: THORAX, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...eye(18.75, 10.25, 0.75),
    ['path', { d: 'M20.15 12.1L21.25 12.85L20.35 13.35', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
  ]
}
