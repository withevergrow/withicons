// utsav avatar-person-wheelchair: a person seated in a wheelchair side-on facing right, a skin-toned head with dark hair, a festive saffron kurta and trousers with the gold double line, a hand on the rim of a big filled gold wheel with a pink tyre and cream spokes, a gold chair frame and a small front caster.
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

const v = (r, hex) => `var(--with-utsav-${r}, ${hex})`
const SKIN = { tint: v('tint', '#FFCFA7'), c1: v('c1', '#E89E6A'), shadow: v('shadow', '#94603C') }
const HAIR = [v('c2', '#46332C'), v('c3', '#322520')]
const CLOTH = v('c4', '#F97316')
const BODY = 'M8.25 13.5V10.25C8.25 8.9 9.35 8 10.75 8C12.15 8 13.25 8.9 13.25 10.25V11H16C17.1 11 18 11.9 18 13V17.25H15.5V13.75H9.5Z'
const HEAD = 'M11 1.35A2.9 2.9 0 1 1 11 7.15A2.9 2.9 0 1 1 11 1.35Z'
const HAIRD = 'M8.15 4.75C7.85 2.5 9.3 1.2 11.1 1.2C12.8 1.2 14 2.3 13.95 3.5C12.9 3.1 11.6 3.2 10.8 3.9C10.3 4.4 10.1 5.4 9.6 5.9C9 6 8.35 5.6 8.15 4.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'avatar-person-wheelchair'
  const g0 = `wg-utsav-${n}-0`, g1 = `wg-utsav-${n}-1`
  return [
    ['defs', {}, [
      ['linearGradient', { id: g0, x1: 11, y1: 1.35, x2: 12, y2: 10, gradientUnits: 'userSpaceOnUse' }, [['stop', { offset: 0, 'stop-color': SKIN.tint }], ['stop', { offset: 0.45, 'stop-color': SKIN.c1 }], ['stop', { offset: 1, 'stop-color': SKIN.shadow }]]],
      grad(g1, 8.5, 1, 13, 4.5, HAIR[0], HAIR[1]),
    ]],
    // chair back and push handle
    ...rod('M5.5 8H6.85V13.75H11', C.edge, 0.8, 'wm-k'),
    P(BODY, CLOTH, 'wm-a'), ...trim(BODY, 'wm-a'),
    // shoe on the footrest
    ['path', { d: 'M15.5 17H19A1.25 1.25 0 0 1 20.25 18.25V18.75H15.5Z', fill: C.c3, ...INK, class: 'wm-a' }],
    ...rod('M14.5 19.6H20.5', C.edge, 0.5, 'wm-k'),
    P(discD(18.75, 21.1, 1.05), C.accent, 'wm-k', 0.55),
    // the big wheel: plum tyre, gold disc, cream spokes and hub
    P(discD(9, 17.5, 4.1), C.c3, 'wm-k'),
    P(discD(9, 17.5, 3), C.accent, 'wm-k', 0.5),
    ['path', { d: 'M9 15V20M6.5 17.5H11.5M7.25 15.75L10.75 19.25M10.75 15.75L7.25 19.25', fill: 'none', stroke: C.shine, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    P(discD(9, 17.5, 0.95), C.c3, 'wm-k', 0.45),
    // arm with the hand on the rim
    ...rod('M11 9.5L11.75 12.25', CLOTH, 1.5, 'wm-a'),
    P(discD(12.1, 13.1, 0.95), SKIN.c1, 'wm-k', 0.5),
    P(HEAD, `url(#${g0})`),
    P(HAIRD, `url(#${g1})`, 'wm-a', 0.5),
    ['circle', { cx: 12.75, cy: 4.4, r: 0.45, fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M12.4 5.85C12.9 6.05 13.4 5.95 13.7 5.65', fill: 'none', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
  ]
}
