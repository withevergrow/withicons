// forge/hand/soft3d/boxing-glove.mjs — a padded red boxing glove: a round fist, a real thumb curling up the side, a white trim and a red cuff.
// Roles: leather c1, trim c2, creases c3. Motion: fist and thumb wm-a (pulse), the whole glove jabs.
const N = 'boxing-glove'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#DF342F'), C2 = v('c2', '#FFF6EC'), C3 = v('c3', '#8E1A1C')
export default function render() {
  const FIST = 'M7.4 17C5.6 14.4 4.9 11 5.6 7.8C6.5 3.9 9.6 1.8 13.3 2C17.9 2.2 20.7 5.4 20.5 9.7C20.4 12.6 18.9 14.6 17.8 17Z'
  const THUMB = 'M9.6 15.8C6 16 3 13.8 2.7 10.4C2.5 8.4 3.8 7 5.5 7.1C7.1 7.2 8 8.3 8.2 9.7C8.4 11 9.3 11.5 10.6 11.8C12.3 12.2 12.9 13.3 12.6 14.4C12.2 15.4 11 15.8 9.6 15.8Z'
  return [['defs', {}, GR(0, 1)], ...ground(12.6, 21.9, 7.4, 1.1),
    ...solid(rr(7.2, 16.4, 11, 5, 1.6), C1, 'wm-k', 1, 0.4, 0.45, 0.35), S('M8.6 19.8H14.6', SN, 0.5, 0.5, 'wm-shine'),
    ...solid(FIST, C1, 'wm-a', 0, 0.45, 0.45, 0.32),
    S('M10.4 6.8C12.8 5.8 15.6 6 18 7.4', C3, 0.6, 0.45, 'wm-a'),
    ...solid(rr(6.6, 15.8, 12.2, 2.1, 1.05), C2, 'wm-k', 1, 0.3, 0.4, 0.25), S('M7.8 16.5H13.6', SN, 0.4, 0.95, 'wm-shine'),
    P(mv(THUMB, 0.55, 0.35), { fill: C3, 'fill-opacity': 0.4 }, 'wm-a'),
    ...solid(THUMB, C1, 'wm-a', 0, 0.25, 0.4, 0.4),
    S('M7.6 6.4C8.6 4.6 10.2 3.6 12.2 3.4', SN, 0.95, 0.85, 'wm-shine'), S('M4 10.4C4.1 9.2 4.6 8.5 5.4 8.4', SN, 0.7, 0.8, 'wm-shine')]
}
