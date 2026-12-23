// forge/hand/soft3d/paperclip.mjs — a polished steel paperclip on the diagonal: one even wire bent into three parallel runs with round turns.
// Replaces the orange clip. Roles: steel c1, dark steel c2, light c3. Motion: hangs from (18.75, 5.5).
const N = 'paperclip'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
// place a local M/L/C/Q path: scale k, turn by deg, move to (x, y)
const turn = (d, x, y, deg = 0, k = 1) => { const a = deg * Math.PI / 180, c = Math.cos(a) * k, s = Math.sin(a) * k
  return d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, p, r) => q(x + p * c - r * s, y + p * s + r * c)) }
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
const C1 = v('c1', '#B4C0CE'), C2 = v('c2', '#66768A'), C3 = v('c3', '#F4F8FB')
export default function render() {
  // a half-round turn from x0 to x1 at height y; s = 1 down, -1 up
  const bend = (x0, x1, y, s) => { const h = f(y + s * Math.abs(x1 - x0) * 0.667); return `C${x0} ${h} ${x1} ${h} ${x1} ${y}` }
  const WIRE = turn(`M3.75 -4.6L3.75 6${bend(3.75, -3.75, 6, 1)}L-3.75 -6.4${bend(-3.75, 1.25, -6.4, -1)}L1.25 4.4${bend(1.25, -1.25, 4.4, 1)}L-1.25 -3.4`, 12, 11.2, 45, 1.14)
  return [...ground(12.2, 21.4, 8.6, 1.1),
    S(mv(WIRE, 0.45, 0.6), C2, 1.75), S(mv(WIRE, 0.22, 0.3), C2, 1.75), S(WIRE, C1, 1.75), S(mv(WIRE, 0.25, 0.3), C2, 0.45, 0.3), S(mv(WIRE, -0.25, -0.3), C3, 0.6, 0.95, 'wm-shine')]
}
