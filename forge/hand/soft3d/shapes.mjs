// forge/hand/soft3d/shapes.mjs — three puffy toy blocks in a balanced triangle: a rounded square top left, a ball top right and a
// rounded triangle centred below, all the same size and with the same soft volume. Replaces the generated flat outlined pieces.
// Roles (as the shapes palettes): square c1, circle c2, triangle c3. Motion: square and circle wm-k, triangle wm-a (pops).
const N = 'shapes'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 4) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const DEFS = ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.22)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.8 }, [stop(0, SN, 0.62), stop(0.45, SN, 0.04), stop(0.78, SH, 0.04), stop(1, SH, 0.26)]],
]]
// a solid piece: its wall (depth to the lower right) in shade, then the lit face and a soft rim so light colours read on white
const solid = (d, fill, cls, g = 0, dx = 0.7, dy = 0.6, rim = 0.32) => {
  const W = wall(d, dx, dy)
  const out = [P(W, { fill }, cls), P(W, { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill }, cls), P(d, { fill: url(g) }, cls)]
  if (rim) out.push(P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.5, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls))
  return out
}
const shadow = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
export default function render() {
  const C1 = v('c1', '#FF7A6B'), C2 = v('c2', '#4D9BF0'), C3 = v('c3', '#FFC93C')
  const n = [DEFS]
  n.push(...shadow(12, 21.9, 8.4, 0.8))
  n.push(...solid(rr(2.6, 2.4, 8.2, 8.2, 2.2), C1, 'wm-k', 1))
  n.push(S('M4.2 7.4L4.2 5.2C4.2 4.6 4.6 4.1 5.2 4', SN, 0.6, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  n.push(...solid(ell(17.1, 6.5, 4.3), C2, 'wm-k', 1))
  n.push(S('M14.1 6.1C14.3 4.9 15.2 3.9 16.4 3.6', SN, 0.6, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  const TRI = 'M10.5 12.9C11.2 11.8 12.8 11.8 13.5 12.9L18.4 19.2C19.1 20.3 18.4 21.4 17.1 21.4L6.9 21.4C5.6 21.4 4.9 20.3 5.6 19.2Z'
  n.push(...solid(TRI, C3, 'wm-a', 1, 0.6, 0.5))
  n.push(S('M8.2 18.6L11 14.6', SN, 0.6, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  return n
}
