// utsav sky-lantern: a hanging akash kandil, a round-shouldered marigold paper lantern on a cord from a top ring, pink caps top and bottom, a cream glow window with a gold flame inside, and a pink tassel swinging under it.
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

const BODY = 'M12 5C17.5 5 19.25 8 19.25 11C19.25 14 17 16.75 12 16.75C7 16.75 4.75 14 4.75 11C4.75 8 6.5 5 12 5Z'
const TOP = 'M8.75 3.75H15.25L16 5.75H8Z'
const BOT = 'M8.5 16H15.5L14.75 18H9.25Z'
const GLOW = 'M12 7.5C14.75 7.5 15.75 9.25 15.75 11C15.75 12.75 14.5 14.25 12 14.25C9.5 14.25 8.25 12.75 8.25 11C8.25 9.25 9.25 7.5 12 7.5Z'
const TASSEL = 'M11.25 19.25H12.75L13.75 22.25H10.25Z'
const flame = (cx, cy, r) => { const h = r * 1.35; return `M${num(cx)} ${num(cy - h)}C${num(cx + r * 0.95)} ${num(cy - r * 0.25)} ${num(cx + r * 0.8)} ${num(cy + r * 0.85)} ${num(cx)} ${num(cy + r * 0.85)}C${num(cx - r * 0.8)} ${num(cy + r * 0.85)} ${num(cx - r * 0.95)} ${num(cy - r * 0.25)} ${num(cx)} ${num(cy - h)}z` }

export default function render(icon) {
  const n = (icon && icon.name) || 'sky-lantern'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 5, 15, 16.75)]],
    ...rod('M12 1.75V4', C.edge, 0.5),
    ...rod('M12 18V19.5', C.edge, 0.5, 'wm-a'),
    P(TASSEL, C.c3, 'wm-a'),
    ['path', { d: 'M11.25 20.5L10.9 22M12 20.5V22M12.75 20.5L13.1 22', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }],
    P(discD(12, 19.25, 0.85), C.accent, 'wm-a'),
    P(BODY, `url(#${g})`), ...trim(BODY),
    P(GLOW, C.shine, 'wm-k', 0.45),
    ['path', { d: flame(12, 11.6, 1.75), fill: C.accent, ...INK, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: flame(12, 12.2, 0.75), fill: C.c3, class: 'wm-k' }],
    P(TOP, C.c3), P(BOT, C.c3),
    ['path', { d: discD(5.9, 11, 0.42) + discD(18.1, 11, 0.42), fill: C.shine, class: 'wm-deco' }],
  ]
}
