// forge/hand/soft3d/air-vent.mjs — a wall air vent: a wide rounded grille unit with a dark recess and four lit horizontal
// slats, and three curling cool-air streams flowing out underneath. Replaces the purple slab with hanging fins.
// Roles: unit c1, slats c4, recess ink, air c2. Motion: unit wm-k, air streams wm-a (they drop).
const N = 'air-vent'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, extra = {}) => [P(wall(d), { fill: c, ...extra }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28, ...extra }, cls), P(d, { fill: c, ...extra }, cls), P(d, { fill: u(g), ...extra }, cls)]
const C1 = v('c1', '#E3E8EF'), C2 = v('c2', '#5BB8E8'), C4 = v('c4', '#F7F9FB'), INK = v('ink', '#3A4252')
const UNIT = rr(2, 3, 20, 9.5, 2.6)
const WELL = rr(4, 4.8, 16, 5.9, 1.3)
export default function render() {
  const out = [['defs', {}, GR(0)], ...ground(12, 21.6, 8), ...solid(UNIT, C1, 'wm-k')]
  out.push(P(WELL, { fill: INK }, 'wm-k'))
  for (const y of [5.85, 7.15, 8.45, 9.75]) {
    out.push(S(`M4.9 ${f(y + 0.3)}H19.1`, SH, 0.75, { 'stroke-opacity': 0.4 }, 'wm-k'))
    out.push(S(`M4.9 ${y}H19.1`, C4, 0.75, {}, 'wm-k'))
  }
  out.push(S('M4.4 4H15.5', SN, 0.55, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S('M2.9 5V9.8', SN, 0.5, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  // the air: three soft curls, the middle one longest
  const air = [
    'M7 14.2C7 15.8 5.4 16.2 5.4 17.8C5.4 18.8 6.1 19.3 6.8 19.3',
    'M12 14.2C12 16 10.4 16.6 10.4 18.4C10.4 19.6 11.2 20.3 12.1 20.3',
    'M17 14.2C17 15.8 15.4 16.2 15.4 17.8C15.4 18.8 16.1 19.3 16.8 19.3',
  ]
  for (const d of air) out.push(S(mv(d, 0.3, 0.35), SH, 1.7, { 'stroke-opacity': 0.18 }, 'wm-a'), S(d, C2, 1.7, {}, 'wm-a'))
  for (const d of air) out.push(S(mv(d, -0.3, 0).split('C').slice(0, 2).join('C'), SN, 0.45, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
