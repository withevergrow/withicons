// forge/hand/soft3d/cricket.mjs: a chunky willow cricket bat on a diagonal (grip at the top right, ridged blade) with a glossy red stitched ball beside it.
const N = 'cricket'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx, rot = 0) => { const c = Math.cos(rot * Math.PI / 180), s = Math.sin(rot * Math.PI / 180)
  return `M${f(x - rx * c)} ${f(y - rx * s)}A${f(rx)} ${f(ry)} ${rot} 1 0 ${f(x + rx * c)} ${f(y + rx * s)}A${f(rx)} ${f(ry)} ${rot} 1 0 ${f(x - rx * c)} ${f(y - rx * s)}Z` }
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path (for the rounded wall under each solid)
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.25 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// pillow light from the upper left (0), a soft diagonal tone (1), a cylinder band across a 45-degree axis (2)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['linearGradient', { id: id(2), x1: 0.2, y1: 0.2, x2: 0.8, y2: 0.8 }, [stop(0, SH, 0.1), stop(0.3, SN, 0.5), stop(0.5, SN, 0.06), stop(0.85, SH, 0.18), stop(1, SH, 0.32)]],
]
// a pillowy solid: rounded wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx = 0.35, dy = 0.65) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k', g = 0) => [S(mv(d, 0.3, 0.6), c, w, 1, cls), S(mv(d, 0.3, 0.6), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(g), w, 1, cls)]
const BLADE = v('c1', '#E8C48A'), BALL = v('c2', '#D8303A'), GRIP = v('c3', '#3F4558')
const OX = 19.6, OY = 4.2, AX = -0.7071, AY = 0.7071
// a local frame along a tilted axis: s along the axis from (OX, OY), n across it
const T = (s, n) => [f(OX + s * AX - n * AY), f(OY + s * AY + n * AX)]
const p = (s, n) => T(s, n).join(' ')
const rrL = (s0, n0, s1, n1, r) => `M${p(s0 + r, n0)}L${p(s1 - r, n0)}A${r} ${r} 0 0 1 ${p(s1, n0 + r)}L${p(s1, n1 - r)}A${r} ${r} 0 0 1 ${p(s1 - r, n1)}L${p(s0 + r, n1)}A${r} ${r} 0 0 1 ${p(s0, n1 - r)}L${p(s0, n0 + r)}A${r} ${r} 0 0 1 ${p(s0 + r, n0)}Z`
export default function render() {
  const n = [['defs', {}, GR()], ...ground(12, 21.4, 8.6)]
  n.push(...solid(rrL(0, -1, 6.2, 1, 1), GRIP))
  for (const s of [1.6, 3, 4.4]) n.push(S(`M${p(s, -1)}L${p(s + 0.4, 1)}`, SH, 0.45, 0.35))
  n.push(S(`M${p(0.9, -0.4)}L${p(5.2, -0.4)}`, SN, 0.4, 0.45, 'wm-shine'))
  const blade = rrL(5.4, -2.8, 20, 2.8, 2.2)
  n.push(...solid(blade, BLADE, 'wm-k', 2, 0.22))
  n.push(P(rrL(6.4, 0.9, 19, 2.4, 1), { fill: SH, 'fill-opacity': 0.12 }))
  n.push(S(`M${p(7.2, -0.9)}L${p(18, -0.9)}`, SN, 0.7, 0.7, 'wm-shine'))
  n.push(P(ell(18.2, 17.4, 3.4, 0.9), { fill: SH, 'fill-opacity': 0.12 }, 'wm-shadow'))
  n.push(...solid(ell(17.8, 15.4, 3.1), BALL, 'wm-a', 0, 0.2))
  n.push(S('M15.6 13.4C17 14.4 18.4 15.9 19.2 17.7', SN, 0.5, 0.85, 'wm-a'), S('M16.4 12.7C17.8 13.7 19.2 15.2 20 17', SN, 0.4, 0.6, 'wm-a'))
  n.push(P(ell(16.6, 13.9, 0.8, 0.5, -35), { fill: SN, 'fill-opacity': 0.75 }, 'wm-shine'))
  return n
}
