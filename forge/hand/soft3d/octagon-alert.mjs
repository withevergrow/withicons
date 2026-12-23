// forge/hand/soft3d/octagon-alert.mjs: a glossy red stop-sign octagon with a crisp raised white exclamation mark (same base as its whole family).
const N = 'octagon-alert'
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
const C1 = v('c1', '#E8434A'), SH = v('shadow', '#5E0F1C'), SN = v('shine', '#FFFFFF')
// 0 pillow light from the upper left, 1 bevel: lit upper-left edge, shaded lower-right edge
const DEFS = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.48), stop(0.4, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.75), stop(0.45, SN, 0.1), stop(0.6, SH, 0.05), stop(1, SH, 0.3)]],
]]
const ground = (cx, cy, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a glossy solid: thickness to the lower right, face, pillow light, bevel
const solid = (d, side, c = C1, cls = 'wm-k') => [P(side, { fill: c }, cls), P(side, { fill: SH, 'fill-opacity': 0.42 }, cls),
  P(d, { fill: c }, cls), P(d, { fill: u(0) }, cls), S(d, u(1), 0.45, 1, cls)]
// a raised glyph: soft drop shadow, tinted side, white face ([path, width, filled])
const raise = (g, cls = 'wm-a') => {
  const lay = (dx, dy, c, op) => g.map(([d, w, fill]) => w ? S(mv(d, dx, dy), c, w, op, cls, fill ? c : 'none') : P(mv(d, dx, dy), { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  return [...lay(0.25, 0.8, SH, 0.28), ...lay(0, 0.38, SN, 1), ...lay(0, 0.38, C1, 0.42), ...lay(0, 0, SN, 1)]
}
const BASE = 'M20.99 14.52A1.9 1.9 0 0 1 20.44 15.86L16.16 20.14A1.9 1.9 0 0 1 14.82 20.69L8.78 20.69A1.9 1.9 0 0 1 7.44 20.14L3.16 15.86A1.9 1.9 0 0 1 2.61 14.52L2.61 8.48A1.9 1.9 0 0 1 3.16 7.14L7.44 2.86A1.9 1.9 0 0 1 8.78 2.31L14.82 2.31A1.9 1.9 0 0 1 16.16 2.86L20.44 7.14A1.9 1.9 0 0 1 20.99 8.48Z'
const SIDE = 'M21.33 14.85A1.95 1.95 0 0 1 20.77 16.22L16.38 20.61A1.95 1.95 0 0 1 15.01 21.17L8.83 21.17A1.95 1.95 0 0 1 7.46 20.61L3.07 16.22A1.95 1.95 0 0 1 2.51 14.85L2.51 8.67A1.95 1.95 0 0 1 3.07 7.3L7.46 2.91A1.95 1.95 0 0 1 8.83 2.35L15.01 2.35A1.95 1.95 0 0 1 16.38 2.91L20.77 7.3A1.95 1.95 0 0 1 21.33 8.67ZM21.45 15.11A1.95 1.95 0 0 1 20.89 16.48L16.5 20.87A1.95 1.95 0 0 1 15.13 21.43L8.95 21.43A1.95 1.95 0 0 1 7.58 20.87L3.19 16.48A1.95 1.95 0 0 1 2.63 15.11L2.63 8.93A1.95 1.95 0 0 1 3.19 7.56L7.58 3.17A1.95 1.95 0 0 1 8.95 2.61L15.13 2.61A1.95 1.95 0 0 1 16.5 3.17L20.89 7.56A1.95 1.95 0 0 1 21.45 8.93ZM21.57 15.37A1.95 1.95 0 0 1 21.01 16.74L16.62 21.13A1.95 1.95 0 0 1 15.25 21.69L9.07 21.69A1.95 1.95 0 0 1 7.7 21.13L3.31 16.74A1.95 1.95 0 0 1 2.75 15.37L2.75 9.19A1.95 1.95 0 0 1 3.31 7.82L7.7 3.43A1.95 1.95 0 0 1 9.07 2.87L15.25 2.87A1.95 1.95 0 0 1 16.62 3.43L21.01 7.82A1.95 1.95 0 0 1 21.57 9.19Z'
const GLYPH = [['M11.8 6.8V12.1', 2.8], ['M11.8 16.2V16.22', 3.1]]
export default function render() {
  return [DEFS, ...ground(12.1, 21.9, 7.6), ...solid(BASE, SIDE),
    ...raise(GLYPH),
    S('M4.5 9.7V8.6L8.7 4.35H9.8', SN, 0.85, 0.75, 'wm-shine'),
  ]
}
