// forge/hand/soft3d/map-pin-off.mjs: the family's map pin switched off: grey with its white dot, and the small red off badge at the lower right.
const N = 'map-pin-off'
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
const C1 = v('c1', '#98A3B5'), SH = v('shadow', '#242B3A'), SN = v('shine', '#FFFFFF')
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
// the "off" badge (same as camera-off): a glossy red button with a white bar, standing in front of the whole object
const RED = v('accent', '#E8392E')
const badge = (cx, cy, r = 3.3) => {
  const d = ell(cx, cy, r), w = [1, 2, 3].map(n => mv(d, n * 0.12, n * 0.22)).join('')
  return [
    P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'), P(ell(cx + 0.25, cy + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
    P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
    P(w, { fill: RED }, 'wm-s'), P(w, { fill: SH, 'fill-opacity': 0.3 }, 'wm-s'), P(d, { fill: RED }, 'wm-s'), P(d, { fill: u(0) }, 'wm-s'),
    S(`M${f(cx - r * 0.5)} ${f(cy + r * 0.5)}L${f(cx + r * 0.5)} ${f(cy - r * 0.5)}`, SH, 1.35, 0.25, 'wm-s'),
    S(`M${f(cx - r * 0.52)} ${f(cy + r * 0.42)}L${f(cx + r * 0.48)} ${f(cy - r * 0.58)}`, SN, 1.3, 1, 'wm-s'),
    S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
  ]
}
const BASE = 'M10.6 20.9C8.5 18.8 3.9 14.6 3.9 9.8A7.9 7.9 0 0 1 19.7 9.8C19.7 14.6 15.1 18.8 13 20.9Q11.8 22 10.6 20.9Z'
const SIDE = 'M10.69 21.39C8.54 19.24 3.83 14.93 3.83 10.02A8.09 8.09 0 0 1 20.01 10.02C20.01 14.93 15.3 19.24 13.15 21.39Q11.92 22.51 10.69 21.39ZM10.81 21.65C8.66 19.5 3.95 15.19 3.95 10.28A8.09 8.09 0 0 1 20.13 10.28C20.13 15.19 15.42 19.5 13.27 21.65Q12.04 22.77 10.81 21.65ZM10.93 21.91C8.78 19.76 4.07 15.45 4.07 10.54A8.09 8.09 0 0 1 20.25 10.54C20.25 15.45 15.54 19.76 13.39 21.91Q12.16 23.03 10.93 21.91Z'
const GLYPH = [['M8.4 9.9A3.4 3.4 0 1 1 15.2 9.9A3.4 3.4 0 1 1 8.4 9.9Z', 0, 1]]
export default function render() {
  return [DEFS, ...ground(12.1, 22, 4.6), ...solid(BASE, SIDE),
    ...raise(GLYPH),
    S('M5.65 8.7A6.2 6.2 0 0 1 10 3.95', SN, 0.85, 0.75, 'wm-shine'),
    ...badge(17.6, 17.6),
  ]
}
