// forge/hand/soft3d/bookmark-check.mjs: a glossy green puffy bookmark ribbon with a crisp raised white check (same base as its whole family).
const N = 'bookmark-check'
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
const C1 = v('c1', '#2BB566'), SH = v('shadow', '#0B4527'), SN = v('shine', '#FFFFFF')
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
const BASE = 'M4.8 4.8A2.6 2.6 0 0 1 7.4 2.2L16.2 2.2A2.6 2.6 0 0 1 18.8 4.8L18.8 19.5A1 1 0 0 1 17.23 20.33L12.31 16.95A0.9 0.9 0 0 0 11.29 16.95L6.37 20.33A1 1 0 0 1 4.8 19.5Z'
const SIDE = 'M4.75 4.9A2.66 2.66 0 0 1 7.41 2.24L16.43 2.24A2.66 2.66 0 0 1 19.09 4.9L19.09 19.95A1.02 1.02 0 0 1 17.48 20.8L12.44 17.34A0.92 0.92 0 0 0 11.4 17.34L6.36 20.8A1.02 1.02 0 0 1 4.75 19.95ZM4.87 5.16A2.66 2.66 0 0 1 7.53 2.5L16.55 2.5A2.66 2.66 0 0 1 19.21 5.16L19.21 20.21A1.02 1.02 0 0 1 17.6 21.06L12.56 17.6A0.92 0.92 0 0 0 11.52 17.6L6.48 21.06A1.02 1.02 0 0 1 4.87 20.21ZM4.99 5.42A2.66 2.66 0 0 1 7.65 2.76L16.67 2.76A2.66 2.66 0 0 1 19.33 5.42L19.33 20.47A1.02 1.02 0 0 1 17.72 21.32L12.68 17.86A0.92 0.92 0 0 0 11.64 17.86L6.6 21.32A1.02 1.02 0 0 1 4.99 20.47Z'
const GLYPH = [['M8.48 10.16L10.91 12.51L15.47 7.42', 2.38]]
export default function render() {
  return [DEFS, ...ground(12.1, 22, 6.4), ...solid(BASE, SIDE),
    ...raise(GLYPH),
    S('M6.35 7V5.4A1.6 1.6 0 0 1 7.95 3.8H9.2', SN, 0.85, 0.75, 'wm-shine'),
  ]
}
