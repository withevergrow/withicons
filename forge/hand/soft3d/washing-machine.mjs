// forge/hand/soft3d/washing-machine.mjs: a straight front view of a white washing machine: control strip with a dial and a display, round chrome door, blue water behind the glass.
const N = 'washing-machine'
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
const C1 = v('c1', '#EDF1F8'), SH = v('shadow', '#2A3348'), SN = v('shine', '#FFFFFF'), C2 = v('c2', '#3E9BF0'), C3 = v('c3', '#5B667C')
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
const BASE = 'M5.8 1.9H17.8A2.4 2.4 0 0 1 20.2 4.3V18.2A2.4 2.4 0 0 1 17.8 20.6H5.8A2.4 2.4 0 0 1 3.4 18.2V4.3A2.4 2.4 0 0 1 5.8 1.9Z'
const SIDE = 'M5.78 1.93H18.06A2.46 2.46 0 0 1 20.52 4.39V18.62A2.46 2.46 0 0 1 18.06 21.08H5.78A2.46 2.46 0 0 1 3.32 18.62V4.39A2.46 2.46 0 0 1 5.78 1.93ZM5.9 2.19H18.18A2.46 2.46 0 0 1 20.64 4.65V18.88A2.46 2.46 0 0 1 18.18 21.34H5.9A2.46 2.46 0 0 1 3.44 18.88V4.65A2.46 2.46 0 0 1 5.9 2.19ZM6.02 2.45H18.3A2.46 2.46 0 0 1 20.76 4.91V19.14A2.46 2.46 0 0 1 18.3 21.6H6.02A2.46 2.46 0 0 1 3.56 19.14V4.91A2.46 2.46 0 0 1 6.02 2.45Z'
export default function render() {
  return [DEFS,
    ...ground(12, 21.8, 8.6),
    // feet, cabinet
    P(rr(5.2, 20.2, 3, 1.7, 0.7) + rr(15.8, 20.2, 3, 1.7, 0.7), { fill: C3 }),
    ...solid(BASE, SIDE), S(BASE, SH, 0.35, 0.28),
    // control strip: seam, dial, display
    S('M4.3 6.9H19.3', SH, 0.45, 0.3), S('M4.3 7.35H19.3', SN, 0.4, 0.9),
    P(ell(6.8, 4.95, 1.2), { fill: SH, 'fill-opacity': 0.25 }), P(ell(6.7, 4.6, 1.2), { fill: C3 }), P(ell(6.7, 4.6, 1.2), { fill: u(0) }), S('M6.7 4.4V3.9', SN, 0.5),
    P(rr(12.4, 3.5, 5.6, 2.2, 0.8), { fill: C3 }), S('M13.7 4.6H15.4', C2, 0.8),
    // door: chrome ring, glass, water with one wave, glint
    P(ell(11.95, 14.35, 5.3), { fill: SH, 'fill-opacity': 0.22 }, 'wm-a'),
    P(ell(11.8, 13.8, 5.3), { fill: C3 }, 'wm-a'), P(ell(11.8, 13.8, 5.3), { fill: SN, 'fill-opacity': 0.5 }, 'wm-a'), P(ell(11.8, 13.8, 5.3), { fill: u(0) }, 'wm-a'),
    P(ell(11.8, 13.8, 3.9), { fill: C3 }, 'wm-a'),
    P('M7.9 13.8C9.2 12.8 10.5 12.8 11.8 13.8C13.1 14.8 14.4 14.8 15.7 13.8A3.9 3.9 0 0 1 7.9 13.8Z', { fill: C2 }, 'wm-a'),
    P(ell(11.8, 13.8, 3.9), { fill: u(0) }, 'wm-a'), S(ell(11.8, 13.8, 3.9), SH, 0.4, 0.35, 'wm-a'),
    S('M9.05 12.7A3 3 0 0 1 10.7 11.05', SN, 0.7, 0.9, 'wm-shine'),
  ]
}
