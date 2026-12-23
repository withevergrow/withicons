// forge/hand/soft3d/taco.mjs — a crisp golden taco, front view: a folded shell with toasted spots, stuffed with frilly lettuce, beef, tomato and
// cheese. Replaces the tilted loaf with teal piping. Roles: shell c1, lettuce c2, tomato c3, beef c4. Motion: filling wm-a.
const N = 'taco'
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
// place a local M/L/C/Q path: scale k, turn by deg, move to (x, y)
const turn = (d, x, y, deg = 0, k = 1) => { const a = deg * Math.PI / 180, c = Math.cos(a) * k, s = Math.sin(a) * k
  return d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, p, r) => q(x + p * c - r * s, y + p * s + r * c)) }
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#F5B642'), C2 = v('c2', '#62B53A'), C3 = v('c3', '#E0392B'), C4 = v('c4', '#7A4524'), TI = v('tint', '#FFE58A'), AC = v('accent', '#B8721A')
export default function render() {
  const SHELL = 'M2.2 18.4C2.2 12.6 6.4 8.8 12 8.8C17.6 8.8 21.8 12.6 21.8 18.4Q21.8 20.2 20 20.2H4Q2.2 20.2 2.2 18.4Z'
  const arc = (deg, r) => [12 + r * Math.cos(deg * Math.PI / 180), 18.6 + r * 1.02 * Math.sin(deg * Math.PI / 180)]
  const dots = (degs, r, s) => degs.map(a => ell(...arc(a, r), s)).join('')
  const GREEN = dots([-168, -153, -138, -123, -108, -93, -78, -63, -48, -33, -18], 9.9, 1.75)
  const cube = (deg, r, turnBy) => turn('M-1.3 -0.9Q-1.3 -1.3 -0.9 -1.3L0.9 -1.3Q1.3 -1.3 1.3 -0.9L1.3 0.9Q1.3 1.3 0.9 1.3L-0.9 1.3Q-1.3 1.3 -1.3 0.9Z', ...arc(deg, r), turnBy)
  const tom = [[-146, 11, 20], [-100, 11.5, 40], [-50, 11.2, 65]].map(a => cube(...a)).join('')
  const CH = [[-128, 11.4, -20], [-76, 11.6, 25], [-30, 10.8, 60]].map(([a, r, t]) => turn('M-0.5 -2.2L0.5 -2.2L0.5 2L-0.5 2Z', ...arc(a, r), t)).join('')
  return [['defs', {}, GR(0, 1)], ...ground(12.3, 20.9, 10, 1.2),
    // back shell
    P(mv(SHELL, 0.9, -2.6), { fill: C1 }), P(mv(SHELL, 0.9, -2.6), { fill: AC, 'fill-opacity': 0.55 }),
    // filling
    P(dots([-160, -135, -112, -88, -65, -40, -20], 10.8, 1.5), { fill: C4 }, 'wm-a'),
    P(CH, { fill: TI }, 'wm-a'), P(mv(tom, 0.2, 0.35), { fill: SH, 'fill-opacity': 0.35 }, 'wm-a'), P(tom, { fill: C3 }, 'wm-a'), P(tom, { fill: u(1) }, 'wm-a'),
    P(GREEN, { fill: C2 }, 'wm-a'), S([-160, -138, -116, -93, -70, -48, -26].map(a => `M${q(...arc(a, 10))}L${q(...arc(a, 10.9))}`).join(''), SN, 0.5, 0.5, 'wm-a'),
    P(mv(SHELL, 0, -0.6), { fill: SH, 'fill-opacity': 0.2 }, 'wm-a'),
    // front shell
    ...solid(SHELL, C1, 'wm-k', 0, 0.3, 0.5, 0.3),
    P([[8, 13.6, 0.7, 0.45], [13.6, 12.4, 0.55, 0.4], [17.2, 15.4, 0.75, 0.5], [11.2, 16.6, 0.6, 0.4], [6.2, 17.2, 0.5, 0.35], [15, 18.2, 0.5, 0.35], [10.6, 11.6, 0.4, 0.3]].map(a => ell(...a)).join(''), { fill: AC, 'fill-opacity': 0.55 }),
    S('M3.6 16.8C4.2 13 7 10.6 10.8 10.2', SN, 0.85, 0.8, 'wm-shine'), S('M4.2 19.4H19.6', SH, 0.5, 0.18)]
}
