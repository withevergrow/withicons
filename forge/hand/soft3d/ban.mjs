// forge/hand/soft3d/ban.mjs: a prohibition sign: a fat glossy red ring and slash in one piece over a pale plate.
const N = 'ban'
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
const C1 = v('c1', '#E8434A'), SH = v('shadow', '#5E0F1C'), SN = v('shine', '#FFFFFF'), TI = v('tint', '#FBE9EA')
// 0 pillow light from the upper left, 1 bevel: lit upper-left edge, shaded lower-right edge
const DEFS = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.48), stop(0.4, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.75), stop(0.45, SN, 0.1), stop(0.6, SH, 0.05), stop(1, SH, 0.3)]],
]]
const ground = (cx, cy, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
const RING = 'M4.1 11.4A7.7 7.7 0 1 1 19.5 11.4A7.7 7.7 0 1 1 4.1 11.4Z', SLASH = 'M6.36 5.96L17.24 16.84'
const SIGN = RING + SLASH
export default function render() {
  return [DEFS, ...ground(12, 21.9, 7.6),
    P('M4.1 11.4A7.7 7.7 0 1 1 19.5 11.4A7.7 7.7 0 1 1 4.1 11.4Z', { fill: TI }), 
    // shadow the sign drops on the plate, then its thickness, face and light
    S('M7.5 8.2L16.2 16.9', SH, 3, 0.16), S(mv(SIGN, 0.4, 0.8), C1, 3.1), S(mv(SIGN, 0.4, 0.8), SH, 3.1, 0.42),
    S(SIGN, C1, 3.1), S(SIGN, u(0), 3.1),
    S('M4 9.6A8 8 0 0 1 9.6 3.75', SN, 0.8, 0.75, 'wm-shine'), S('M8 6.9L10.8 9.7', SN, 0.7, 0.5, 'wm-shine'),
  ]
}
