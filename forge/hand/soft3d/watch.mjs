// forge/hand/soft3d/watch.mjs — a front-on wristwatch: thick tapered straps above and below, a round case with a crown on the right,
// a bright white dial with four hour marks, two dark hands and a coloured second hand. Replaces the generated blue disc whose
// thin strap vanished at 24px. Roles (as the watch palettes): case c1, dial c2, straps and hands c3, second hand c4.
// Motion: case and straps wm-k, hands wm-a (tick about 12 12).
const N = 'watch'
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
  const C1 = v('c1', '#6FA0F2'), C2 = v('c2', '#F7F9FC'), C3 = v('c3', '#2F3A55'), C4 = v('c4', '#FF6B4A')
  const n = [DEFS]
  n.push(...shadow(12.4, 22.4, 5.4, 0.6))
  // straps
  n.push(...solid('M8.6 7L9.3 2.2C9.4 1.6 9.8 1.3 10.4 1.3L13.6 1.3C14.2 1.3 14.6 1.6 14.7 2.2L15.4 7Z', C3, 'wm-k', 0, 0.6, 0.5, 0.2))
  n.push(...solid('M8.6 17L15.4 17L14.7 21.8C14.6 22.4 14.2 22.7 13.6 22.7L10.4 22.7C9.8 22.7 9.4 22.4 9.3 21.8Z', C3, 'wm-k', 0, 0.6, 0.5, 0.2))
  n.push(S('M10.4 2.6L10 5.6', SN, 0.45, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  // crown
  n.push(...solid(rr(18, 10.6, 2, 2.8, 0.8), C1, 'wm-k', 0, 0.4, 0.4))
  // case and dial
  n.push(...solid(ell(12, 12, 6.6), C1, 'wm-k', 1))
  n.push(P(ell(12.2, 12.2, 4.9), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  n.push(P(ell(12, 12, 4.9), { fill: C2 }, 'wm-k'), P(ell(12, 12, 4.9), { fill: url(0) }, 'wm-k'))
  n.push(S('M7 10.2C7.6 8.4 9 7 10.8 6.4', SN, 0.6, { 'stroke-opacity': 0.85 }, 'wm-shine'))
  n.push(S('M12 7.9L12 8.6M16.1 12L15.4 12M12 16.1L12 15.4M7.9 12L8.6 12', C3, 0.7, { 'stroke-opacity': 0.6 }, 'wm-k'))
  // hands
  n.push(S('M12 12L12 8.9M12 12L14.4 13.4', C3, 1, {}, 'wm-a'), S('M12 12L9.7 14.9', C4, 0.5, {}, 'wm-a'))
  n.push(P(ell(12, 12, 0.75), { fill: C4 }, 'wm-a'))
  return n
}
