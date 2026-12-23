// forge/hand/soft3d/mic-vocal.mjs: a handheld singing microphone on the diagonal: round silver mesh grille, collar ring, tapered graphite handle.
const N = 'mic-vocal'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.75, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.15 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a pillowy solid: wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.32 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: 4, y1: 2, x2: 20, y2: 22 }, [stop(0, SN, 0.3), stop(0.42, SN, 0.03), stop(0.62, SH, 0), stop(1, SH, 0.1)]],
]]
export default function render() {
  return [GR(),
    ...ground(10.6, 21.8, 7.4),
    ...solid('M10.64 9Q10.96 8.62 11.32 8.97L14.43 12.08Q14.78 12.44 14.4 12.76L5.84 19.92Q4.78 20.82 3.79 19.83L3.57 19.61Q2.58 18.62 3.48 17.56Z', v('c1', '#535B6B'), 'wm-k', 1, 0.2, 0.45, 0.65),
    S('M9.41 12.15L4.81 17.46', SN, 0.7, 0.5, 'wm-shine'),
    P('M10.18 13.5L10.26 13.57A0.8 0.8 45 0 1 10.26 14.7L9.27 15.69A0.8 0.8 45 0 1 8.13 15.69L8.06 15.62A0.8 0.8 45 0 1 8.06 14.49L9.05 13.5A0.8 0.8 45 0 1 10.18 13.5Z', { fill: v('c2', '#C3CAD6') }),
    ...solid(ell(15.7, 7.7, 5.2), v('c2', '#C3CAD6'), 'wm-k', 0, 0.25, 0.3, 0.6),
    S('M16.37 2.79L11.39 7.77M17.91 3.37L12.45 8.83M19.12 4.28L13.51 9.89M20.03 5.49L14.57 10.95M20.61 7.03L15.63 12.01M15.03 2.79L20.61 8.37M13.49 3.37L20.03 9.91M12.28 4.28L19.12 11.12M11.37 5.49L17.91 12.03', SH, 0.5, 0.28),
    ...solid('M11.46 7.84L15.56 11.94A1 1 45 0 1 15.56 13.36L15.56 13.36A1 1 45 0 1 14.14 13.36L10.04 9.26A1 1 45 0 1 10.04 7.84L10.04 7.84A1 1 45 0 1 11.46 7.84Z', v('c1', '#535B6B'), 'wm-k', 1, 0.2, 0.3, 0.45),
    S('M10.96 8.19L13.79 11.02', SN, 0.45, 0.55, 'wm-shine'),
    P(ell(13.6, 5.2, 1.1, 0.9), { fill: SN, 'fill-opacity': 0.75 }, 'wm-shine'),
  ]
}
