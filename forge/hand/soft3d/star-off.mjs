// forge/hand/soft3d/star-off.mjs: the plump star switched off: grey, with the small red off badge on its lower-right point.
const N = 'star-off'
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
const BASE = 'M10.32 2.81A1.7 1.7 0 0 1 13.28 2.81L15.33 6.43A1.3 1.3 0 0 0 16.2 7.06L20.27 7.89A1.7 1.7 0 0 1 21.19 10.7L18.38 13.77A1.3 1.3 0 0 0 18.05 14.8L18.52 18.93A1.7 1.7 0 0 1 16.12 20.67L12.34 18.94A1.3 1.3 0 0 0 11.26 18.94L7.48 20.67A1.7 1.7 0 0 1 5.08 18.93L5.55 14.8A1.3 1.3 0 0 0 5.22 13.77L2.41 10.7A1.7 1.7 0 0 1 3.33 7.89L7.4 7.06A1.3 1.3 0 0 0 8.27 6.43Z'
const SIDE = 'M10.4 2.86A1.74 1.74 0 0 1 13.44 2.86L15.53 6.57A1.33 1.33 0 0 0 16.43 7.21L20.59 8.06A1.74 1.74 0 0 1 21.54 10.94L18.66 14.08A1.33 1.33 0 0 0 18.32 15.14L18.8 19.37A1.74 1.74 0 0 1 16.34 21.15L12.47 19.38A1.33 1.33 0 0 0 11.37 19.38L7.5 21.15A1.74 1.74 0 0 1 5.04 19.37L5.52 15.14A1.33 1.33 0 0 0 5.18 14.08L2.3 10.94A1.74 1.74 0 0 1 3.25 8.06L7.41 7.21A1.33 1.33 0 0 0 8.31 6.57ZM10.52 3.12A1.74 1.74 0 0 1 13.56 3.12L15.65 6.83A1.33 1.33 0 0 0 16.55 7.47L20.71 8.32A1.74 1.74 0 0 1 21.66 11.2L18.78 14.34A1.33 1.33 0 0 0 18.44 15.4L18.92 19.63A1.74 1.74 0 0 1 16.46 21.41L12.59 19.64A1.33 1.33 0 0 0 11.49 19.64L7.62 21.41A1.74 1.74 0 0 1 5.16 19.63L5.64 15.4A1.33 1.33 0 0 0 5.3 14.34L2.42 11.2A1.74 1.74 0 0 1 3.37 8.32L7.53 7.47A1.33 1.33 0 0 0 8.43 6.83ZM10.64 3.38A1.74 1.74 0 0 1 13.68 3.38L15.77 7.09A1.33 1.33 0 0 0 16.67 7.73L20.83 8.58A1.74 1.74 0 0 1 21.78 11.46L18.9 14.6A1.33 1.33 0 0 0 18.56 15.66L19.04 19.89A1.74 1.74 0 0 1 16.58 21.67L12.71 19.9A1.33 1.33 0 0 0 11.61 19.9L7.74 21.67A1.74 1.74 0 0 1 5.28 19.89L5.76 15.66A1.33 1.33 0 0 0 5.42 14.6L2.54 11.46A1.74 1.74 0 0 1 3.49 8.58L7.65 7.73A1.33 1.33 0 0 0 8.55 7.09Z'
export default function render() {
  return [DEFS, ...ground(12.1, 21.9, 7.6), ...solid(BASE, SIDE),
    S('M9.35 7.9L10.65 5.1', SN, 0.85, 0.75, 'wm-shine'),
    ...badge(18, 17.8),
  ]
}
