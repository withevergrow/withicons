// forge/hand/soft3d/plug-zap.mjs: the same power plug with a small amber power badge (white bolt) on its lower right.
const N = 'plug-zap'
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
// a puffy tube along a centre line
const tube = (d, c, w, cls = 'wm-k', cap = 'round') => [S(mv(d, 0.25, 0.5), c, w, 1, cls, cap), S(mv(d, 0.25, 0.5), SH, w, 0.34, cls, cap), S(d, c, w, 1, cls, cap), S(d, u(1), w, 1, cls, cap), S(mv(d, -w * 0.16, -w * 0.18), SN, w * 0.24, 0.5, 'wm-shine', cap)]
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
    ...ground(11.6, 22.3, 7.6),
    ...tube('M9.6 16.04L9.6 20.88', v('c4', '#7A8396'), 1.58, 'wm-k'),
    ...solid('M6.48 1.87L7.18 1.87A0.66 0.66 0 0 1 7.84 2.53L7.84 7.37A0.66 0.66 0 0 1 7.18 8.03L6.48 8.03A0.66 0.66 0 0 1 5.82 7.37L5.82 2.53A0.66 0.66 0 0 1 6.48 1.87Z', v('c2', '#C3CAD6'), 'wm-a', 1, 0.2, 0.3, 0.3),
    ...solid('M12.02 1.87L12.72 1.87A0.66 0.66 0 0 1 13.38 2.53L13.38 7.37A0.66 0.66 0 0 1 12.72 8.03L12.02 8.03A0.66 0.66 0 0 1 11.36 7.37L11.36 2.53A0.66 0.66 0 0 1 12.02 1.87Z', v('c2', '#C3CAD6'), 'wm-a', 1, 0.2, 0.3, 0.3),
    ...solid('M8.81 14.37L10.39 14.37A0.79 0.79 0 0 1 11.18 15.16L11.18 16.22A0.79 0.79 0 0 1 10.39 17.01L8.81 17.01A0.79 0.79 0 0 1 8.02 16.22L8.02 15.16A0.79 0.79 0 0 1 8.81 14.37Z', v('c4', '#7A8396'), 'wm-k', 1, 0.2, 0.3, 0.5),
    ...solid('M4.41 6.8L14.79 6.8A1.5 1.5 0 0 1 16.29 8.3L16.29 9.97A5.46 5.46 0 0 1 10.83 15.42L8.37 15.42A5.46 5.46 0 0 1 2.91 9.97L2.91 8.3A1.5 1.5 0 0 1 4.41 6.8Z', v('c1', '#535B6B'), 'wm-k', 0, 0.2),
    S('M4.67 7.77L12.24 7.77', SN, 0.57, 0.6, 'wm-shine'),
    S('M6.83 3.02L6.83 3.54M12.37 3.02L12.37 3.54', SH, 0.7, 0.45, 'wm-a'),
    ...token(17.3, 17, 4.2, v('accent', '#F5A623'), 'M18.23 14.14Q18.3 13.9 18.14 14.09L15.26 17.41Q15.1 17.6 15.35 17.6L16.75 17.6Q17 17.6 16.93 17.84L16.37 19.86Q16.3 20.1 16.46 19.91L19.34 16.59Q19.5 16.4 19.25 16.4L17.85 16.4Q17.6 16.4 17.67 16.16Z', 0),
  ]
}
