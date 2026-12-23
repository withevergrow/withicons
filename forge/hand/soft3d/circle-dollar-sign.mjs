// forge/hand/soft3d/circle-dollar-sign.mjs: a gold coin: raised rim, sunken face and a raised pale dollar sign.
const N = 'circle-dollar-sign'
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
// a raised glyph: soft drop shadow, tinted side, white face ([path, width, filled])
const raise = (g, cls = 'wm-a') => {
  const lay = (dx, dy, c, op) => g.map(([d, w, fill]) => w ? S(mv(d, dx, dy), c, w, op, cls, fill ? c : 'none') : P(mv(d, dx, dy), { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  return [...lay(0.25, 0.8, SH, 0.28), ...lay(0, 0.38, SN, 1), ...lay(0, 0.38, C1, 0.42), ...lay(0, 0, SN, 1)]
}
const BASE = 'M2.6 11.4A9.2 9.2 0 1 1 21 11.4A9.2 9.2 0 1 1 2.6 11.4Z'
const SIDE = 'M2.5 11.66A9.42 9.42 0 1 1 21.34 11.66A9.42 9.42 0 1 1 2.5 11.66ZM2.62 11.92A9.42 9.42 0 1 1 21.46 11.92A9.42 9.42 0 1 1 2.62 11.92ZM2.74 12.18A9.42 9.42 0 1 1 21.58 12.18A9.42 9.42 0 1 1 2.74 12.18Z'
const GLYPH = [['M14.2 9.56C13.88 8.6 13 8.2 11.8 8.2C10.36 8.2 9.4 8.84 9.4 9.8C9.4 10.92 10.52 11.16 11.8 11.4C13.08 11.64 14.2 11.88 14.2 13C14.2 13.96 13.24 14.6 11.8 14.6C10.6 14.6 9.72 14.2 9.4 13.24M11.8 6.84V8.2M11.8 14.6V15.96', 1.96]]
export default function render() {
  return [DEFS, ...ground(12, 21.9, 7.6), ...solid(BASE, SIDE),
    // the coin's sunken face inside its rim
    S('M4.95 11.65A7 7 0 1 1 18.95 11.65A7 7 0 1 1 4.95 11.65Z', SN, 0.6, 0.6), P('M4.8 11.4A7 7 0 1 1 18.8 11.4A7 7 0 1 1 4.8 11.4Z', { fill: C1 }), P('M4.8 11.4A7 7 0 1 1 18.8 11.4A7 7 0 1 1 4.8 11.4Z', { fill: SH, 'fill-opacity': 0.4 }),
    P('M5.35 11.75A6.65 6.65 0 1 1 18.65 11.75A6.65 6.65 0 1 1 5.35 11.75Z', { fill: C1 }), P('M5.35 11.75A6.65 6.65 0 1 1 18.65 11.75A6.65 6.65 0 1 1 5.35 11.75Z', { fill: SH, 'fill-opacity': 0.12 }),
    ...raise(GLYPH),
    S('M3.95 9.3A8.2 8.2 0 0 1 10 3.4', SN, 0.6, 0.75, 'wm-shine'),
  ]
}
