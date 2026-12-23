// forge/hand/soft3d/door-lock.mjs: the oak panel door of door-closed.mjs with a real golden padlock in front of its lower right corner.
const N = 'door-lock'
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
    ...ground(11.8, 22.3, 10),
    ...solid('M1.6 20.6Q1.6 20 2.2 20L16.2 20Q16.8 20 16.8 20.6L16.8 20.8Q16.8 21.4 16.2 21.4L2.2 21.4Q1.6 21.4 1.6 20.8Z', v('c3', '#D8CDBB'), 'wm-k', 1, 0.3, 0.2, 0.3),
    ...solid('M2.2 2.6Q2.2 1.4 3.4 1.4L15 1.4Q16.2 1.4 16.2 2.6L16.2 20.2Q16.2 20.4 16 20.4L2.4 20.4Q2.2 20.4 2.2 20.2Z', v('c4', '#7A4A24'), 'wm-k', 1, 0.3, 0.5, 0.2),
    P('M3.6 3.6Q3.6 2.9 4.3 2.9L14.1 2.9Q14.8 2.9 14.8 3.6L14.8 20.4Q14.8 20.4 14.8 20.4L3.6 20.4Q3.6 20.4 3.6 20.4Z', { fill: v('c1', '#B8763E') }), P('M3.6 3.6Q3.6 2.9 4.3 2.9L14.1 2.9Q14.8 2.9 14.8 3.6L14.8 20.4Q14.8 20.4 14.8 20.4L3.6 20.4Q3.6 20.4 3.6 20.4Z', { fill: u(1) }),
    S('M3.3 2.3H14.8', SN, 0.5, 0.5, 'wm-shine'),
    P('M5 5.2Q5 4.6 5.6 4.6L7.9 4.6Q8.5 4.6 8.5 5.2L8.5 9.8Q8.5 10.4 7.9 10.4L5.6 10.4Q5 10.4 5 9.8Z', { fill: SH, 'fill-opacity': 0.24 }), S('M5.6 10.4H7.9Q8.5 10.4 8.5 9.8V5.2', SN, 0.45, 0.5, 'wm-shine'),
    P('M9.9 5.2Q9.9 4.6 10.5 4.6L12.8 4.6Q13.4 4.6 13.4 5.2L13.4 9.8Q13.4 10.4 12.8 10.4L10.5 10.4Q9.9 10.4 9.9 9.8Z', { fill: SH, 'fill-opacity': 0.24 }), S('M10.5 10.4H12.8Q13.4 10.4 13.4 9.8V5.2', SN, 0.45, 0.5, 'wm-shine'),
    P('M5 13Q5 12.4 5.6 12.4L7.9 12.4Q8.5 12.4 8.5 13L8.5 18.2Q8.5 18.8 7.9 18.8L5.6 18.8Q5 18.8 5 18.2Z', { fill: SH, 'fill-opacity': 0.24 }), S('M5.6 18.8H7.9Q8.5 18.8 8.5 18.2V13', SN, 0.45, 0.5, 'wm-shine'),
    P('M9.9 13Q9.9 12.4 10.5 12.4L12.8 12.4Q13.4 12.4 13.4 13L13.4 18.2Q13.4 18.8 12.8 18.8L10.5 18.8Q9.9 18.8 9.9 18.2Z', { fill: SH, 'fill-opacity': 0.24 }), S('M10.5 18.8H12.8Q13.4 18.8 13.4 18.2V13', SN, 0.45, 0.5, 'wm-shine'),
    ...solid(ell(4.9, 11.4, 1.1), v('c2', '#E9B43A'), 'wm-k', 0, 0.3, 0.15, 0.3),
    P('M14.4 14.6H20.6A1.8 1.8 0 0 1 22.4 16.4V20.4A1.8 1.8 0 0 1 20.6 22.2H14.4A1.8 1.8 0 0 1 12.6 20.4V16.4A1.8 1.8 0 0 1 14.4 14.6Z', { fill: SH, 'fill-opacity': 0.2 }, 'wm-s'),
    ...tube('M14.6 15V12.17A2.7 2.7 0 0 1 20 12.17V15', v('c4', '#B4BDCB'), 1.88, 'wm-a'),
    ...solid('M14.72 14.2H19.88A1.72 1.72 0 0 1 21.6 15.92V19.08A1.72 1.72 0 0 1 19.88 20.8H14.72A1.72 1.72 0 0 1 13 19.08V15.92A1.72 1.72 0 0 1 14.72 14.2Z', v('accent', '#F2B705'), 'wm-s', 0, 0.2, 0.3, 0.7),
    P('M16.76 16.97H17.84L18.21 19.22H16.39Z', { fill: v('ink', '#3A2C05') }, 'wm-s'), P(ell(17.3, 16.84, 1.13), { fill: v('ink', '#3A2C05') }, 'wm-s'),
    S('M14.5 15.06H17.3', SN, 0.59, 0.7, 'wm-shine'),
  ]
}
