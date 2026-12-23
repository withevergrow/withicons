// forge/hand/soft3d/bandage.mjs: a sticking plaster laid corner to corner: one whole rounded strap, a raised pale pad in the middle with four dots, air holes on the straps.
const N = 'bandage'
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
const C1 = v('c1', '#F0A877'), SH = v('shadow', '#7A3A1C'), SN = v('shine', '#FFFFFF'), C2 = v('tint', '#FFE9D6')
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
const BASE = 'M3.67 13.55L13.85 3.37A4.2 4.2 0 0 1 19.79 3.37L19.93 3.51A4.2 4.2 0 0 1 19.93 9.45L9.75 19.63A4.2 4.2 0 0 1 3.81 19.63L3.67 19.49A4.2 4.2 0 0 1 3.67 13.55Z'
const SIDE = 'M3.59 13.86L14.02 3.43A4.3 4.3 0 0 1 20.1 3.43L20.25 3.58A4.3 4.3 0 0 1 20.25 9.66L9.82 20.09A4.3 4.3 0 0 1 3.74 20.09L3.59 19.94A4.3 4.3 0 0 1 3.59 13.86ZM3.71 14.12L14.14 3.69A4.3 4.3 0 0 1 20.22 3.69L20.37 3.84A4.3 4.3 0 0 1 20.37 9.92L9.94 20.35A4.3 4.3 0 0 1 3.86 20.35L3.71 20.2A4.3 4.3 0 0 1 3.71 14.12ZM3.83 14.38L14.26 3.95A4.3 4.3 0 0 1 20.34 3.95L20.49 4.1A4.3 4.3 0 0 1 20.49 10.18L10.06 20.61A4.3 4.3 0 0 1 3.98 20.61L3.83 20.46A4.3 4.3 0 0 1 3.83 14.38Z'
const PAD = 'M7.49 11.15L11.45 7.19A1.1 1.1 0 0 1 13 7.19L16.11 10.3A1.1 1.1 0 0 1 16.11 11.85L12.15 15.81A1.1 1.1 0 0 1 10.6 15.81L7.49 12.7A1.1 1.1 0 0 1 7.49 11.15Z'
export default function render() {
  return [DEFS,
    ...ground(12, 21.9, 7.4), ...solid(BASE, SIDE),
    // air holes
    P('M14.86 6.06A0.55 0.55 0 1 1 15.96 6.06A0.55 0.55 0 1 1 14.86 6.06ZM5.81 15.11A0.55 0.55 0 1 1 6.91 15.11A0.55 0.55 0 1 1 5.81 15.11ZM16.69 7.89A0.55 0.55 0 1 1 17.79 7.89A0.55 0.55 0 1 1 16.69 7.89ZM7.64 16.94A0.55 0.55 0 1 1 8.74 16.94A0.55 0.55 0 1 1 7.64 16.94ZM17.33 5.42A0.55 0.55 0 1 1 18.43 5.42A0.55 0.55 0 1 1 17.33 5.42ZM5.17 17.58A0.55 0.55 0 1 1 6.27 17.58A0.55 0.55 0 1 1 5.17 17.58Z', { fill: SH, 'fill-opacity': 0.4 }),
    // the pad and its four dots
    P(mv(PAD, 0.3, 0.75), { fill: SH, 'fill-opacity': 0.28 }), P(mv(PAD, 0.1, 0.35), { fill: C2 }), P(mv(PAD, 0.1, 0.35), { fill: SH, 'fill-opacity': 0.25 }), P(PAD, { fill: C2 }), P(PAD, { fill: u(0) }),
    P('M9.27 11.57A0.62 0.62 0 1 1 10.51 11.57A0.62 0.62 0 1 1 9.27 11.57ZM11.25 9.59A0.62 0.62 0 1 1 12.49 9.59A0.62 0.62 0 1 1 11.25 9.59ZM11.11 13.41A0.62 0.62 0 1 1 12.35 13.41A0.62 0.62 0 1 1 11.11 13.41ZM13.09 11.43A0.62 0.62 0 1 1 14.33 11.43A0.62 0.62 0 1 1 13.09 11.43Z', { fill: C1 }), 
    S('M3.67 15.53L5.79 13.41M13.71 5.49L15.41 3.79', SN, 0.75, 0.75, 'wm-shine'),
  ]
}
