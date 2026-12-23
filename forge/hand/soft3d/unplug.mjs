// forge/hand/soft3d/unplug.mjs: a plug pulled out of its socket on the diagonal: silver prongs out in the gap, both cables intact, amber sparks beside the gap.
const N = 'unplug'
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
// a puffy tube along a centre line
const tube = (d, c, w, cls = 'wm-k', cap = 'round') => [S(mv(d, 0.25, 0.5), c, w, 1, cls, cap), S(mv(d, 0.25, 0.5), SH, w, 0.34, cls, cap), S(d, c, w, 1, cls, cap), S(d, u(1), w, 1, cls, cap), S(mv(d, -w * 0.16, -w * 0.18), SN, w * 0.24, 0.5, 'wm-shine', cap)]
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: 4, y1: 2, x2: 20, y2: 22 }, [stop(0, SN, 0.3), stop(0.42, SN, 0.03), stop(0.62, SH, 0), stop(1, SH, 0.1)]],
]]
export default function render() {
  return [GR(),
    ...ground(12, 22.2, 8),
    ...tube('M4.88 18.62L1.56 21.94', v('c4', '#7A8396'), 1.8, 'wm-a'),
    ...tube('M18.67 4.83L21.64 1.86', v('c4', '#7A8396'), 1.8, 'wm-a'),
    ...solid('M11.39 8.58L11.81 9A0.6 0.6 45 0 1 11.81 9.85L8.42 13.24A0.6 0.6 45 0 1 7.57 13.24L7.15 12.82A0.6 0.6 45 0 1 7.15 11.97L10.54 8.58A0.6 0.6 45 0 1 11.39 8.58Z', v('c2', '#C3CAD6'), 'wm-a', 1, 0.2, 0.25, 0.3),
    ...solid('M14.5 11.69L14.92 12.11A0.6 0.6 45 0 1 14.92 12.96L11.53 16.35A0.6 0.6 45 0 1 10.68 16.35L10.26 15.93A0.6 0.6 45 0 1 10.26 15.08L13.65 11.69A0.6 0.6 45 0 1 14.5 11.69Z', v('c2', '#C3CAD6'), 'wm-a', 1, 0.2, 0.25, 0.3),
    ...solid('M7.07 10.63L12.87 16.43A1.3 1.3 45 0 1 12.87 18.26L11.74 19.4A4.9 4.9 45 0 1 4.81 19.4L4.1 18.69A4.9 4.9 45 0 1 4.1 11.76L5.24 10.63A1.3 1.3 45 0 1 7.07 10.63Z', v('c1', '#535B6B'), 'wm-k', 0, 0.2),
    ...solid('M11.81 5.89L17.61 11.69A1.3 1.3 45 0 0 19.45 11.69L20.37 10.77A4.4 4.4 45 0 0 20.37 4.55L18.95 3.13A4.4 4.4 45 0 0 12.73 3.13L11.81 4.05A1.3 1.3 45 0 0 11.81 5.89Z', v('c1', '#535B6B'), 'wm-k', 0, 0.2),
    S('M6.51 11.48L10.96 15.93', SN, 0.6, 0.6, 'wm-shine'),
    S('M13.16 4.12C14.64 2.78 16.34 2.64 17.82 3.41', SN, 0.6, 0.6, 'wm-shine'),
    ...glyph('M8.49 7.37L6.51 5.39M7.43 9L4.6 8.72M16.13 15.01L18.11 16.99M17.19 13.38L20.01 13.67', v('accent', '#F5A623'), 1.6, 'wm-s', 0.2, 0.45),
  ]
}
