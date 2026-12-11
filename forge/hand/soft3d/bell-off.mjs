// forge/hand/soft3d/bell-off.mjs: a whole puffy golden bell with its knob and swinging clapper, crossed by a glossy red rod.
// The object is drawn whole (no knockout or gap); the slash is a separate glossy red rod lying in front with a soft contact shadow.
const N = 'bell-off'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A'), RED = v('accent', '#E8392E')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.7, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.25 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a pillowy solid: its rounded wall below, the face, the curvature light (0) and a soft rim
const solid = (d, c, cls = 'wm-k', rim = 0.18) => [P(wall(d), { fill: c }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(0) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.4, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube drawn along a centre line: wall, body, light, shine
const tube = (d, c, w, cls = 'wm-k') => [S(mv(d, 0.3, 0.6), c, w, 1, cls), S(mv(d, 0.3, 0.6), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(0), w, 1, cls)]
// the slash: a glossy red rod from a to b, lying in front of the object with a soft contact shadow on it
const ROD = [[4.3, 4], [19.9, 19.6]]
const rodD = (o = 0, s = 0, t = 0) => { const [[x1, y1], [x2, y2]] = ROD, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L
  return `M${f(x1 + ux * s + uy * o)} ${f(y1 + uy * s - ux * o)}L${f(x2 - ux * t + uy * o)} ${f(y2 - uy * t - ux * o)}` }
const RODG = () => { const [[x1, y1], [x2, y2]] = ROD, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, k = 1.35 / Math.SQRT2
  return ['linearGradient', { id: id(1), gradientUnits: 'userSpaceOnUse', x1: f(mx + k), y1: f(my - k), x2: f(mx - k), y2: f(my + k) },
    [stop(0, SN, 0.3), stop(0.28, SN, 0.04), stop(0.55, SH, 0), stop(1, SH, 0.42)]] }
const slash = () => [
  S(mv(rodD(), 0.55, 0.95), SH, 3.2, 0.1, 'wm-s'), S(mv(rodD(), 0.4, 0.75), SH, 2.5, 0.16, 'wm-s'),
  S(rodD(), RED, 2.9, 1, 'wm-s'), S(rodD(), u(1), 2.9, 1, 'wm-s'),
  S(rodD(0.6, 1.4, 3.2), SN, 0.6, 0.6, 'wm-s'), S(rodD(0.62, 15.2, 4.6).replace(/L.*/, '') + 'l0.01 0.01', SN, 0.6, 0.6, 'wm-s'),
]
const DEFS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]], RODG()]]

const C = v('c1', '#F5A524'), CL = v('c3', '#D9822B')
const BELL = 'M12 3.4C8.4 3.4 6.4 6.2 6.4 9.7V12.6C6.4 13.9 5.6 14.8 4.6 15.6C3.9 16.2 4.3 17.4 5.3 17.4H18.7C19.7 17.4 20.1 16.2 19.4 15.6C18.4 14.8 17.6 13.9 17.6 12.6V9.7C17.6 6.2 15.6 3.4 12 3.4Z'
export default function render() {
  return [DEFS(), ...ground(12, 21.4, 8),
    ...solid(ell(12, 18.4, 2.1, 1.9), CL, 'wm-a'),
    ...solid(ell(12, 3.1, 1.25), C),
    ...solid(BELL, C),
    S('M8.1 9.4C8.2 7.3 9.2 5.7 10.9 5.1', SN, 0.8, 0.75, 'wm-shine'),
    S('M5.6 16.5H18.4', SH, 0.5, 0.18),
    ...slash()]
}
