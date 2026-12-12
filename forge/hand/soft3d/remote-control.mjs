// forge/hand/soft3d/remote-control.mjs — an upright slim TV remote: a red power button at the top, a round d-pad with an OK key,
// a 2 x 3 grid of keys below, and an IR beam of two arcs flying out of the top. Replaces the generated purple box that read
// as a speaker. Roles (as the remote palettes): body c1, power and beam c2, keys c3, d-pad ring c4.
// Motion: body wm-k, beam wm-a (pulses), power button wm-s.
const N = 'remote-control'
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
  const C1 = v('c1', '#4A5266'), C2 = v('c2', '#F0504A'), C3 = v('c3', '#E6EAF1'), C4 = v('c4', '#8B95AA')
  const n = [DEFS]
  n.push(...shadow(12.4, 22.2, 5.6, 0.7))
  // IR beam
  n.push(S('M9.6 5.2A3.4 3.4 0 0 1 14.4 5.2', C2, 1.2, {}, 'wm-a'), S('M7.6 3.4A6.2 6.2 0 0 1 16.4 3.4', C2, 1.2, { 'stroke-opacity': 0.7 }, 'wm-a'))
  // body
  const BODY = rr(8.2, 7.2, 7.6, 14.6, 2.6)
  n.push(...solid(BODY, C1, 'wm-k', 0, 0.7, 0.6, 0.4))
  n.push(S('M9.2 10.2L9.2 18.8', SN, 0.5, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  // power
  n.push(P(ell(12, 9.5, 1.1), { fill: C2 }, 'wm-s'), P(ell(12, 9.5, 1.1), { fill: url(1) }, 'wm-s'))
  // d-pad
  n.push(P(ell(12, 13.2, 2.4), { fill: C4 }, 'wm-k'), P(ell(12, 13.2, 2.4), { fill: url(1) }, 'wm-k'))
  n.push(P(ell(12, 13.2, 1), { fill: C3 }, 'wm-k'), P(ell(12, 13.2, 1), { fill: url(0) }, 'wm-k'))
  // key grid
  for (const y of [16.6, 18.7]) for (const x of [9.6, 12, 14.4]) {
    n.push(P(ell(x, y, 0.75), { fill: C3 }, 'wm-k'), P(ell(x, y, 0.75), { fill: url(0) }, 'wm-k'))
  }
  return n
}
