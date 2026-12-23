// forge/hand/soft3d/music-2.mjs: two eighth notes under one thick slanted beam, heads tilted alike, cut as one solid.
const N = 'music-2'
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
]]
export default function render() {
  return [GR(),
    ...ground(12, 22.2, 9),
    ...solid('M2.52 19.27A3.7 3 -20 1 1 9.48 16.73A3.7 3 -20 1 1 2.52 19.27ZM13.72 17.27A3.7 3 -20 1 1 20.68 14.73A3.7 3 -20 1 1 13.72 17.27ZM7.3 5.5Q7.3 4.6 8.19 4.44L20.01 2.36Q20.9 2.2 20.9 3.1L20.9 16Q20.9 16.2 20.7 16.2L18.8 16.2Q18.6 16.2 18.6 16L18.6 7.6Q18.6 7.3 18.3 7.35L9.9 8.85Q9.6 8.9 9.6 9.2L9.6 18Q9.6 18.2 9.4 18.2L7.5 18.2Q7.3 18.2 7.3 18Z', v('c1', '#8B63E0'), 'wm-k', 0, 0, 0.55, 0.8),
    S('M8.4 5.5L19 3.6', SN, 0.6, 0.65, 'wm-shine'),
    S('M3.67 17.53A2.2 2.2 0 0 1 5.05 16.03', SN, 0.6, 0.7, 'wm-shine'),
    S('M14.87 15.53A2.2 2.2 0 0 1 16.25 14.03', SN, 0.6, 0.7, 'wm-shine'),
  ]
}
