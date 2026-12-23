// forge/hand/soft3d/square-terminal.mjs: a dark square console tile: slate frame, sunken black screen, green prompt and white cursor.
const N = 'square-terminal'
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
const C1 = v('c1', '#454E63'), SH = v('shadow', '#0E121C'), SN = v('shine', '#FFFFFF'), C2 = v('c2', '#4ADE80'), INK = v('c4', '#171C28')
// 0 pillow light from the upper left, 1 bevel: lit upper-left edge, shaded lower-right edge
const DEFS = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.48), stop(0.4, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.75), stop(0.45, SN, 0.1), stop(0.6, SH, 0.05), stop(1, SH, 0.3)]],
]]
const ground = (cx, cy, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a glossy solid: thickness to the lower right, face, pillow light, bevel
const solid = (d, side, c = C1, cls = 'wm-k') => [P(side, { fill: c }, cls), P(side, { fill: SH, 'fill-opacity': 0.42 }, cls),
  P(d, { fill: c }, cls), P(d, { fill: u(0) }, cls), S(d, u(1), 0.45, 1, cls)]
const SIDE = 'M7.82 2.65H16.02A5.12 5.12 0 0 1 21.14 7.77V15.96A5.12 5.12 0 0 1 16.02 21.08H7.82A5.12 5.12 0 0 1 2.7 15.96V7.77A5.12 5.12 0 0 1 7.82 2.65ZM7.94 2.91H16.14A5.12 5.12 0 0 1 21.26 8.03V16.22A5.12 5.12 0 0 1 16.14 21.34H7.94A5.12 5.12 0 0 1 2.82 16.22V8.03A5.12 5.12 0 0 1 7.94 2.91ZM8.06 3.17H16.26A5.12 5.12 0 0 1 21.38 8.29V16.48A5.12 5.12 0 0 1 16.26 21.6H8.06A5.12 5.12 0 0 1 2.94 16.48V8.29A5.12 5.12 0 0 1 8.06 3.17Z'
const BASE = 'M7.8 2.6H15.8A5 5 0 0 1 20.8 7.6V15.6A5 5 0 0 1 15.8 20.6H7.8A5 5 0 0 1 2.8 15.6V7.6A5 5 0 0 1 7.8 2.6Z', SCREEN = 'M8 4.6H15.6A3.2 3.2 0 0 1 18.8 7.8V15.4A3.2 3.2 0 0 1 15.6 18.6H8A3.2 3.2 0 0 1 4.8 15.4V7.8A3.2 3.2 0 0 1 8 4.6Z'
export default function render() {
  return [DEFS, ...ground(12.1, 21.9, 9), ...solid(BASE, SIDE),
    // the dark glass, sunk into the frame
    S(mv(SCREEN, 0.1, 0.2), SN, 0.5, 0.3), P(SCREEN, { fill: INK }), S(SCREEN, SH, 0.4, 0.6),
    // the prompt and its cursor
    S(mv('M7.8 8.4L11 11.6L7.8 14.8', 0.15, 0.4), C2, 2.3, 0.35, 'wm-a'), S('M7.8 8.4L11 11.6L7.8 14.8', C2, 2.3, 1, 'wm-a'),
    S(mv('M13 14.8H15.8', 0.15, 0.4), SN, 2.3, 0.35, 'wm-a'), S('M13 14.8H15.8', SN, 2.3, 1, 'wm-a'),
    S('M3.9 8.8V7.6A3.9 3.9 0 0 1 7.8 3.7H9.2', SN, 0.7, 0.6, 'wm-shine'),
  ]
}
