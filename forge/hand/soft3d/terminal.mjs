// forge/hand/soft3d/terminal.mjs: a dark terminal window: slate frame with a title bar and three lights, sunken black screen, green prompt and white cursor.
const N = 'terminal'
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
const SIDE = 'M5.06 3.47H18.78A3.48 3.48 0 0 1 22.26 6.95V17.19A3.48 3.48 0 0 1 18.78 20.67H5.06A3.48 3.48 0 0 1 1.58 17.19V6.95A3.48 3.48 0 0 1 5.06 3.47ZM5.18 3.73H18.9A3.48 3.48 0 0 1 22.38 7.21V17.45A3.48 3.48 0 0 1 18.9 20.93H5.18A3.48 3.48 0 0 1 1.7 17.45V7.21A3.48 3.48 0 0 1 5.18 3.73ZM5.3 3.99H19.02A3.48 3.48 0 0 1 22.5 7.47V17.71A3.48 3.48 0 0 1 19.02 21.19H5.3A3.48 3.48 0 0 1 1.82 17.71V7.47A3.48 3.48 0 0 1 5.3 3.99Z'
const BASE = 'M5.1 3.4H18.5A3.4 3.4 0 0 1 21.9 6.8V16.8A3.4 3.4 0 0 1 18.5 20.2H5.1A3.4 3.4 0 0 1 1.7 16.8V6.8A3.4 3.4 0 0 1 5.1 3.4Z', SCREEN = 'M5.3 7.4H18.3A2 2 0 0 1 20.3 9.4V16.6A2 2 0 0 1 18.3 18.6H5.3A2 2 0 0 1 3.3 16.6V9.4A2 2 0 0 1 5.3 7.4Z'
export default function render() {
  return [DEFS, ...ground(12.1, 21.6, 10), ...solid(BASE, SIDE),
    // window lights
    P(ell(5, 5.5, 0.75), { fill: v('c3', '#FF6B5E') }), P(ell(7.4, 5.5, 0.75), { fill: v('accent', '#F9BD3E') }), P(ell(9.8, 5.5, 0.75), { fill: C2 }),
    // the dark glass, sunk into the frame
    S(mv(SCREEN, 0.1, 0.2), SN, 0.5, 0.3), P(SCREEN, { fill: INK }), S(SCREEN, SH, 0.4, 0.6),
    // the prompt and its cursor
    S(mv('M6.7 10.1L9.7 13L6.7 15.9', 0.15, 0.4), C2, 2.3, 0.35, 'wm-a'), S('M6.7 10.1L9.7 13L6.7 15.9', C2, 2.3, 1, 'wm-a'),
    S(mv('M12 15.9H15.6', 0.15, 0.4), SN, 2.3, 0.35, 'wm-a'), S('M12 15.9H15.6', SN, 2.3, 1, 'wm-a'),
    S('M12.6 4.35H18.6', SN, 0.7, 0.6, 'wm-shine'),
  ]
}
