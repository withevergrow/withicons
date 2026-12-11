// forge/hand/soft3d/cow.mjs: a friendly front-on cow head: white face with one black eye patch, cream horns, floppy ears and a big pink snout with nostrils.
const N = 'cow'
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
const FACE = v('c1', '#F7F5F0'), PINK = v('c2', '#F4A9B0'), SPOT = v('c3', '#2E3140'), HORN = v('c4', '#E9D6B0')
const HEAD = 'M12 4.4C16.2 4.4 17.8 6.6 17.8 9.9C17.8 12 17.2 13.5 16.5 14.6H7.5C6.8 13.5 6.2 12 6.2 9.9C6.2 6.6 7.8 4.4 12 4.4Z'
const HL = 'M8.4 6.4C6.1 6.1 4.9 4.5 5.3 2.3C6.2 3.8 7.6 4.6 9.6 4.8Z', HR = 'M15.6 6.4C17.9 6.1 19.1 4.5 18.7 2.3C17.8 3.8 16.4 4.6 14.4 4.8Z'
export default function render() {
  const n = [['defs', {}, GR()], ...ground(12, 21.6, 7.4)]
  n.push(...solid(HL, HORN, 'wm-k', 0, 0.25), ...solid(HR, HORN, 'wm-k', 0, 0.25))
  n.push(...solid(ell(4.5, 9.9, 3, 1.5, -22), FACE, 'wm-k', 0, 0.25), P(ell(4.7, 9.9, 1.9, 0.75, -22), { fill: PINK }))
  n.push(...solid(ell(19.5, 9.9, 3, 1.5, 22), FACE, 'wm-k', 0, 0.25), P(ell(19.3, 9.9, 1.9, 0.75, 22), { fill: PINK }))
  n.push(...solid(HEAD, FACE, 'wm-k', 0, 0.25))
  const patch = 'M13.3 6.9C14.4 5.5 16.5 5.6 17.1 7.3C17.6 9 17.3 11.4 15.6 11.9C14 12.3 12.7 11.2 12.9 9.7C13 8.6 12.7 7.7 13.3 6.9Z'
  n.push(P(patch, { fill: SPOT }), P(patch, { fill: u(0) }))
  n.push(P(ell(8.6, 6.6, 1.1, 0.7, -20), { fill: SPOT }))
  for (const x of [9.3, 14.7]) n.push(P(ell(x, 10.2, 1.1, 1.25), { fill: INK }), P(ell(x - 0.35, 9.75, 0.38), { fill: SN }, 'wm-shine'))
  n.push(...solid(ell(12, 16.5, 5.9, 3.8), PINK, 'wm-k', 0, 0.22))
  for (const [x, r] of [[9.7, 18], [14.3, -18]]) n.push(P(ell(x, 16.6, 0.85, 1.25, r), { fill: INK, 'fill-opacity': 0.55 }))
  n.push(S('M8.4 14.2C9.6 13.4 11 13.2 12.2 13.3', SN, 0.6, 0.6, 'wm-shine'), S('M8.6 5.6C9.6 5 10.7 4.8 11.8 4.8', SN, 0.5, 0.7, 'wm-shine'))
  return n
}
