// utsav tractor: a farm tractor facing right, a marigold cab with a knocked-out window and a long hood with a headlamp, an upright teal exhaust puffing cream smoke, a big pink rear wheel with tread and a gold hub, and a small front wheel.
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

// a farm tractor facing right: a tall cab with a knocked-out window behind a big rear wheel, a long hood with a
// headlamp and an upright exhaust pipe puffing smoke, and a small front wheel
const BODY = 'M4.25 14.25V5A1.5 1.5 0 0 1 5.75 3.5H10.25A1.5 1.5 0 0 1 11.75 5V9.25H19.75A1.5 1.5 0 0 1 21.25 10.75V14.25Z' +
  'M6.25 5.5H9.75V9.75H6.25Z'
const PIPE = 'M14.75 9.25V5.75H14.25V4.75H17V5.75H16.5V9.25Z'

function wheel(cx, cy, r, ticks) {
  const out = []
  const d = discD(cx, cy, r)
  out.push(['path', { d, fill: C.c3, ...INK, class: 'wm-a' }])
  // tread blocks round the tyre
  let t = ''
  for (let k = 0; k < ticks; k++) {
    const a = (k / ticks) * Math.PI * 2 + 0.2, c = Math.cos(a), s = Math.sin(a)
    t += `M${num(cx + c * (r - 0.85))} ${num(cy + s * (r - 0.85))}L${num(cx + c * (r - 0.1))} ${num(cy + s * (r - 0.1))}`
  }
  out.push(['path', { d: t, stroke: C.ink, 'stroke-width': 0.42, 'stroke-linecap': 'round', class: 'wm-a' }])
  out.push(['circle', { cx, cy, r: r2(r * 0.5), fill: C.accent, ...INK, class: 'wm-a' }])
  out.push(['circle', { cx, cy, r: r2(Math.max(0.45, r * 0.17)), fill: C.ink, class: 'wm-a' }])
  return out
}

export default function render(icon) {
  const n = (icon && icon.name) || 'tractor'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 3.5, 13, 14.5)]],
    ['path', { d: PIPE, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: discD(17.6, 2.85, 0.75) + discD(19.5, 2.1, 0.55), fill: C.shine, ...INK, 'stroke-width': 0.4, class: 'wm-deco' }],
    ['path', { d: BODY, fill: `url(#${g})`, 'fill-rule': 'evenodd', ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine'),
    ['circle', { cx: 20, cy: 11.25, r: 0.65, fill: C.shine, ...INK, 'stroke-width': 0.4, class: 'wm-k' }],
    ...wheel(7.5, 16.25, 4.75, 14),
    ...wheel(18, 18.25, 2.75, 8),
  ]
}
