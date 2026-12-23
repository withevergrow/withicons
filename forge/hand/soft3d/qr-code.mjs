// forge/hand/soft3d/qr-code.mjs: a crisp white tile with the QR drawing of scan-qr-code: three finder squares and a small module checker, all on one even grid.
const N = 'qr-code'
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
const C1 = v('c1', '#EDF1F8'), SH = v('shadow', '#2A3348'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#1D2130')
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
const BASE = 'M5.8 2.6H17.8A3 3 0 0 1 20.8 5.6V17.6A3 3 0 0 1 17.8 20.6H5.8A3 3 0 0 1 2.8 17.6V5.6A3 3 0 0 1 5.8 2.6Z'
const SIDE = 'M5.78 2.65H18.06A3.07 3.07 0 0 1 21.14 5.72V18.01A3.07 3.07 0 0 1 18.06 21.08H5.78A3.07 3.07 0 0 1 2.7 18.01V5.72A3.07 3.07 0 0 1 5.78 2.65ZM5.9 2.91H18.18A3.07 3.07 0 0 1 21.26 5.98V18.27A3.07 3.07 0 0 1 18.18 21.34H5.9A3.07 3.07 0 0 1 2.82 18.27V5.98A3.07 3.07 0 0 1 5.9 2.91ZM6.02 3.17H18.3A3.07 3.07 0 0 1 21.38 6.24V18.53A3.07 3.07 0 0 1 18.3 21.6H6.02A3.07 3.07 0 0 1 2.94 18.53V6.24A3.07 3.07 0 0 1 6.02 3.17Z'
// one finder square on a grid of modules (m = 1.92)
const eye = (x, y) => [P(rr(x, y, 5.76, 5.76, 1.1), { fill: INK }, 'wm-a'), P(rr(x + 1.25, y + 1.25, 3.26, 3.26, 0.5), { fill: C1 }, 'wm-a'), P(rr(x + 2.06, y + 2.06, 1.64, 1.64, 0.3), { fill: INK }, 'wm-a')]
export default function render() {
  return [DEFS,
    ...ground(12.1, 21.9, 9), ...solid(BASE, SIDE), S(BASE, SH, 0.35, 0.3),
    ...eye(5.08, 4.88), ...eye(12.76, 4.88), ...eye(5.08, 12.56),
    P([[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]].map(([i, j]) => rr(12.76 + i * 1.92, 12.56 + j * 1.92, 1.92, 1.92, 0.25)).join(''), { fill: INK }, 'wm-a'),
    S('M3.75 8V6.1A2.5 2.5 0 0 1 6.2 3.6H9', SN, 0.6, 0.95, 'wm-shine'),
  ]
}
