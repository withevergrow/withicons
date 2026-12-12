// utsav monitor-speaker: a marigold desktop monitor with a knocked-out screen on a pink stand, and a smaller marigold speaker box standing clear on its right with a pink tweeter and woofer.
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

// a desktop monitor on a stand (screen knocked out) with a smaller speaker box standing apart on its right
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const SCREEN = rr(3.5, 5.25, 13.5, 13.25, 0.6)
const STAND = 'M7.5 15H9.5V18.25H11.75A0.75 0.75 0 0 1 11.75 19.75H5.25A0.75 0.75 0 0 1 5.25 18.25H7.5Z'
const BOX = rr(16.75, 7, 22.25, 19.75, 1.25)

export default function render(icon) {
  const n = (icon && icon.name) || 'monitor-speaker'
  const g = `wg-utsav-${n}-0`
  const mon = rr(1.75, 3.5, 15.25, 15, 1.75) + SCREEN
  return [
    ['defs', {}, [grad(g, 8, 4, 12, 19.5)]],
    ['path', { d: STAND, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: mon, fill: `url(#${g})`, 'fill-rule': 'evenodd', ...INK, class: 'wm-k' }],
    ...trim(mon, 'wm-shine'),
    ['path', { d: 'M5.25 11L8.25 7.25M7.25 11.75L9.5 9', stroke: C.edge, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: BOX, fill: `url(#${g})`, ...INK, class: 'wm-s' }],
    ...trim(BOX, 'wm-s'),
    ['circle', { cx: 19.5, cy: 9.75, r: 1.05, fill: C.c3, ...INK, 'stroke-width': 0.45, class: 'wm-s' }],
    ['circle', { cx: 19.5, cy: 15.5, r: 2.1, fill: C.c3, ...INK, class: 'wm-s' }],
    ['circle', { cx: 19.5, cy: 15.5, r: 0.8, fill: C.accent, ...INK, 'stroke-width': 0.4, class: 'wm-s' }],
  ]
}
