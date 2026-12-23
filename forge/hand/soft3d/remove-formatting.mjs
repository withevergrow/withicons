// forge/hand/soft3d/remove-formatting.mjs: a clean capital T with a small red clear badge (white x) on its lower right.
const N = 'remove-formatting'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.75, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.15 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a pillowy solid: wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.32 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// extruded type and chain: one centre line, one weight; wall, lit bevel, face, one light across the whole glyph
const glyph = (d, c, w, cls = 'wm-k', dx = 0.4, dy = 0.8) => [S(wall(d, dx, dy), c, w, 1, cls), S(wall(d, dx, dy), SH, w, 0.36, cls),
  S(d, c, w, 1, cls), S(d, SN, w, 0.5, cls), S(mv(d, 0.13, 0.17), c, w - 0.46, 1, cls), S(d, u(1), w, 1, cls)]
// the badge: a small raised 3D disc with a white halo and its own contact shadow, white mark on top
const token = (cx, cy, r, c, mark, mw = 1.35, cls = 'wm-s', halo = 0.55) => [
  P(ell(cx + 0.35, cy + 0.8, r + halo * 0.6), { fill: SH, 'fill-opacity': 0.18 }, cls),
  ...(halo ? [P(ell(cx, cy, r + halo), { fill: SN, 'fill-opacity': 0.94 }, cls)] : []),
  ...solid(ell(cx, cy, r), c, cls, 0, 0, 0.25, 0.5),
  ...(mw ? [S(mv(mark, 0.12, 0.3), SH, mw, 0.3, cls), S(mark, SN, mw, 1, cls)] : [P(mv(mark, 0.12, 0.3), { fill: SH, 'fill-opacity': 0.3 }, cls), P(mark, { fill: SN }, cls)]),
  S(`M${f(cx - r * 0.74)} ${f(cy - r * 0.22)}A${f(r * 0.77)} ${f(r * 0.77)} 0 0 1 ${f(cx - r * 0.22)} ${f(cy - r * 0.74)}`, SN, 0.45, 0.6, 'wm-shine'),
]
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: 4, y1: 2, x2: 20, y2: 22 }, [stop(0, SN, 0.3), stop(0.42, SN, 0.03), stop(0.62, SH, 0), stop(1, SH, 0.1)]],
]]
export default function render() {
  return [GR(),
    ...ground(11.4, 22, 8),
    ...glyph('M3.7 4.7H17.3M10.5 4.7V19.3', v('c1', '#4F7FE8'), 3.5, 'wm-k'),
    S('M4 3.8H15', SN, 0.6, 0.65, 'wm-shine'),
    ...token(17.6, 17.3, 4, v('accent', '#E8392E'), 'M16 15.7L19.2 18.9M19.2 15.7L16 18.9'),
  ]
}
