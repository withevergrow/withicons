// forge/hand/soft3d/snowboard.mjs — a snowboard seen at an angle: a long board with a waisted sidecut and both tips curling up (their dark undersides show), two black bindings with coloured straps, and a band of graphics near each end (the generated one read as a pill).
const N = 'snowboard'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, c, w, o = 1, cls = 'wm-k', lc = 'round') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': lc, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2 * rx)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-2 * rx)} 0Z`
const rr = (x0, y0, x1, y1, r) => `M${f(x0 + r)} ${f(y0)}H${f(x1 - r)}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(r)}V${f(y1 - r)}a${f(r)} ${f(r)} 0 0 1 ${f(-r)} ${f(r)}H${f(x0 + r)}a${f(r)} ${f(r)} 0 0 1 ${f(-r)} ${f(-r)}V${f(y0 + r)}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(-r)}Z`
const EDGE = { fill: 'none', stroke: SH, 'stroke-opacity': 0.4, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }
const DEFS = () => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(1), cx: 0.32, cy: 0.28, r: 0.9 }, [stop(0, SN, 0.5), stop(0.5, SN, 0), stop(1, SH, 0.24)]],
]]
// a lit piece: colour, the style's light gradient, a rim that holds it on white and on dark
const solid = (n, d, c, cls = 'wm-k', g = 0, edge = true) => { n.push(P(d, { fill: c }, cls), P(d, { fill: url(g) }, cls)); if (edge) n.push(P(d, EDGE, cls)) }
// three soft contact-shadow ellipses
const ground = (n, cx, cy, rx, ry) => [1, 0.78, 0.56].forEach((k, i) => n.push(P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.12][i] }, 'wm-shadow')))
// a capsule from (x1,y1) to (x2,y2) with radius r
const cap = (x1, y1, x2, y2, r) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * r, ny = dx / L * r; return `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)}Z` }
// Roles (forge/palettes/snowboard.json): board c1, graphic bands c2, bindings c3, tips' undersides c4, straps accent.
const C = { c1: v('c1', '#2F7FD8'), c2: v('c2', '#F2F7FB'), c3: v('c3', '#2E3034'), c4: v('c4', '#1E5AA8'), accent: v('accent', '#F37736') }
// the board's own axes: u along the board (rising to the right), v across it
const A = [0.77, -0.64], B = [0.64, 0.77], O = [12, 12.2]
const M = (u, w, dx = 0, dy = 0) => [O[0] + u * A[0] + w * B[0] + dx, O[1] + u * A[1] + w * B[1] + dy]
const poly = pts => 'M' + pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z'
const L = 7, W = 2.85
const half = u => W - 0.32 * (1 - (u / L) ** 2)
// outline points; lift > 0 drops the outline at the tips (the underside seen below the curled nose and tail)
function outline(lift = 0) {
  const pts = [], drop = u => lift ? [0.25, 0.75 + 0.9 * Math.min(1, Math.abs(u) / (L + W)) ** 3] : [0, 0]
  for (let i = 0; i <= 12; i++) { const u = -L + 2 * L * i / 12; pts.push(M(u, half(u), ...drop(u))) }
  for (let i = 1; i < 12; i++) { const a = Math.PI / 2 - Math.PI * i / 12; const u = L + W * Math.cos(a); pts.push(M(u, W * Math.sin(a), ...drop(u))) }
  for (let i = 0; i <= 12; i++) { const u = L - 2 * L * i / 12; pts.push(M(u, -half(u), ...drop(u))) }
  for (let i = 1; i < 12; i++) { const a = -Math.PI / 2 - Math.PI * i / 12; const u = -L + W * Math.cos(a); pts.push(M(u, W * Math.sin(a), ...drop(u))) }
  return poly(pts)
}
// a rectangle in board space
const quad = (u0, u1, w0, w1, dx = 0, dy = 0) => poly([M(u0, w0, dx, dy), M(u1, w0, dx, dy), M(u1, w1, dx, dy), M(u0, w1, dx, dy)])

export default function render() {
  const n = [DEFS()]
  ground(n, 12.4, 21.2, 9.6, 1.1)
  // underside and edge, then the top sheet
  const under = outline(1)
  n.push(P(under, { fill: C.c4 }), P(under, { fill: SH, 'fill-opacity': 0.3 }), P(under, EDGE))
  const top = outline()
  solid(n, top, C.c1)
  // graphic bands near the nose and the tail
  for (const u of [5.4, -6.2]) n.push(P(quad(u, u + 0.8, -half(u) + 0.2, half(u) - 0.2), { fill: C.c2 }))
  // a lit edge along the upper rail
  const rail = []
  for (let i = 0; i <= 8; i++) { const u = -L + 2 * L * i / 8; rail.push(M(u, -half(u) + 0.45)) }
  n.push(P('M' + rail.map(p => `${f(p[0])} ${f(p[1])}`).join('L'), { fill: 'none', stroke: SN, 'stroke-width': 0.5, 'stroke-opacity': 0.6, 'stroke-linecap': 'round' }, 'wm-shine'))
  // bindings: a dark base, a heel cup and two straps
  // bindings: raised blocks (a dark side wall under a lit top) crossed by one wide strap
  for (const u of [-3.4, 2.8]) {
    n.push(P(quad(u - 1.3, u + 1.3, -2.3, 2.3, 0.3, 0.6), { fill: SH, 'fill-opacity': 0.28 }, 'wm-a'))
    const lift = -1.1
    const box = poly([M(u - 1.3, -2.3, 0, lift), M(u + 1.3, -2.3, 0, lift), M(u + 1.3, 2.3, 0, lift), M(u + 1.3, 2.3), M(u - 1.3, 2.3), M(u - 1.3, -2.3)])
    n.push(P(box, { fill: C.c3 }, 'wm-a'), P(box, { fill: SH, 'fill-opacity': 0.25 }, 'wm-a'), P(box, EDGE, 'wm-a'))
    solid(n, quad(u - 1.3, u + 1.3, -2.3, 2.3, 0, lift), C.c3, 'wm-a', 1)
    solid(n, quad(u - 0.45, u + 0.45, -2.45, 2.45, 0, lift - 0.15), C.accent, 'wm-a', 0, false)
    n.push(S(`M${f(M(u - 1, -1.9, 0, lift)[0])} ${f(M(u - 1, -1.9, 0, lift)[1])}L${f(M(u - 1, 1.9, 0, lift)[0])} ${f(M(u - 1, 1.9, 0, lift)[1])}`, SN, 0.4, 0.4, 'wm-shine'))
  }
  return n
}
