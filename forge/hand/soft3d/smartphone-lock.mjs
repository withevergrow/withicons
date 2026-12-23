// forge/hand/soft3d/smartphone-lock.mjs: the slate phone of smartphone.mjs with a real golden padlock on its lit screen.
const N = 'smartphone-lock'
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
    ...ground(12, 22.2, 6.5),
    ...solid('M8.8 1.4H15A2.9 2.9 0 0 1 17.9 4.3V18.5A2.9 2.9 0 0 1 15 21.4H8.8A2.9 2.9 0 0 1 5.9 18.5V4.3A2.9 2.9 0 0 1 8.8 1.4Z', v('c1', '#7A8396'), 'wm-k', 0, 0.22),
    P(mv('M8.6 3.8H15.2A1.4 1.4 0 0 1 16.6 5.2V17.6A1.4 1.4 0 0 1 15.2 19H8.6A1.4 1.4 0 0 1 7.2 17.6V5.2A1.4 1.4 0 0 1 8.6 3.8Z', -0.15, -0.3), { fill: SH, 'fill-opacity': 0.35 }),
    P('M8.6 3.8H15.2A1.4 1.4 0 0 1 16.6 5.2V17.6A1.4 1.4 0 0 1 15.2 19H8.6A1.4 1.4 0 0 1 7.2 17.6V5.2A1.4 1.4 0 0 1 8.6 3.8Z', { fill: v('tint', '#CFE3FF') }), P('M8.6 3.8H15.2A1.4 1.4 0 0 1 16.6 5.2V17.6A1.4 1.4 0 0 1 15.2 19H8.6A1.4 1.4 0 0 1 7.2 17.6V5.2A1.4 1.4 0 0 1 8.6 3.8Z', { fill: u(1) }),
    P('M10.72 2.25H13.08A0.42 0.42 0 0 1 13.5 2.67V2.68A0.42 0.42 0 0 1 13.08 3.1H10.72A0.42 0.42 0 0 1 10.3 2.68V2.67A0.42 0.42 0 0 1 10.72 2.25Z', { fill: SH, 'fill-opacity': 0.7 }),
    S('M10.8 20.2H13', SH, 0.7, 0.5),
    S('M7.1 3C7.4 2.5 7.9 2.15 8.6 2.1', SN, 0.6, 0.7, 'wm-shine'),
    P('M9.6 10.8H14.6A1.8 1.8 0 0 1 16.4 12.6V16A1.8 1.8 0 0 1 14.6 17.8H9.6A1.8 1.8 0 0 1 7.8 16V12.6A1.8 1.8 0 0 1 9.6 10.8Z', { fill: SH, 'fill-opacity': 0.2 }, 'wm-a'),
    ...tube('M9.65 11.2V8.71A2.25 2.25 0 0 1 14.15 8.71V11.2', v('c4', '#B4BDCB'), 1.62, 'wm-a'),
    ...solid('M9.68 10.4H14.12A1.48 1.48 0 0 1 15.6 11.88V14.92A1.48 1.48 0 0 1 14.12 16.4H9.68A1.48 1.48 0 0 1 8.2 14.92V11.88A1.48 1.48 0 0 1 9.68 10.4Z', v('accent', '#F2B705'), 'wm-a', 0, 0.2, 0.3, 0.7),
    P('M11.44 12.92H12.36L12.69 14.96H11.11Z', { fill: v('ink', '#3A2C05') }, 'wm-a'), P(ell(11.9, 12.8, 0.97), { fill: v('ink', '#3A2C05') }, 'wm-a'),
    S('M9.49 11.14H11.9', SN, 0.51, 0.7, 'wm-shine'),
  ]
}
