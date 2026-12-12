// forge/hand/soft3d/water-balloon.mjs — a teardrop water balloon tied at the top with a flared knot, the water inside showing as
// two blue ripples across its heavy lower half, a few drops flicked off the side, and a big gloss highlight on the upper left. Replaces the round sack that read as
// a potion flask. Roles (as the water-balloon palettes): rubber c1, water c2, gloss c3, knot c4.
// Motion: balloon wm-k, ripples wm-a (sway about 12 17), drops wm-deco.
const N = 'water-balloon'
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
  const C1 = v('c1', '#F2668F'), C2 = v('c2', '#9ADCF8'), C3 = v('c3', '#FFE3EC'), C4 = v('c4', '#C2185B')
  const n = [DEFS]
  n.push(...shadow(12.4, 22.4, 6.6, 0.7))
  const BODY = 'M12 6C9 6.6 5.1 10.2 4.7 14.4C4.4 18.4 7.6 21.2 12 21.2C16.4 21.2 19.6 18.4 19.3 14.4C18.9 10.2 15 6.6 12 6Z'
  n.push(...solid(BODY, C1, 'wm-k', 1, 0.7, 0.6, 0.3))
  // water sloshing inside: two ripples across the heavy lower half
  n.push(S('M7.2 16.2C8.4 15.4 9.6 15.4 10.8 16.2C12 17 13.2 17 14.4 16.2C15.6 15.4 16.4 15.5 17 15.9', C2, 0.9, {}, 'wm-a'))
  n.push(S('M8.6 18.6C9.6 18 10.6 18 11.6 18.6C12.6 19.2 13.6 19.2 14.6 18.6C15.2 18.2 15.7 18.2 16.1 18.4', C2, 0.8, { 'stroke-opacity': 0.8 }, 'wm-a'))
  // gloss
  n.push(P('M7.9 11.4C8.6 9.8 9.8 8.5 11 7.7C11.4 7.5 11.7 7.9 11.4 8.3C10.4 9.3 9.5 10.5 9 11.9C8.8 12.4 7.7 12.1 7.9 11.4Z', { fill: C3, 'fill-opacity': 0.9 }, 'wm-shine'))
  n.push(P(ell(7.7, 14.4, 0.55), { fill: C3, 'fill-opacity': 0.75 }, 'wm-shine'))
  // a few drops flicked off the side
  for (const [x, y, r] of [[20.8, 7.8, 0.95], [21.6, 11.2, 0.65], [3, 8.8, 0.75]]) n.push(P(`M${f(x)} ${f(y - r * 1.9)}C${f(x + r * 0.5)} ${f(y - r)} ${f(x + r)} ${f(y - r * 0.4)} ${f(x + r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x - r)} ${f(y)}C${f(x - r)} ${f(y - r * 0.4)} ${f(x - r * 0.5)} ${f(y - r)} ${f(x)} ${f(y - r * 1.9)}Z`, { fill: C2 }, 'wm-deco'))
  // knot and flared tie
  n.push(P('M12 5.9C11 5.2 9.8 3.6 10.1 2.4C11.3 3 12.7 3 13.9 2.4C14.2 3.6 13 5.2 12 5.9Z', { fill: C4 }, 'wm-k'), P('M12 5.9C11 5.2 9.8 3.6 10.1 2.4C11.3 3 12.7 3 13.9 2.4C14.2 3.6 13 5.2 12 5.9Z', { fill: url(0) }, 'wm-k'))
  n.push(P(ell(12, 5.9, 1.1, 0.75), { fill: C4 }, 'wm-k'), P(ell(12, 5.9, 1.1, 0.75), { fill: url(1) }, 'wm-k'))
  return n
}
