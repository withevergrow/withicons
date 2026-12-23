// forge/hand/soft3d/badge-dollar-sign.mjs: a glossy green scalloped seal with a crisp raised white dollar sign (same base as its whole family).
const N = 'badge-dollar-sign'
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
const BASE = 'M9.28 3.47A2.85 2.85 0 0 1 14.32 3.47A1.1 1.1 0 0 0 15.62 4.01A2.85 2.85 0 0 1 19.19 7.58A1.1 1.1 0 0 0 19.73 8.88A2.85 2.85 0 0 1 19.73 13.92A1.1 1.1 0 0 0 19.19 15.22A2.85 2.85 0 0 1 15.62 18.79A1.1 1.1 0 0 0 14.32 19.33A2.85 2.85 0 0 1 9.28 19.33A1.1 1.1 0 0 0 7.98 18.79A2.85 2.85 0 0 1 4.41 15.22A1.1 1.1 0 0 0 3.87 13.92A2.85 2.85 0 0 1 3.87 8.88A1.1 1.1 0 0 0 4.41 7.58A2.85 2.85 0 0 1 7.98 4.01A1.1 1.1 0 0 0 9.28 3.47Z'
const SIDE = 'M9.34 3.54A2.92 2.92 0 0 1 14.5 3.54A1.13 1.13 0 0 0 15.83 4.09A2.92 2.92 0 0 1 19.49 7.75A1.13 1.13 0 0 0 20.04 9.08A2.92 2.92 0 0 1 20.04 14.24A1.13 1.13 0 0 0 19.49 15.57A2.92 2.92 0 0 1 15.83 19.22A1.13 1.13 0 0 0 14.5 19.78A2.92 2.92 0 0 1 9.34 19.78A1.13 1.13 0 0 0 8.01 19.22A2.92 2.92 0 0 1 4.35 15.57A1.13 1.13 0 0 0 3.8 14.24A2.92 2.92 0 0 1 3.8 9.08A1.13 1.13 0 0 0 4.35 7.75A2.92 2.92 0 0 1 8.01 4.09A1.13 1.13 0 0 0 9.34 3.54ZM9.46 3.8A2.92 2.92 0 0 1 14.62 3.8A1.13 1.13 0 0 0 15.95 4.35A2.92 2.92 0 0 1 19.61 8.01A1.13 1.13 0 0 0 20.16 9.34A2.92 2.92 0 0 1 20.16 14.5A1.13 1.13 0 0 0 19.61 15.83A2.92 2.92 0 0 1 15.95 19.48A1.13 1.13 0 0 0 14.62 20.04A2.92 2.92 0 0 1 9.46 20.04A1.13 1.13 0 0 0 8.13 19.48A2.92 2.92 0 0 1 4.47 15.83A1.13 1.13 0 0 0 3.92 14.5A2.92 2.92 0 0 1 3.92 9.34A1.13 1.13 0 0 0 4.47 8.01A2.92 2.92 0 0 1 8.13 4.35A1.13 1.13 0 0 0 9.46 3.8ZM9.58 4.06A2.92 2.92 0 0 1 14.74 4.06A1.13 1.13 0 0 0 16.07 4.61A2.92 2.92 0 0 1 19.73 8.27A1.13 1.13 0 0 0 20.28 9.6A2.92 2.92 0 0 1 20.28 14.76A1.13 1.13 0 0 0 19.73 16.09A2.92 2.92 0 0 1 16.07 19.74A1.13 1.13 0 0 0 14.74 20.3A2.92 2.92 0 0 1 9.58 20.3A1.13 1.13 0 0 0 8.25 19.74A2.92 2.92 0 0 1 4.59 16.09A1.13 1.13 0 0 0 4.04 14.76A2.92 2.92 0 0 1 4.04 9.6A1.13 1.13 0 0 0 4.59 8.27A2.92 2.92 0 0 1 8.25 4.61A1.13 1.13 0 0 0 9.58 4.06Z'
const GLYPH = [['M14.65 9.22C14.27 8.08 13.22 7.6 11.8 7.6C10.09 7.6 8.95 8.36 8.95 9.5C8.95 10.83 10.28 11.12 11.8 11.4C13.32 11.68 14.65 11.97 14.65 13.3C14.65 14.44 13.51 15.2 11.8 15.2C10.38 15.2 9.33 14.73 8.95 13.58M11.8 5.99V7.6M11.8 15.2V16.82', 2.2]]
export default function render() {
  return [DEFS, ...ground(12, 21.9, 7.4), ...solid(BASE, SIDE),
    ...raise(GLYPH),
    S('M5.9 7.3A2.1 2.1 0 0 1 7.2 5.5', SN, 0.85, 0.75, 'wm-shine'),
  ]
}
