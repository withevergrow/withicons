// forge/hand/soft3d/plumbob.mjs — a floating faceted green crystal: a tall slim double pyramid turned a little, the lit lime
// facets on the left and deep green facets on the right split by a centre ridge, a girdle where the halves meet, a soft
// contact shadow below a gap so it floats, and a glint. New icon, drawn by hand in the soft3d studio light.
// Roles (plumbob palettes): light facet c2, mid c1 / c4, shadow facet c3, glint accent. Motion: whole gem wm-k (float, flip).
const N = 'plumbob'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a thick rounded tube along a (curved) path: wall, body, light
const tube = (d, c, w, cls, g = 1, dx = 0.35, dy = 0.45, sh = 0.3) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
const C1 = v('c1', '#2FB33A'), C2 = v('c2', '#B6F24A'), C3 = v('c3', '#0B6B1E'), C4 = v('c4', '#7EE05A'), AC = v('accent', '#D9FF7A')
const T = [12, 1.4], B = [12, 20.4], L = [6.3, 12.3], R = [17.7, 12.3], M = [10.8, 13.6]
const poly = (...p) => 'M' + p.map(([x, y]) => q(x, y)).join('L') + 'Z'
export default function render() {
  const whole = poly(T, R, B, L)
  const out = [['defs', {}, GR()], ...ground(12, 22.4, 4.2)]
  // soft thickness to the lower right, rounded silhouette
  out.push(P(wall(whole, 0.4, 0.5), { fill: C3, stroke: C3, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, 'wm-k'))
  out.push(P(wall(whole, 0.4, 0.5), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(whole, { fill: C1, stroke: C1, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, 'wm-k'))
  // facets: [path, base, white lift, dark shade]
  const F = [
    [poly(T, M, L), C2, 0.12, 0],
    [poly(T, R, M), C1, 0, 0.06],
    [poly(L, M, B), C4, 0, 0.12],
    [poly(M, R, B), C3, 0, 0.1],
  ]
  for (const [d, c, w, s] of F) {
    out.push(P(d, { fill: c, stroke: c, 'stroke-width': 0.25, 'stroke-linejoin': 'round' }, 'wm-k'))
    if (w) out.push(P(d, { fill: SN, 'fill-opacity': w }, 'wm-k'))
    if (s) out.push(P(d, { fill: SH, 'fill-opacity': s }, 'wm-k'))
  }
  out.push(P(whole, { fill: u(0) }, 'wm-k'))
  // ridge and girdle edges: light on the lit side, shade on the dark side
  out.push(S(`M${q(...T)}L${q(...M)}L${q(...B)}`, SN, 0.45, { 'stroke-opacity': 0.55 }, 'wm-k'))
  out.push(S(`M${q(...L)}L${q(...M)}`, SN, 0.45, { 'stroke-opacity': 0.6 }, 'wm-k'))
  out.push(S(`M${q(...M)}L${q(...R)}`, SH, 0.45, { 'stroke-opacity': 0.25 }, 'wm-k'))
  out.push(S(whole, SH, 0.5, { 'stroke-opacity': 0.2 }, 'wm-k'))
  // highlight edge down the lit face, a glint
  out.push(S('M11.5 3.2L7.5 10.9', SN, 0.7, { 'stroke-opacity': 0.85 }, 'wm-shine'))
  out.push(S('M7.9 13.7L10.2 17.2', SN, 0.5, { 'stroke-opacity': 0.45 }, 'wm-shine'))
  out.push(P('M18.6 3.2L19 4.5L20.3 4.9L19 5.3L18.6 6.6L18.2 5.3L16.9 4.9L18.2 4.5Z', { fill: C4 }, 'wm-deco'))
  out.push(P('M18.6 3.2L19 4.5L20.3 4.9L19 5.3L18.6 6.6L18.2 5.3L16.9 4.9L18.2 4.5Z', { fill: AC, 'fill-opacity': 0.5 }, 'wm-deco'))
  return out
}
