// forge/hand/soft3d/pichkari.mjs — a Holi pichkari (pump water gun) aimed up and to the right: a T-handle plunger at the back,
// a fat banded barrel, a tapering nozzle and a burst of coloured drops flying out of the tip. Replaces the generated
// bulb that read as a syringe or a candy; same soft3d studio recipe (lit upper left, depth to the lower right).
// Roles (as the pichkari palettes): barrel c1, bands/plunger c2, drops c3 and c4. Motion: gun wm-k, spray wm-s.
const N = 'pichkari'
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
// the gun's axis: from the plunger (lower left) to the nozzle (upper right), 30 degrees up
const O = [9.9, 14.2], U = [0.866, -0.5], V = [0.5, 0.866]
const at = (t, s = 0) => [O[0] + U[0] * t + V[0] * s, O[1] + U[1] * t + V[1] * s]
const pt = ([x, y]) => `${f(x)} ${f(y)}`
// a rounded box along the axis: from t0 to t1, half-width h, corner radius r
const bar = (t0, t1, h, r) => `M${pt(at(t0 + r, -h))}L${pt(at(t1 - r, -h))}A${r} ${r} 0 0 1 ${pt(at(t1, -h + r))}L${pt(at(t1, h - r))}A${r} ${r} 0 0 1 ${pt(at(t1 - r, h))}L${pt(at(t0 + r, h))}A${r} ${r} 0 0 1 ${pt(at(t0, h - r))}L${pt(at(t0, -h + r))}A${r} ${r} 0 0 1 ${pt(at(t0 + r, -h))}Z`
export default function render() {
  const C1 = v('c1', '#F06AA0'), C2 = v('c2', '#FFC93C'), C3 = v('c3', '#2FB6F0'), C4 = v('c4', '#7BD148')
  const n = [DEFS]
  n.push(...shadow(11, 21.6, 8.5, 0.9))
  // plunger: T-handle and rod
  n.push(...solid(bar(-9.6, -8.2, 2.7, 0.7), C2, 'wm-k', 0, 0.5, 0.45))
  n.push(...solid(bar(-8.6, -4.6, 0.7, 0.35), C2, 'wm-k', 0, 0.4, 0.35))
  // nozzle: a cone narrowing to a round tip
  const NOZ = `M${pt(at(2.6, -2.1))}L${pt(at(6.4, -0.8))}A0.8 0.8 0 0 1 ${pt(at(6.4, 0.8))}L${pt(at(2.6, 2.1))}Z`
  n.push(...solid(NOZ, C2, 'wm-k', 0, 0.5, 0.45))
  // barrel with two bands
  n.push(...solid(bar(-5.2, 3.4, 3, 1.5), C1, 'wm-k', 1))
  n.push(P(bar(-4.6, -3.4, 3, 0.4), { fill: C2 }, 'wm-k'), P(bar(-4.6, -3.4, 3, 0.4), { fill: url(0) }, 'wm-k'))
  n.push(P(bar(1.6, 2.8, 3, 0.4), { fill: C2 }, 'wm-k'), P(bar(1.6, 2.8, 3, 0.4), { fill: url(0) }, 'wm-k'))
  n.push(S(`M${pt(at(-2.6, -1.7))}L${pt(at(0.8, -1.7))}`, SN, 0.6, { 'stroke-opacity': 0.85 }, 'wm-shine'))
  // the spray: drops flying from the tip
  const drops = [[8.7, 0, 1.4, C3], [11.4, -2.1, 1.25, C4], [11.6, 2, 1.15, C1], [13.6, 0, 0.85, C3], [9.7, 3.3, 0.7, C4], [9.5, -3.4, 0.75, C1]]
  for (const [t, s, r, c] of drops) {
    const [x, y] = at(t, s)
    n.push(P(ell(x + 0.2, y + 0.2, r), { fill: SH, 'fill-opacity': 0.2 }, 'wm-s'), P(ell(x, y, r), { fill: c }, 'wm-s'), P(ell(x, y, r), { fill: url(1) }, 'wm-s'))
  }
  return n
}
