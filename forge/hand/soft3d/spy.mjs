// forge/hand/soft3d/spy.mjs — a dark fedora with a red band over round dark glasses. Replaces the orange hat and teal rings.
// Roles: hat and frames c1, frame light c2, lenses c3, band accent. Motion: glasses wm-a (glance sideways).
const N = 'spy'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// a round bar along a centre line: shaded underside, body, lit ridge
const tube = (d, c, w, cls = 'wm-k', ridge = 0.6) => [S(mv(d, 0.3, 0.45), c, w, null, cls), S(mv(d, 0.3, 0.45), SH, w, 0.36, cls), S(d, c, w, null, cls), S(mv(d, -w * 0.14, -w * 0.18), SN, w * 0.26, ridge, 'wm-shine')]
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#4F586C'), C2 = v('c2', '#A9B4C6'), C3 = v('c3', '#1C202B'), AC = v('accent', '#D8323A')
export default function render() {
  const CROWN = 'M6 10.4C6.2 7 7 4 8.2 2.7C9.2 1.7 10.6 2.9 12 2.9C13.4 2.9 14.8 1.7 15.8 2.7C17 4 17.8 7 18 10.4Z'
  const BRIM = 'M2.1 9.2C4 9.7 5 9.5 6.2 9.2C9.6 10.1 14.4 10.1 17.8 9.2C19 9.5 20 9.7 21.9 9.2C22.9 9 23.3 10 22.5 10.6C20.2 12.2 16 12.7 12 12.7C8 12.7 3.8 12.2 1.5 10.6C0.7 10 1.1 9 2.1 9.2Z'
  const lens = x => [...solid(ell(x, 17.2, 3.9), C1, 'wm-a', 1, 0.3, 0.4, 0.4), P(ell(x, 17.2, 3), { fill: C3 }, 'wm-a'), S(ell(x, 17.2, 3.45), C2, 0.3, 0.5, 'wm-a'),
    S(`M${f(x - 1.9)} 16.9A2 2 0 0 1 ${f(x - 0.2)} 15.3`, SN, 0.65, 0.85, 'wm-shine'), S(`M${f(x + 1.9)} 17.8A2 2 0 0 1 ${f(x + 0.8)} 19`, SN, 0.4, 0.4, 'wm-shine')]
  const BAND = 'M6.3 7.4C9.8 8.4 14.2 8.4 17.7 7.4L18 10.2C14.4 11.2 9.6 11.2 6 10.2Z'
  return [['defs', {}, GR(0, 1)], ...ground(12.2, 21.9, 8.6, 1),
    ...tube('M10.6 16.6C11.2 15.8 12.8 15.8 13.4 16.6', C1, 1.1, 'wm-a'), S('M3.6 16L2.2 14.6M20.4 16L21.8 14.6', C1, 1.1, null, 'wm-a'),
    ...lens(7), ...lens(17),
    ...solid(CROWN, C1, 'wm-k', 1, 0.4, 0.2, 0.35), S('M12 3.2C11.8 4.4 11.8 5.2 12 6', SH, 0.7, 0.3),
    P(BAND, { fill: AC }), P(BAND, { fill: u(1) }),
    ...solid(BRIM, C1, 'wm-k', 1, 0.2, 0.45, 0.4),
    S('M2.8 10.3C5.4 11.2 8 11.5 10.8 11.5', C2, 0.45, 0.85, 'wm-shine'), S('M7.7 6.2C7.9 5 8.3 4.1 8.9 3.5', SN, 0.7, 0.65, 'wm-shine')]
}
