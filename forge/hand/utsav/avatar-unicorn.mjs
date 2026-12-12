// utsav avatar-unicorn: a unicorn's head and neck in profile facing left, a marigold horse head with a pointed ear, a long gold spiral horn rising from the forehead, a flowing pink mane down the neck with a forelock, an eye with a catch-light, a nostril and a pink cheek.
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

const HEAD = 'M9.5 6.75C12.75 5.9 15.6 7.5 16.25 10.5C16.75 12.75 16.25 15.25 16.75 17.75L17.25 21.5H9.5C9.6 19.6 9.1 18.1 8 17.25C6.9 16.75 5.5 16.9 4.4 16.4C3.1 15.75 2.9 14.1 3.75 13L7.75 8.1C8.25 7.5 8.8 7 9.5 6.75Z'
const EAR = 'M12.25 7.1L13.4 2.9L15.25 7.6Z'
const HORN = 'M8.1 7.75L4.75 1.75L10.6 6.4Z'
const MANE = 'M12.5 6.4C15.75 4.9 19.25 6.25 19.25 9.6C19.25 11.6 21 12.9 21 15.4C21 17.9 19.9 19.75 20.4 21.5H16.4L15.9 17.5C15.5 15 16 12.75 15.6 10.5C15.25 8.5 14.25 7.1 12.5 6.4Z'
const LOCK = 'M10.25 6.75C11.5 5.75 13.25 5.75 14.25 6.9C13.25 7 12.5 7.6 12.1 8.6C11.6 7.6 11 7.1 10.25 6.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'avatar-unicorn'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 7, 5, 13, 21.5)]],
    P(HORN, C.accent, 'wm-a'),
    ['path', { d: 'M6.4 4.1L8.1 3.3M7.4 5.9L9.5 4.95', fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-a' }],
    P(MANE, C.c3, 'wm-k'),
    P(EAR, `url(#${g})`),
    ['path', { d: 'M13.1 6.6L13.55 4.6L14.4 6.9Z', fill: C.c3, class: 'wm-k' }],
    P(HEAD, `url(#${g})`), ...trim(HEAD),
    P(LOCK, C.c3, 'wm-k', 0.5),
    ['path', { d: 'M17.75 9.5C18.25 11 19.25 12.25 19.5 14.25M17.4 15.6C17.75 17.25 18.4 18.75 18.4 20.6', fill: 'none', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...eye(10.6, 10.9, 0.95),
    ['circle', { cx: 4.9, cy: 14.1, r: 0.38, fill: C.ink, class: 'wm-k' }],
    ['circle', { cx: 9.4, cy: 14.1, r: 0.8, fill: C.c3, class: 'wm-deco' }],
  ]
}
