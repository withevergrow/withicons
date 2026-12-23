// forge/hand/soft3d/flag-off.mjs — exactly the flag of flag.mjs with the small red off badge overlapping its lower-right corner.
// Roles: flag c1, pole c2, badge c3.
const N = 'flag-off'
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
const C1 = v('c1', '#E5484D'), C3 = v('c2', '#9AA3B5'), RED = v('c3', '#E8392E')
// the "off" badge (same as camera-off): a glossy red button with a white bar, standing in front of the whole object
const badge = (cx, cy, r = 3.3) => {
  const d = ell(cx, cy, r), w = [1, 2, 3].map(n => mv(d, n * 0.12, n * 0.22)).join('')
  return [
    P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'), P(ell(cx + 0.25, cy + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
    P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
    P(w, { fill: RED }, 'wm-s'), P(w, { fill: SH, 'fill-opacity': 0.3 }, 'wm-s'), P(d, { fill: RED }, 'wm-s'), P(d, { fill: u(2) }, 'wm-s'),
    S(`M${q(cx - r * 0.5, cy + r * 0.5)}L${q(cx + r * 0.5, cy - r * 0.5)}`, SH, 1.35, 0.25, 'wm-s'),
    S(`M${q(cx - r * 0.52, cy + r * 0.42)}L${q(cx + r * 0.48, cy - r * 0.58)}`, SN, 1.3, null, 'wm-s'),
    S(`M${q(cx - r * 0.62, cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${q(cx - r * 0.15, cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
  ]
}
export default function render() {
  const FLAG = 'M5.6 3.8C9.2 2.4 11.6 4.9 14.8 4.5C16.8 4.2 18.4 3.5 19.8 2.9C20.4 2.7 20.8 3 20.8 3.6V12.6C20.8 13.1 20.6 13.4 20.1 13.6C18.6 14.3 16.8 14.9 14.8 15C11.6 15.3 9.2 12.9 5.6 14.2Z'
  return [['defs', {}, GR(0, 1, 2)], ...ground(6, 21.6, 4.6, 1),
    ...solid(ell(5, 20.6, 2.8, 1), C3, 'wm-a', 0, 0.3, 0.5), ...tube('M5 3.4V20.2', C3, 1.8, 'wm-a'),
    ...solid(FLAG, C1, 'wm-k', 1, 0.45, 0.65, 0.3),
    P('M14.8 4.5C16.8 4.2 18.4 3.5 19.8 2.9C20.4 2.7 20.8 3 20.8 3.6V12.6C20.8 13.1 20.6 13.4 20.1 13.6C18.6 14.3 16.8 14.9 14.8 15C15.4 11.4 15.4 8 14.8 4.5Z', { fill: SH, 'fill-opacity': 0.1 }),
    S('M7 4.7C9.4 4.2 11.2 5.7 13.6 5.7', SN, 0.8, 0.65, 'wm-shine'), S('M16.8 5.2C17.8 4.9 18.7 4.5 19.5 4.2', SN, 0.6, 0.45, 'wm-shine'),
    ...solid(ell(5, 2.6, 1.35), C3, 'wm-a', 0, 0.25, 0.35), S('M4.2 2.5A0.9 0.9 0 0 1 4.9 1.8', SN, 0.45, 0.85, 'wm-shine'),
    ...badge(17.8, 16.6)]
}
