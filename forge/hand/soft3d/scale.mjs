// forge/hand/soft3d/scale.mjs — a brass balance: a turned post on a stepped foot, a level beam with a ball finial and two hanging pans.
// Replaces the blue and orange frame. Roles: brass c1, dark brass c2, light c3. Motion: pans wm-a, beam rocks at (12, 6.5).
const N = 'scale'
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
const C1 = v('c1', '#E2AC3B'), C2 = v('c2', '#94661A'), C3 = v('c3', '#FFF0BE')
export default function render() {
  const pan = x => [S(`M${x} 6.2L${f(x - 3)} 14.2M${x} 6.2L${f(x + 3)} 14.2`, C2, 0.55, null, 'wm-a'),
    ...solid(`M${f(x - 3.7)} 14H${f(x + 3.7)}C${f(x + 3.5)} 16.6 ${f(x + 1.9)} 17.8 ${x} 17.8C${f(x - 1.9)} 17.8 ${f(x - 3.5)} 16.6 ${f(x - 3.7)} 14Z`, C1, 'wm-a', 1, 0.2, 0.4, 0.35),
    P(ell(x, 14, 3.7, 0.85), { fill: C2 }, 'wm-a'), P(ell(x, 14.15, 3.1, 0.55), { fill: C1, 'fill-opacity': 0.55 }, 'wm-a'), S(`M${f(x - 2.6)} 15.4C${f(x - 2.2)} 16.2 ${f(x - 1.6)} 16.7 ${f(x - 0.8)} 16.9`, C3, 0.5, 0.9, 'wm-shine')]
  const post = (d, g = 1) => solid(d, C1, 'wm-k', g, 0.35, 0.45, 0.35)
  return [['defs', {}, GR(0, 1)], ...ground(12.3, 21.8, 7.4, 1.1),
    ...post('M10.9 7H13.1L13.4 17.4C13.6 18.4 14.4 18.8 15.4 19.2H8.6C9.6 18.8 10.4 18.4 10.6 17.4Z'), S('M11.6 8.4L11.4 17', C3, 0.5, 0.9, 'wm-shine'),
    ...post(rr(6.6, 18.8, 10.8, 2.3, 1.1)), S('M7.9 19.5H13.4', C3, 0.5, 0.95, 'wm-shine'),
    ...pan(4.9), ...pan(19.1),
    ...post('M12 4.6C14.4 4.6 16.4 5.6 19.2 5.3C20.1 5.2 20.4 6.6 19.4 6.8C16.6 7.4 14.4 7.2 12 7.2C9.6 7.2 7.4 7.4 4.6 6.8C3.6 6.6 3.9 5.2 4.8 5.3C7.6 5.6 9.6 4.6 12 4.6Z'), S('M5.4 5.9C7.6 6.2 9.2 5.5 11 5.3', C3, 0.45, 0.95, 'wm-shine'),
    ...post(ell(12, 5.9, 2), 0), P(ell(12, 5.9, 0.8), { fill: C2, 'fill-opacity': 0.75 }), S('M10.8 5.6A1.3 1.3 0 0 1 11.8 4.7', SN, 0.45, 0.85, 'wm-shine'),
    ...post(ell(12, 2.8, 1.25), 0), S('M11.3 2.7A0.8 0.8 0 0 1 11.9 2.1', SN, 0.4, 0.9, 'wm-shine')]
}
