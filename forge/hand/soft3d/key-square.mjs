// forge/hand/soft3d/key-square.mjs: a glossy purple rounded square tile with a crisp raised white key (same base as its whole family).
const N = 'key-square'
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
const C1 = v('c1', '#8A63E8'), SH = v('shadow', '#2E1A66'), SN = v('shine', '#FFFFFF')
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
const BASE = 'M7.8 2.6H15.8A5 5 0 0 1 20.8 7.6V15.6A5 5 0 0 1 15.8 20.6H7.8A5 5 0 0 1 2.8 15.6V7.6A5 5 0 0 1 7.8 2.6Z'
const SIDE = 'M7.82 2.65H16.02A5.12 5.12 0 0 1 21.14 7.77V15.96A5.12 5.12 0 0 1 16.02 21.08H7.82A5.12 5.12 0 0 1 2.7 15.96V7.77A5.12 5.12 0 0 1 7.82 2.65ZM7.94 2.91H16.14A5.12 5.12 0 0 1 21.26 8.03V16.22A5.12 5.12 0 0 1 16.14 21.34H7.94A5.12 5.12 0 0 1 2.82 16.22V8.03A5.12 5.12 0 0 1 7.94 2.91ZM8.06 3.17H16.26A5.12 5.12 0 0 1 21.38 8.29V16.48A5.12 5.12 0 0 1 16.26 21.6H8.06A5.12 5.12 0 0 1 2.94 16.48V8.29A5.12 5.12 0 0 1 8.06 3.17Z'
const GLYPH = [['M6.78 14.16A2.46 2.46 0 1 1 11.71 14.16A2.46 2.46 0 1 1 6.78 14.16ZM11.04 12.36L16.44 6.96L17.77 8.28M13.6 9.8L15.12 11.32', 2.2]]
export default function render() {
  return [DEFS, ...ground(12.1, 21.9, 9), ...solid(BASE, SIDE),
    ...raise(GLYPH),
    S('M4.7 9.4V7.6A3.1 3.1 0 0 1 7.8 4.5H9.6', SN, 0.85, 0.75, 'wm-shine'),
  ]
}
