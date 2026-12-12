// forge/hand/soft3d/fence.mjs — a short picket fence: three plain pointed wooden pickets on two rails behind them, soft
// rounded volume and upper-left light, no slots. Replaces the busy slotted panel.
// Roles: pickets c1, rails c4. Motion: fence wm-k (breathes from the ground).
const N = 'fence'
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
const C1 = v('c1', '#F3BE62'), C4 = v('c4', '#C98A3E')
const PICK = x => `M${f(x)} 7.4C${f(x)} 7 ${f(x + 0.12)} 6.7 ${f(x + 0.35)} 6.45L${f(x + 1.6)} 4C${f(x + 1.8)} 3.7 ${f(x + 2.2)} 3.7 ${f(x + 2.4)} 4L${f(x + 3.65)} 6.45C${f(x + 3.88)} 6.7 ${f(x + 4)} 7 ${f(x + 4)} 7.4V19.8A0.9 0.9 0 0 1 ${f(x + 3.1)} 20.7H${f(x + 0.9)}A0.9 0.9 0 0 1 ${f(x)} 19.8Z`
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12, 21.6, 9.6)]
  for (const y of [8.8, 14.6]) out.push(...solid(rr(1.8, y, 20.4, 2.6, 1.1), C4, 'wm-k', 1))
  for (const x of [3, 10, 17]) {
    out.push(...solid(PICK(x), C1, 'wm-k'))
    out.push(S(`M${f(x + 0.8)} 7.6V19.2`, SN, 0.55, { 'stroke-opacity': 0.6 }, 'wm-shine'))
    out.push(S(`M${f(x + 0.7)} 6.6L${f(x + 1.7)} 4.9`, SN, 0.45, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  }
  return out
}
