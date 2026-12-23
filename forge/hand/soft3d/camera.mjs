// forge/hand/soft3d/camera.mjs: the light rounded camera of camera-off.mjs, whole and centred: pale body, graphite top, glassy lens.
const N = 'camera'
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
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['radialGradient', { id: id(2), cx: 0.38, cy: 0.32, r: 0.75 }, [stop(0, SN, 0.9), stop(0.35, v('tint', '#8FC8F0'), 1), stop(1, v('c3', '#2E3342'), 1)]],
]]
export default function render() {
  return [GR(),
    ...ground(12, 21.7, 9.6),
    ...solid('M9.4 3.4H13.8A1.8 1.8 0 0 1 15.6 5.2V6.4A1.8 1.8 0 0 1 13.8 8.2H9.4A1.8 1.8 0 0 1 7.6 6.4V5.2A1.8 1.8 0 0 1 9.4 3.4Z', v('c1', '#5A6275'), 'wm-k'),
    ...solid('M5.8 6H18A3.8 3.8 0 0 1 21.8 9.8V16.2A3.8 3.8 0 0 1 18 20H5.8A3.8 3.8 0 0 1 2 16.2V9.8A3.8 3.8 0 0 1 5.8 6Z', v('c4', '#C9D1DE'), 'wm-k'),
    ...solid('M17.45 7.8H18.75A0.85 0.85 0 0 1 19.6 8.65V8.65A0.85 0.85 0 0 1 18.75 9.5H17.45A0.85 0.85 0 0 1 16.6 8.65V8.65A0.85 0.85 0 0 1 17.45 7.8Z', v('c1', '#5A6275'), 'wm-k', 0, 0, 0.1, 0.2),
    S('M4.6 7.8H8.4', SN, 0.7, 0.8, 'wm-shine'),
    ...solid(ell(11.9, 13.3, 5), v('c3', '#2E3342'), 'wm-a', 0, 0.14, 0.2, 0.4),
    P(ell(11.9, 13.3, 3.5), { fill: u(2) }, 'wm-a'),
    P(ell(10.7, 12.1, 1), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'),
  ]
}
