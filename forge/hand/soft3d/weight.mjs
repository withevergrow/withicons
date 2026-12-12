// forge/hand/soft3d/weight.mjs — a bathroom scale seen from above: a thick rounded-square platform, a dark half-round dial window
// with tick marks and a red needle at the top, and two ribbed foot pads below. Replaces the generated block that read as a camera.
// Roles (as the weight palettes): platform c1, dial window c2, needle c3, pads and ticks c4. Motion: all wm-k.
const N = 'weight'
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
  const C1 = v('c1', '#8EC2F5'), C2 = v('c2', '#2B3142'), C3 = v('c3', '#F0503F'), C4 = v('c4', '#EEF3FA')
  const n = [DEFS]
  n.push(...shadow(12.4, 21.9, 9.6, 0.8))
  n.push(...solid(rr(2.4, 2.6, 19.2, 18.2, 4.6), C1, 'wm-k', 1, 0.8, 0.9, 0.35))
  n.push(S('M4 9.4L4 7.4C4 5.6 5.4 4.2 7.2 4.2L10.4 4.2', SN, 0.65, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  // dial window
  const DIAL = 'M6.4 10.6A5.6 5.6 0 0 1 17.6 10.6L17.6 10.8C17.6 11.3 17.3 11.6 16.8 11.6L7.2 11.6C6.7 11.6 6.4 11.3 6.4 10.8Z'
  n.push(P(mv(DIAL, 0.25, 0.25), { fill: SH, 'fill-opacity': 0.25 }, 'wm-k'), P(DIAL, { fill: C2 }, 'wm-k'), P(DIAL, { fill: url(0) }, 'wm-k'))
  const ticks = [200, 225, 250, 270, 290, 315, 340].map(a => {
    const r = a * Math.PI / 180, cx = 12, cy = 10.6
    return `M${f(cx + 4.4 * Math.cos(r))} ${f(cy + 4.4 * Math.sin(r))}L${f(cx + 3.6 * Math.cos(r))} ${f(cy + 3.6 * Math.sin(r))}`
  }).join('')
  n.push(S(ticks, C4, 0.5, {}, 'wm-k'))
  n.push(S('M12 10.6L14.4 7.3', C3, 0.8, {}, 'wm-k'), P(ell(12, 10.6, 0.8), { fill: C3 }, 'wm-k'))
  // foot pads with ribs
  for (const x of [5.4, 13.4]) {
    const PAD = rr(x, 13.2, 5.2, 5.6, 2)
    n.push(P(mv(PAD, 0.25, 0.3), { fill: SH, 'fill-opacity': 0.18 }, 'wm-k'), P(PAD, { fill: C4 }, 'wm-k'), P(PAD, { fill: url(0) }, 'wm-k'))
    n.push(S(`M${f(x + 1.3)} 14.9L${f(x + 3.9)} 14.9M${f(x + 1.3)} 16L${f(x + 3.9)} 16M${f(x + 1.3)} 17.1L${f(x + 3.9)} 17.1`, C1, 0.5, {}, 'wm-k'))
  }
  return n
}
