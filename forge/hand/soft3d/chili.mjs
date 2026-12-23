// forge/hand/soft3d/chili.mjs — a glossy red chili pepper: full shoulders sweeping down to a curved point, a green cap and a hooked stem.
// Replaces the green pepper with a white cap. Roles: pepper c1, cap and stem c2, light c3, dark c4. Motion: cap and stem wm-a at (6.5, 7).
const N = 'chili'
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
const C1 = v('c1', '#E0261B'), C2 = v('c2', '#4A9E3A'), C4 = v('c4', '#8C130C')
export default function render() {
  const BODY = 'M4 9.6C3.6 6.8 6 5.4 8.4 6.2C11 7 11.4 9.4 12.2 11.6C13.6 15.2 16.8 17.4 21.2 17.8C21.8 17.9 21.9 18.6 21.4 18.9C17.6 21.2 11.4 20.6 7.8 17C5.4 14.6 4.2 12.2 4 9.6Z'
  const CAP = 'M3.6 9.6C2.6 6.4 5 4.2 7.6 4.6C10 5 11.4 6.8 11.3 9.4C10.4 9.4 9.8 8.9 9.2 8.3C8.6 9.2 7.8 9.6 6.9 9.7C6.4 9.2 6 8.9 5.6 8.8C5 9.4 4.4 9.6 3.6 9.6Z'
  return [['defs', {}, [['radialGradient', { id: id(0), cx: 0.26, cy: 0.3, r: 0.95 }, [stop(0, SN, 0.4), stop(0.3, SN, 0.02), stop(0.45, C4, 0), stop(1, C4, 0.75)]], ...GR(1)]],
    ...ground(13, 21.6, 8.2, 1.1),
    P(wall(BODY, 0.35, 0.5), { fill: C4 }), P(BODY, { fill: C1 }), P(BODY, { fill: u(0) }),
    S('M10 11C11.4 15 14 17.4 17.6 18.5', C4, 0.5, 0.35),
    P(mv(CAP, 0.25, 0.55), { fill: SH, 'fill-opacity': 0.25 }),
    S('M7 5.4C6.8 3.8 7.4 2.6 8.8 2.2', SH, 1.9, 0.25, 'wm-a'), S('M6.8 5.2C6.6 3.6 7.2 2.4 8.6 2', C2, 1.8, null, 'wm-a'), S('M6.5 4.4C6.6 3.2 7 2.4 8 1.9', SN, 0.4, 0.55, 'wm-shine'),
    P(CAP, { fill: C2 }, 'wm-a'), P(CAP, { fill: u(1) }, 'wm-a'),
    S('M4.7 7.4C4.9 6.4 5.6 5.8 6.4 5.6', SN, 0.5, 0.6, 'wm-shine'),
    S('M6 11.8C6.8 14 8 15.6 9.8 16.8', SN, 1, 0.8, 'wm-shine'), S('M11.4 17.8L12.2 18.1', SN, 0.9, 0.7, 'wm-shine')]
}
