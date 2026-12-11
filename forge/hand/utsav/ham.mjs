// utsav ham: a glazed ham leg lying diagonally, its cut face (cream fat rim round pink meat) at the lower left, the marigold leg tapering to a pink paper cuff and a cream bone end with two knobs.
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

// a ham leg lying diagonally: the cut face at the lower left (cream fat rim round pink meat and a bone dot), the
// glazed marigold leg tapering to the upper right, a pink paper cuff and a cream bone end with two knobs
const LEG = 'M4.46 12.46C4.6 8.6 8.6 6.9 11.9 7C13.3 7.05 14.3 6.8 15.3 6.3L17.7 8.7C17.2 9.7 17 10.7 17 12C17 15.8 15 19.5 11.54 19.54A5 3 45 0 1 4.46 12.46Z'
const FACE = 'M4.46 12.46A5 3 45 1 0 11.54 19.54A5 3 45 1 0 4.46 12.46Z'
const MEAT = 'M5.31 13.31A3.8 2.05 45 1 0 10.69 18.69A3.8 2.05 45 1 0 5.31 13.31Z'
const CUFF = 'M14.75 5.75L18.25 9.25L19.35 8.15L15.85 4.65Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'ham'
  const g = `wg-utsav-${n}-0`
  // the bone: a shaft and two round knobs, traced as one shape
  const Bf = F.field(1)
  F.strokes([{ pts: [[16.5, 7.5], [19.4, 4.6]] }], 1.7, 0.6, Bf)
  F.strokes([{ pts: [[20.25, 5.35]] }, { pts: [[18.65, 3.75]] }], 2.5, 0.6, Bf)
  const bone = loopsD(F.trace(Bf, 0.03))
  return [
    ['defs', {}, [grad(g, 8, 6, 13, 20)]],
    ['path', { d: bone, fill: C.shine, ...INK, class: 'wm-a' }],
    ['path', { d: LEG, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(LEG, 'wm-shine'),
    // glaze score marks on the leg
    ['path', { d: 'M8.75 9.25L10.75 11.25M11.25 8.25L13.75 10.75M13.5 10.75L15.25 12.5', stroke: C.edge, 'stroke-width': 0.42, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: FACE, fill: C.shine, ...INK, class: 'wm-k' }],
    ['path', { d: MEAT, fill: C.c3, ...INK, 'stroke-width': 0.4, class: 'wm-k' }],
    ['circle', { cx: 8.6, cy: 15.4, r: 0.75, fill: C.shine, ...INK, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: CUFF, fill: C.c3, ...INK, class: 'wm-a' }],
  ]
}
