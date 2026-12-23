// forge/hand/soft3d/gamepad.mjs — a game controller seen from the front: a soft slate body with two grips, shoulder buttons, a light d-pad and four
// round buttons. Replaces the twisted black block. Roles: body c1, blue buttons c2, red buttons c3, d-pad c4. Motion: controls wm-a.
const N = 'gamepad'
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
const C1 = v('c1', '#5D6A85'), C2 = v('c2', '#3FA0FF'), C3 = v('c3', '#F0484E'), C4 = v('c4', '#E6EBF3')
export default function render() {
  const BODY = 'M7.4 5.6H16.6C19.4 5.6 20.9 7.4 21.7 10.6C22.4 13.4 22.8 15.4 22.6 16.9C22.4 18.7 21.1 19.8 19.5 19.6C17.6 19.4 16.8 17 15.2 16H8.8C7.2 17 6.4 19.4 4.5 19.6C2.9 19.8 1.6 18.7 1.4 16.9C1.2 15.4 1.6 13.4 2.3 10.6C3.1 7.4 4.6 5.6 7.4 5.6Z'
  const PAD = 'M6.3 8.2Q6.3 7.7 6.8 7.7H8.2Q8.7 7.7 8.7 8.2V9.6H10.1Q10.6 9.6 10.6 10.1V11.5Q10.6 12 10.1 12H8.7V13.4Q8.7 13.9 8.2 13.9H6.8Q6.3 13.9 6.3 13.4V12H4.9Q4.4 12 4.4 11.5V10.1Q4.4 9.6 4.9 9.6H6.3Z'
  const btn = (x, y, c) => [...solid(ell(x, y, 1.15), c, 'wm-a', 2, 0.15, 0.35, 0.4)]
  return [['defs', {}, GR(0, 1, 2)], ...ground(12.3, 21, 10, 1.2),
    ...solid(rr(4.4, 4.2, 5, 3, 1.4), C1, 'wm-k', 1, 0.1, 0.1, 0.5), ...solid(rr(14.6, 4.2, 5, 3, 1.4), C1, 'wm-k', 1, 0.1, 0.1, 0.5),
    ...solid(BODY, C1, 'wm-k', 0, 0.35, 0.7, 0.38),
    S('M3.4 10.6C4 8.2 5.2 6.9 7.4 6.8H11.4', SN, 0.7, 0.65, 'wm-shine'),
    ...solid(PAD, C4, 'wm-a', 1, 0.15, 0.4, 0.4),
    ...btn(16.5, 8.4, C2), ...btn(18.9, 10.8, C3), ...btn(16.5, 13.2, C2), ...btn(14.1, 10.8, C3),
    P([[16.5, 8.4], [18.9, 10.8], [16.5, 13.2], [14.1, 10.8]].map(([x, y]) => ell(x - 0.38, y - 0.4, 0.3)).join(''), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine')]
}
