// forge/hand/soft3d/plug.mjs: a two-prong power plug seen from the front: silver prongs, rounded graphite body, strain relief and cable.
const N = 'plug'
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
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: 4, y1: 2, x2: 20, y2: 22 }, [stop(0, SN, 0.3), stop(0.42, SN, 0.03), stop(0.62, SH, 0), stop(1, SH, 0.1)]],
]]
export default function render() {
  return [GR(),
    ...ground(12.4, 22.2, 7),
    ...tube('M12 17.8C12 21.1 13.6 21.2 15.8 21.2L19 21.2', v('c4', '#7A8396'), 1.8, 'wm-k'),
    ...solid('M8.45 1.7L9.25 1.7A0.75 0.75 0 0 1 10 2.45L10 7.95A0.75 0.75 0 0 1 9.25 8.7L8.45 8.7A0.75 0.75 0 0 1 7.7 7.95L7.7 2.45A0.75 0.75 0 0 1 8.45 1.7Z', v('c2', '#C3CAD6'), 'wm-a', 1, 0.2, 0.3, 0.3),
    ...solid('M14.75 1.7L15.55 1.7A0.75 0.75 0 0 1 16.3 2.45L16.3 7.95A0.75 0.75 0 0 1 15.55 8.7L14.75 8.7A0.75 0.75 0 0 1 14 7.95L14 2.45A0.75 0.75 0 0 1 14.75 1.7Z', v('c2', '#C3CAD6'), 'wm-a', 1, 0.2, 0.3, 0.3),
    ...solid('M11.1 15.9L12.9 15.9A0.9 0.9 0 0 1 13.8 16.8L13.8 18A0.9 0.9 0 0 1 12.9 18.9L11.1 18.9A0.9 0.9 0 0 1 10.2 18L10.2 16.8A0.9 0.9 0 0 1 11.1 15.9Z', v('c4', '#7A8396'), 'wm-k', 1, 0.2, 0.3, 0.5),
    ...solid('M6.1 7.3L17.9 7.3A1.7 1.7 0 0 1 19.6 9L19.6 10.9A6.2 6.2 0 0 1 13.4 17.1L10.6 17.1A6.2 6.2 0 0 1 4.4 10.9L4.4 9A1.7 1.7 0 0 1 6.1 7.3Z', v('c1', '#535B6B'), 'wm-k', 0, 0.2),
    S('M6.4 8.4L15 8.4', SN, 0.65, 0.6, 'wm-shine'),
    S('M8.85 3L8.85 3.6M15.15 3L15.15 3.6', SH, 0.8, 0.45, 'wm-a'),
  ]
}
