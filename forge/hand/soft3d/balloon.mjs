// forge/hand/soft3d/balloon.mjs — a glossy red balloon with a tied knot and a curling string, floating over a small shadow. Replaces the disc with
// a white bean and a bone. Roles: balloon c1, bounce light c2, string c4.
const N = 'balloon'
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
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#E8363C'), C2 = v('c2', '#FF9AA6'), C4 = v('c4', '#8E97A8')
export default function render() {
  const BODY = 'M12 1.4C15.9 1.4 18.7 4.2 18.7 7.8C18.7 11.3 15.6 14.2 12.6 14.9H11.4C8.4 14.2 5.3 11.3 5.3 7.8C5.3 4.2 8.1 1.4 12 1.4Z'
  return [['defs', {}, GR(1, 2)], ...ground(12.2, 22.4, 4.2, 0.8),
    S('M12 16.2C14.2 17.3 14 18.3 12.2 18.9C10.2 19.6 10.2 20.8 12.4 21.9', C4, 0.7),
    ...solid('M12 14.1L13.7 16.1Q13.9 16.6 13.3 16.6H10.7Q10.1 16.6 10.3 16.1Z', C1, 'wm-k', 1, 0.2, 0.25, 0.4),
    ...solid(BODY, C1, 'wm-k', 2, 0.35, 0.4, 0.32), S('M11 14.75H13', SH, 0.45, 0.35),
    S('M7.5 7.5C7.5 5.5 8.7 4 10.5 3.4', SN, 1.15, 0.85, 'wm-shine'), P(ell(7.9, 9.6, 0.55), { fill: SN, 'fill-opacity': 0.75 }, 'wm-shine'),
    S('M17 9.2C16.4 10.9 15.2 12.3 13.6 13.1', C2, 0.55, 0.6, 'wm-shine')]
}
