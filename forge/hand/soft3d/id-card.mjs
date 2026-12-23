// forge/hand/soft3d/id-card.mjs: a white identity card: blue header with a lanyard slot, a photo of a person on the left and three text lines on the right.
const N = 'id-card'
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
const C1 = v('c1', '#EDF1F8'), SH = v('shadow', '#2A3348'), SN = v('shine', '#FFFFFF'), C2 = v('c2', '#3C82F0'), C3 = v('c3', '#9AA7BD'), TI = v('tint', '#CFE2FF')
// 0 pillow light from the upper left, 1 bevel: lit upper-left edge, shaded lower-right edge
const DEFS = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.48), stop(0.4, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.75), stop(0.45, SN, 0.1), stop(0.6, SH, 0.05), stop(1, SH, 0.3)]],
]]
const ground = (cx, cy, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a glossy solid: thickness to the lower right, face, pillow light, bevel
const solid = (d, side, c = C1, cls = 'wm-k') => [P(side, { fill: c }, cls), P(side, { fill: SH, 'fill-opacity': 0.42 }, cls),
  P(d, { fill: c }, cls), P(d, { fill: u(0) }, cls), S(d, u(1), 0.45, 1, cls)]
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const BASE = 'M4.4 4H19.2A2.4 2.4 0 0 1 21.6 6.4V16.8A2.4 2.4 0 0 1 19.2 19.2H4.4A2.4 2.4 0 0 1 2 16.8V6.4A2.4 2.4 0 0 1 4.4 4Z'
const SIDE = 'M4.34 4.08H19.5A2.46 2.46 0 0 1 21.96 6.54V17.19A2.46 2.46 0 0 1 19.5 19.64H4.34A2.46 2.46 0 0 1 1.88 17.19V6.54A2.46 2.46 0 0 1 4.34 4.08ZM4.46 4.34H19.62A2.46 2.46 0 0 1 22.08 6.8V17.45A2.46 2.46 0 0 1 19.62 19.9H4.46A2.46 2.46 0 0 1 2 17.45V6.8A2.46 2.46 0 0 1 4.46 4.34ZM4.58 4.6H19.74A2.46 2.46 0 0 1 22.2 7.06V17.71A2.46 2.46 0 0 1 19.74 20.16H4.58A2.46 2.46 0 0 1 2.12 17.71V7.06A2.46 2.46 0 0 1 4.58 4.6Z'
const HEAD = 'M4.4 4H19.2A2.4 2.4 0 0 1 21.6 6.4V8.5H2V6.4A2.4 2.4 0 0 1 4.4 4Z'
export default function render() {
  return [DEFS,
    ...ground(12, 21.6, 9.4),
    ...solid(BASE, SIDE), S(BASE, SH, 0.35, 0.28),
    // header with the lanyard slot
    S('M2.2 8.85H21.4', SH, 0.5, 0.16), P(HEAD, { fill: C2 }), P(HEAD, { fill: u(0) }), S(BASE, u(1), 0.45),
    P(rr(9.3, 5.4, 5, 1.6, 0.8), { fill: SH, 'fill-opacity': 0.55 }), S('M10.2 7.15H13.4', SN, 0.35, 0.6),
    // the photo
    P(rr(4, 10.1, 6.8, 7.4, 1.4), { fill: TI }, 'wm-a'),
    P('M4.7 17.5C4.7 15.4 5.7 14.4 7.4 14.4C9.1 14.4 10.1 15.4 10.1 17.5Z', { fill: C2 }, 'wm-a'),
    P(ell(7.5, 12.55, 1.65), { fill: SH, 'fill-opacity': 0.18 }, 'wm-a'), P(ell(7.4, 12.25, 1.65), { fill: C2 }, 'wm-a'), P(ell(7.4, 12.25, 1.65), { fill: u(0) }, 'wm-a'),
    // the text lines
    S('M13.6 11.3H18.8', C2, 1.5), S('M13.6 13.9H18.4M13.6 16.4H16.6', C3, 1.3),
    S('M3.4 7V6.6A1.4 1.4 0 0 1 4.8 5.2H7', SN, 0.6, 0.8, 'wm-shine'),
  ]
}
