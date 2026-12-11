// utsav caravan: a travel trailer facing left, a rounded marigold body with a knocked-out window, a pink door and waist stripe, a pink wheel with a gold hub and a teal tow hitch bar with a ball.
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

// a travel caravan facing left: a rounded marigold body with a knocked-out window and a pink door, a pink
// waist stripe, a wheel with a gold hub and a tow hitch bar with a ball at the front
const BODY = 'M5.75 17.25C4.5 17.25 3.75 16.5 3.75 15.25V12C3.75 7.75 6.75 4.75 11 4.75H19.5C20.9 4.75 21.75 5.6 21.75 7V15.25C21.75 16.5 21 17.25 19.75 17.25Z' +
  'M6.5 8.75A1 1 0 0 1 7.5 7.75H11.25A1 1 0 0 1 12.25 8.75V10.75A1 1 0 0 1 11.25 11.75H6.5Z'
const DOOR = 'M15 8.5A1 1 0 0 1 16 7.5H18.5A1 1 0 0 1 19.5 8.5V17.25H15Z'

function wheel(cx, cy, r) {
  return [
    ['path', { d: discD(cx, cy, r), fill: C.c3, ...INK, class: 'wm-a' }],
    ['circle', { cx, cy, r: r2(r * 0.5), fill: C.accent, ...INK, class: 'wm-a' }],
    ['circle', { cx, cy, r: 0.45, fill: C.ink, class: 'wm-a' }],
  ]
}

export default function render(icon) {
  const n = (icon && icon.name) || 'caravan'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 10, 4.5, 14, 17.5)]],
    ...rod('M4.5 16L1.9 17.75', C.c4, 1, 'wm-k'),
    ['circle', { cx: 1.75, cy: 17.85, r: 1, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: BODY, fill: `url(#${g})`, 'fill-rule': 'evenodd', ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine'),
    ['path', { d: 'M4.25 13.25H15M19.5 13.25H21.25', stroke: C.ink, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M4.25 13.25H15M19.5 13.25H21.25', stroke: C.c3, 'stroke-width': 0.85, class: 'wm-k' }],
    ['path', { d: DOOR, fill: C.c3, ...INK, class: 'wm-k' }],
    ['circle', { cx: 16, cy: 12.75, r: 0.45, fill: C.shine, class: 'wm-k' }],
    ...wheel(9.75, 17.75, 2.75),
  ]
}
