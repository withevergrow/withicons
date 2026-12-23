// forge/hand/soft3d/gem.mjs: a brilliant-cut blue gem seen from the front: mirror-true facets, each one flat tone, over a single whole body so no gaps can show.
const N = 'gem'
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
const C1 = v('c1', '#22AEE6'), SH = v('shadow', '#0B3F78'), SN = v('shine', '#FFFFFF')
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
const BASE = 'M6.41 3.15A1 1 0 0 1 7.18 2.79L16.42 2.79A1 1 0 0 1 17.19 3.15L21.44 8.3A1 1 0 0 1 21.44 9.58L12.49 20.21A0.9 0.9 0 0 1 11.11 20.21L2.16 9.58A1 1 0 0 1 2.16 8.3Z'
const SIDE = 'M6.4 3.21A1.02 1.02 0 0 1 7.19 2.84L16.65 2.84A1.02 1.02 0 0 1 17.44 3.21L21.79 8.48A1.02 1.02 0 0 1 21.79 9.79L12.63 20.68A0.92 0.92 0 0 1 11.21 20.68L2.05 9.79A1.02 1.02 0 0 1 2.05 8.48ZM6.52 3.47A1.02 1.02 0 0 1 7.31 3.1L16.77 3.1A1.02 1.02 0 0 1 17.56 3.47L21.91 8.74A1.02 1.02 0 0 1 21.91 10.05L12.75 20.94A0.92 0.92 0 0 1 11.33 20.94L2.17 10.05A1.02 1.02 0 0 1 2.17 8.74ZM6.64 3.73A1.02 1.02 0 0 1 7.43 3.36L16.89 3.36A1.02 1.02 0 0 1 17.68 3.73L22.03 9A1.02 1.02 0 0 1 22.03 10.31L12.87 21.2A0.92 0.92 0 0 1 11.45 21.2L2.29 10.31A1.02 1.02 0 0 1 2.29 9Z'
// [facet, light (+) or shade (-)]
const FACETS = [['M2.2 9L7 3.2L7.9 9Z', 0.5], ['M7 3.2L11.8 3.2L7.9 9Z', 0.28], ['M7.9 9L11.8 3.2L15.7 9Z', 0.62], ['M11.8 3.2L16.6 3.2L15.7 9Z', 0.16], ['M16.6 3.2L15.7 9L21.4 9Z', 0], ['M2.2 9L7.9 9L11.8 20.4Z', 0.2], ['M7.9 9L15.7 9L11.8 20.4Z', 0.04], ['M15.7 9L21.4 9L11.8 20.4Z', -0.26]]
export default function render() {
  return [DEFS,
    ...ground(12, 21.9, 5.8, 1), P(SIDE, { fill: C1 }), P(SIDE, { fill: SH, 'fill-opacity': 0.42 }), P(BASE, { fill: C1 }),
    ...FACETS.filter(([, o]) => o).map(([d, o]) => P(d, { fill: o > 0 ? SN : SH, 'fill-opacity': Math.abs(o) })),
    // lit cut edges, bevel
    S('M2.2 9H21.4M7 3.2L7.9 9L11.8 20.4L15.7 9L16.6 3.2M7.9 9L11.8 3.2L15.7 9', SN, 0.3, 0.55), S(BASE, u(1), 0.5),
    S('M4.2 7.9L6.7 4.7', SN, 0.7, 0.9, 'wm-shine'),
  ]
}
