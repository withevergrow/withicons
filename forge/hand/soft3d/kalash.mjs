// forge/hand/soft3d/kalash.mjs — a puja kalash: a round-bellied gold pot with a red band and gold dots, a short neck and
// a flared rim, six mango leaves fanning out of the mouth and a brown coconut with a fibre tuft sitting on top.
// Replaces the squat green dish that read as a plant on a plate. Roles (kalash palettes): pot c1, coconut c2,
// leaves c3, band c4. Motion: pot + coconut wm-k (breathes), the leaves wm-a (sway from the mouth).
const N = 'kalash'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const pol = (cx, cy, r, deg) => { const t = deg * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] }
const C1 = v('c1', '#D4A017'), C2 = v('c2', '#7B4A1E'), C3 = v('c3', '#2E9D43'), C4 = v('c4', '#D32F2F')
// a mango leaf from its stalk (bx, by) pointing at deg: long, pointed, widest past the middle
function leaf(bx, by, deg, L, w) {
  const t = deg * Math.PI / 180, a = [Math.cos(t), Math.sin(t)], n = [-a[1], a[0]]
  const p = (s, k) => q(bx + a[0] * s + n[0] * k, by + a[1] * s + n[1] * k)
  return `M${p(0, 0)}C${p(0.2 * L, w * 1.1)} ${p(0.7 * L, w * 1.2)} ${p(L, 0)}C${p(0.7 * L, -w * 1.2)} ${p(0.2 * L, -w * 1.1)} ${p(0, 0)}Z`
}
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12.3, 21.4, 7.6)]
  // leaves fanning from the mouth (outer pair first, behind)
  const LV = [[-170, 7], [-10, 7], [-138, 7], [-42, 7], [-108, 6.4], [-72, 6.4]].map(([d, L]) => [leaf(12, 10, d, L, 1.5), d, L])
  for (const [d] of LV) out.push(...solid(d, C3, 'wm-a', 1, 0.25, 0.35, 0.3))
  out.push(S(LV.map(([, d, L]) => { const t = d * Math.PI / 180; return `M${q(12 + Math.cos(t) * 1.4, 10 + Math.sin(t) * 1.4)}L${q(12 + Math.cos(t) * (L - 1), 10 + Math.sin(t) * (L - 1))}` }).join(''),
    SN, 0.35, { 'stroke-opacity': 0.5 }, 'wm-a'))
  // the coconut on top, with its fibre tuft
  out.push(...solid(ell(12, 7, 2.6, 2.6), C2, 'wm-k', 0, 0.3, 0.35, 0.3))
  out.push(P('M11.2 4C11.4 3 11.8 2.4 12.3 2C12.4 2.7 12.6 3.3 12.9 3.9Z', { fill: C2 }, 'wm-k'))
  out.push(P('M11.2 4C11.4 3 11.8 2.4 12.3 2C12.4 2.7 12.6 3.3 12.9 3.9Z', { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(S('M10.3 5.9C10.5 5 11.1 4.4 11.8 4.2', SN, 0.5, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  // the pot: belly, neck, rim
  const BELLY = ell(12, 15.9, 5.4, 5.1)
  out.push(...solid(BELLY, C1, 'wm-k', 0, 0.45, 0.5, 0.3))
  out.push(...solid('M10 10.6H14V12.4H10Z', C1, 'wm-k', 1, 0.3, 0.3))
  out.push(...solid('M8.4 10.2C8.4 9.6 8.8 9.3 9.4 9.3H14.6C15.2 9.3 15.6 9.6 15.6 10.2C15.6 10.8 15.2 11.1 14.6 11.1H9.4C8.8 11.1 8.4 10.8 8.4 10.2Z', C1, 'wm-k', 1, 0.3, 0.35))
  // the red band round the belly, bowed to follow the sphere, with gold dots
  const y1 = 13.6, y2 = 15.6, r = 5.4, ry = 5.1, cy = 15.9
  const xa = y => 12 + r * Math.sqrt(1 - ((y - cy) / ry) ** 2)
  const BAND = `M${q(24 - xa(y1), y1)}Q${q(12, y1 + 1.3)} ${q(xa(y1), y1)}A${r} ${ry} 0 0 1 ${q(xa(y2), y2)}Q${q(12, y2 + 1.3)} ${q(24 - xa(y2), y2)}A${r} ${ry} 0 0 1 ${q(24 - xa(y1), y1)}Z`
  out.push(P(BAND, { fill: C4 }, 'wm-k'), P(BAND, { fill: u(1) }, 'wm-k'))
  out.push(P([[8.6, 14.5], [10.3, 15.05], [12, 15.25], [13.7, 15.05], [15.4, 14.5]].map(([x, y]) => ell(x, y, 0.36)).join(''), { fill: C1 }, 'wm-k'))
  // studio highlight on the belly
  out.push(S('M7.6 17.4C7.3 15.6 7.8 13.9 9 12.7', SN, 0.75, { 'stroke-opacity': 0.65 }, 'wm-shine'))
  out.push(P(ell(9.6, 12.4, 0.4), { fill: SN, 'fill-opacity': 0.8 }, 'wm-shine'))
  return out
}
