// forge/hand/soft3d/hexagon.mjs: a glossy honey-gold hexagon with a softly sunken inner cell, like one cell of a honeycomb.
const N = 'hexagon'
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', fill = 'none') => P(d, { fill, stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op, ...(fill === 'none' ? {} : { 'fill-opacity': op }) } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
// move an absolute path
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
const C1 = v('c1', '#F5AE1E'), SH = v('shadow', '#7A4300'), SN = v('shine', '#FFFFFF')
// 0 pillow light from the upper left, 1 bevel: lit upper-left edge, shaded lower-right edge
const DEFS = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.48), stop(0.4, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.75), stop(0.45, SN, 0.1), stop(0.6, SH, 0.05), stop(1, SH, 0.3)]],
]]
const ground = (cx, cy, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a glossy solid: thickness to the lower right, face, pillow light, bevel
const solid = (d, side, c = C1, cls = 'wm-k') => [P(side, { fill: c }, cls), P(side, { fill: SH, 'fill-opacity': 0.42 }, cls),
  P(d, { fill: c }, cls), P(d, { fill: u(0) }, cls), S(d, u(1), 0.45, 1, cls)]
const BASE = 'M10.85 1.95A1.9 1.9 0 0 1 12.75 1.95L19.51 5.85A1.9 1.9 0 0 1 20.46 7.5L20.46 15.3A1.9 1.9 0 0 1 19.51 16.95L12.75 20.85A1.9 1.9 0 0 1 10.85 20.85L4.09 16.95A1.9 1.9 0 0 1 3.14 15.3L3.14 7.5A1.9 1.9 0 0 1 4.09 5.85Z'
const SIDE = 'M10.95 1.98A1.95 1.95 0 0 1 12.89 1.98L19.82 5.97A1.95 1.95 0 0 1 20.79 7.66L20.79 15.65A1.95 1.95 0 0 1 19.82 17.34L12.89 21.33A1.95 1.95 0 0 1 10.95 21.33L4.02 17.34A1.95 1.95 0 0 1 3.05 15.65L3.05 7.66A1.95 1.95 0 0 1 4.02 5.97ZM11.07 2.24A1.95 1.95 0 0 1 13.01 2.24L19.94 6.23A1.95 1.95 0 0 1 20.91 7.92L20.91 15.91A1.95 1.95 0 0 1 19.94 17.6L13.01 21.59A1.95 1.95 0 0 1 11.07 21.59L4.14 17.6A1.95 1.95 0 0 1 3.17 15.91L3.17 7.92A1.95 1.95 0 0 1 4.14 6.23ZM11.19 2.5A1.95 1.95 0 0 1 13.13 2.5L20.06 6.49A1.95 1.95 0 0 1 21.03 8.18L21.03 16.17A1.95 1.95 0 0 1 20.06 17.86L13.13 21.85A1.95 1.95 0 0 1 11.19 21.85L4.26 17.86A1.95 1.95 0 0 1 3.29 16.17L3.29 8.18A1.95 1.95 0 0 1 4.26 6.49Z'
export default function render() {
  return [DEFS, ...ground(12.1, 21.9, 7), ...solid(BASE, SIDE),
    // the sunken cell: shaded floor, lit lower lip
    S('M11.45 6.47A1.1 1.1 0 0 1 12.55 6.47L16.3 8.63A1.1 1.1 0 0 1 16.85 9.59L16.85 13.91A1.1 1.1 0 0 1 16.3 14.87L12.55 17.03A1.1 1.1 0 0 1 11.45 17.03L7.7 14.87A1.1 1.1 0 0 1 7.15 13.91L7.15 9.59A1.1 1.1 0 0 1 7.7 8.63Z', SN, 0.7, 0.5),
    P('M11.25 6.12A1.1 1.1 0 0 1 12.35 6.12L16.1 8.28A1.1 1.1 0 0 1 16.65 9.24L16.65 13.56A1.1 1.1 0 0 1 16.1 14.52L12.35 16.68A1.1 1.1 0 0 1 11.25 16.68L7.5 14.52A1.1 1.1 0 0 1 6.95 13.56L6.95 9.24A1.1 1.1 0 0 1 7.5 8.28Z', { fill: C1 }), P('M11.25 6.12A1.1 1.1 0 0 1 12.35 6.12L16.1 8.28A1.1 1.1 0 0 1 16.65 9.24L16.65 13.56A1.1 1.1 0 0 1 16.1 14.52L12.35 16.68A1.1 1.1 0 0 1 11.25 16.68L7.5 14.52A1.1 1.1 0 0 1 6.95 13.56L6.95 9.24A1.1 1.1 0 0 1 7.5 8.28Z', { fill: SH, 'fill-opacity': 0.42 }),
    P('M11.55 7.24A1 1 0 0 1 12.55 7.24L15.84 9.14A1 1 0 0 1 16.34 10L16.34 13.8A1 1 0 0 1 15.84 14.66L12.55 16.56A1 1 0 0 1 11.55 16.56L8.26 14.66A1 1 0 0 1 7.76 13.8L7.76 10A1 1 0 0 1 8.26 9.14Z', { fill: C1 }), P('M11.55 7.24A1 1 0 0 1 12.55 7.24L15.84 9.14A1 1 0 0 1 16.34 10L16.34 13.8A1 1 0 0 1 15.84 14.66L12.55 16.56A1 1 0 0 1 11.55 16.56L8.26 14.66A1 1 0 0 1 7.76 13.8L7.76 10A1 1 0 0 1 8.26 9.14Z', { fill: SH, 'fill-opacity': 0.14 }),
    S('M4.95 10V8Q4.95 7.6 5.3 7.4L9.6 4.9', SN, 0.85, 0.75, 'wm-shine'),
  ]
}
