// forge/hand/soft3d/shield-off.mjs: the family's puffy shield switched off: grey, with the small red off badge on its lower-right corner.
const N = 'shield-off'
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
const BASE = 'M10.9 2.45Q11.8 2.05 12.7 2.45L18.5 4.8Q19.8 5.35 19.8 6.75V11.4C19.8 16 16.9 19.2 12.7 20.95Q11.8 21.3 10.9 20.95C6.7 19.2 3.8 16 3.8 11.4V6.75Q3.8 5.35 5.1 4.8Z'
const SIDE = 'M11 2.49Q11.92 2.08 12.84 2.49L18.78 4.9Q20.11 5.46 20.11 6.9V11.66C20.11 16.37 17.14 19.64 12.84 21.44Q11.92 21.8 11 21.44C6.7 19.64 3.73 16.37 3.73 11.66V6.9Q3.73 5.46 5.06 4.9ZM11.12 2.75Q12.04 2.34 12.96 2.75L18.9 5.16Q20.23 5.72 20.23 7.16V11.92C20.23 16.63 17.26 19.9 12.96 21.7Q12.04 22.06 11.12 21.7C6.82 19.9 3.85 16.63 3.85 11.92V7.16Q3.85 5.72 5.18 5.16ZM11.24 3.01Q12.16 2.6 13.08 3.01L19.02 5.42Q20.35 5.98 20.35 7.42V12.18C20.35 16.89 17.38 20.16 13.08 21.96Q12.16 22.32 11.24 21.96C6.94 20.16 3.97 16.89 3.97 12.18V7.42Q3.97 5.98 5.3 5.42Z'
export default function render() {
  return [DEFS, ...ground(12.1, 22, 5.6), ...solid(BASE, SIDE),
    S('M5.4 9V7.1Q5.4 6.25 6.2 5.9L8.4 5.05', SN, 0.85, 0.75, 'wm-shine'),
    ...badge(18, 17.8),
  ]
}
