// forge/hand/soft3d/stroller.mjs — a side-on pram: a quarter-round hood with ribs over a deep rounded basket, a handle bar rising
// to the right with a grip, and two big round wheels on short legs. Replaces the generated frame with a tiny wheel pair.
// Roles (as the stroller palettes): hood and basket c1, trim c2, wheels and handle c3, lining and hubs c4.
// Motion: body wm-k, hood wm-a (sways about 10 9.5).
const N = 'stroller'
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
  const C1 = v('c1', '#7FB6EE'), C2 = v('c2', '#3F7FCC'), C3 = v('c3', '#3A3F4A'), C4 = v('c4', '#EAF4FD')
  const n = [DEFS]
  n.push(...shadow(12, 22.1, 9, 0.8))
  // legs and handle
  n.push(S('M8 15.8L6.6 19.2M15.6 15.8L17 19.2', C3, 1.1, {}, 'wm-k'))
  n.push(S('M18.4 10.4L20.4 4.6', C3, 1.3, {}, 'wm-k'), S('M19.2 4.4L22 4.4', C3, 1.7, {}, 'wm-k'))
  n.push(S('M19.4 9L20.6 5.4', SN, 0.4, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // the basket
  const BODY = 'M2.6 10.6L19.4 10.6C19.4 14.4 16 17 11 17C6 17 2.6 14.4 2.6 10.6Z'
  n.push(...solid(BODY, C1, 'wm-k', 1))
  n.push(P(rr(2.2, 9.6, 17.6, 1.9, 0.95), { fill: C2 }, 'wm-k'), P(rr(2.2, 9.6, 17.6, 1.9, 0.95), { fill: url(0) }, 'wm-k'))
  n.push(S('M4.6 12.8C5.4 14.6 7.2 15.6 9.4 15.9', SN, 0.6, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  // the hood: a quarter disc with ribs
  const HOOD = 'M2.6 9.6A8 8 0 0 1 10.6 1.6L10.6 9.6Z'
  n.push(...solid(HOOD, C1, 'wm-a', 1, 0.6, 0.5))
  n.push(S('M10.6 9.6L4.9 3.9M10.6 9.6L7.5 2.2', C2, 0.7, { 'stroke-opacity': 0.9 }, 'wm-a'))
  n.push(S('M3.6 7.4C4.3 5.3 5.8 3.7 7.8 2.8', SN, 0.55, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  // wheels
  for (const x of [6.4, 17.2]) {
    n.push(P(ell(x + 0.45, 19.4 + 0.4, 2.5), { fill: C3 }, 'wm-k'), P(ell(x + 0.45, 19.4 + 0.4, 2.5), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
    n.push(P(ell(x, 19.4, 2.5), { fill: C3 }, 'wm-k'), P(ell(x, 19.4, 2.5), { fill: url(1) }, 'wm-k'))
    n.push(P(ell(x, 19.4, 1), { fill: C4 }, 'wm-k'), P(ell(x, 19.4, 1), { fill: url(0) }, 'wm-k'))
  }
  return n
}
