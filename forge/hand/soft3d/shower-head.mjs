// forge/hand/soft3d/shower-head.mjs — a wall shower: a pipe from a wall flange on the left bends down into a round flared head,
// and six blue water streaks fall from its face. Replaces the generated green dome with tiny red drops and no pipe.
// Roles (as the shower-head palettes): head c1, pipe and flange c2, water c3, face plate c4.
// Motion: head and pipe wm-k, water wm-s (drop).
const N = 'shower-head'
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
  const C1 = v('c1', '#C9D2DE'), C2 = v('c2', '#8C97A8'), C3 = v('c3', '#3FA9F0'), C4 = v('c4', '#EEF2F7')
  const n = [DEFS]
  // pipe and flange
  n.push(...solid(rr(1.6, 1.6, 2, 4, 0.9), C2, 'wm-k', 0, 0.4, 0.4))
  n.push(S('M3 3.6L10.8 3.6C12.6 3.6 13.4 4.6 13.4 6.4', SH, 2.3, { 'stroke-opacity': 0.4 }, 'wm-k'), S('M3 3.6L10.8 3.6C12.6 3.6 13.4 4.6 13.4 6.4', C2, 1.8, {}, 'wm-k'))
  n.push(S('M4 3.2L10.6 3.2', SN, 0.45, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  // the head: a flared bell with a round face
  const HEAD = 'M11.6 6C12.6 5.7 14.2 5.7 15.2 6C16.4 6.5 19.6 8.8 19.8 10.8L7 10.8C7.2 8.8 10.4 6.5 11.6 6Z'
  n.push(...solid(HEAD, C1, 'wm-k', 1, 0.6, 0.5))
  n.push(P(ell(13.4, 11.1, 6.6, 1.45), { fill: C4 }, 'wm-k'), P(ell(13.4, 11.1, 6.6, 1.45), { fill: SH, 'fill-opacity': 0.12 }, 'wm-k'))
  n.push(P(ell(13.4, 11.1, 6.6, 1.45), { fill: 'none', stroke: SH, 'stroke-width': 0.5, 'stroke-opacity': 0.32 }, 'wm-k'))
  n.push(S('M9.4 9.2C10.4 8 11.6 7.1 12.6 6.7', SN, 0.6, { 'stroke-opacity': 0.85 }, 'wm-shine'))
  // nozzle dots on the face
  n.push(S('M9.4 11.1L9.4 11.1M11.4 11.4L11.4 11.4M13.4 11.5L13.4 11.5M15.4 11.4L15.4 11.4M17.4 11.1L17.4 11.1', C2, 0.7, {}, 'wm-k'))
  // six streaks fanning out, each in two broken pieces
  const W = [[8.2, -0.9], [10.3, -0.5], [12.4, -0.15], [14.4, 0.15], [16.5, 0.5], [18.6, 0.9]]
  W.forEach(([x, dx], i) => {
    const o = i % 2 ? 1.2 : 0
    const y0 = 13.6 + o, y1 = 16.4 + o, y2 = 18.2 + o, y3 = 20.6 + o
    const k = t => f(x + dx * (t - 13) / 7.5)
    n.push(S(`M${k(y0)} ${f(y0)}L${k(y1)} ${f(y1)}M${k(y2)} ${f(y2)}L${k(y3)} ${f(y3)}`, C3, 1.15, {}, 'wm-s'))
  })
  return n
}
