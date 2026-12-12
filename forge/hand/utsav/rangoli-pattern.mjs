// utsav rangoli-pattern: a bold symmetric rangoli flower, four big marigold petals on the axes and four rani-pink petals between them round a gold centre with a cream bindu, a ring of cream dots in the gaps.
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

const CX = 12, CY = 12
// a pointed petal from radius r0 to r1 along angle a, `w` wide
function petal(a, r0, r1, w) {
  const c = Math.cos(a), s = Math.sin(a), nx = -s, ny = c, L = r1 - r0
  const p = (u, v) => `${num(CX + c * (r0 + u * L) + nx * v)} ${num(CY + s * (r0 + u * L) + ny * v)}`
  return `M${p(0, 0)}C${p(0.05, w * 0.75)} ${p(0.55, w * 0.8)} ${p(1, 0)}C${p(0.55, -w * 0.8)} ${p(0.05, -w * 0.75)} ${p(0, 0)}Z`
}
const BIG = [0, 1, 2, 3].map(i => petal(i * Math.PI / 2 - Math.PI / 2, 1.8, 10, 4.1)).join('')
const SMALL = [0, 1, 2, 3].map(i => petal(i * Math.PI / 2 - Math.PI / 4, 2, 8.9, 4)).join('')

export default function render(icon) {
  const n = (icon && icon.name) || 'rangoli-pattern'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 2, 16, 22)]],
    P(SMALL, C.c3, 'wm-a'),
    P(BIG, `url(#${g})`), ...trim(BIG),
    P(discD(CX, CY, 2.6), C.accent),
    P(discD(CX, CY, 1), C.shine, 'wm-k', 0.4),
    ['path', { d: [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2 - Math.PI / 4; return discD(CX + Math.cos(a) * 5.4, CY + Math.sin(a) * 5.4, 0.55) }).join('') + [0, 1, 2, 3].map(i => { const a = i * Math.PI / 2 - Math.PI / 2; return discD(CX + Math.cos(a) * 6.3, CY + Math.sin(a) * 6.3, 0.5) }).join(''), fill: C.shine, class: 'wm-deco' }],
  ]
}
