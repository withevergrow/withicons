// forge/hand/soft3d/coins.mjs — a stack of three gold coins lying flat, each with a ridged edge, the top one showing
// its face with an embossed ring and star, and one more coin standing on edge behind the stack, face on. Replaces
// the two overlapping discs that tangled into a lump. Roles (coin palettes): face c1, standing coin c2, emboss light
// c3, edge c4. Motion: stack + standing coin wm-k, the top coin wm-a (it hops), contact shadow, speculars.
const N = 'coins'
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
const C1 = v('c1', '#F2C230'), C2 = v('c2', '#E3A11A'), C3 = v('c3', '#FFE48A'), C4 = v('c4', '#C8861A')
const RX = 6.4, RY = 2.3, H = 1.9
// a flat coin: its edge band (top ellipse at cy, thickness H), ridges and the face
function coin(cx, cy, cls, top) {
  const o = []
  const BAND = `M${q(cx - RX, cy)}V${f(cy + H)}A${RX} ${RY} 0 0 0 ${q(cx + RX, cy + H)}V${f(cy)}A${RX} ${RY} 0 0 1 ${q(cx - RX, cy)}Z`
  o.push(P(BAND, { fill: C4 }, cls), P(BAND, { fill: u(1) }, cls))
  // ridges: short vertical ticks spaced along the visible half of the rim (foreshortened at the sides)
  const R = []
  for (let i = 1; i < 14; i++) { const t = Math.PI * i / 14, x = cx - RX * Math.cos(t), y = cy + RY * Math.sin(t)
    R.push(`M${q(x, y + 0.35)}V${f(y + H - 0.3)}`) }
  o.push(S(R.join(''), SH, 0.32, { 'stroke-opacity': 0.4 }, cls))
  const FACE = ell(cx, cy, RX, RY)
  o.push(P(FACE, { fill: C1 }, cls), P(FACE, { fill: u(0) }, cls))
  o.push(P(ell(cx, cy, RX - 0.95, RY - 0.55), { fill: 'none', stroke: C4, 'stroke-width': 0.5, 'stroke-opacity': 0.75 }, cls))
  if (top) {
    // an embossed four-point star: a dark lower edge, the light face
    const st = (x, y) => `M${q(x, y - 1.15)}L${q(x + 0.45, y - 0.25)}L${q(x + 1.9, y)}L${q(x + 0.45, y + 0.25)}L${q(x, y + 1.15)}L${q(x - 0.45, y + 0.25)}L${q(x - 1.9, y)}L${q(x - 0.45, y - 0.25)}Z`
    o.push(P(st(cx + 0.12, cy + 0.16), { fill: C4 }, cls), P(st(cx, cy), { fill: C3 }, cls))
    o.push(S(`M${q(cx - RX + 1, cy - 0.5)}C${q(cx - RX + 2, cy - RY + 0.5)} ${q(cx - 1.6, cy - RY + 0.25)} ${q(cx - 0.3, cy - RY + 0.2)}`, SN, 0.55, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  }
  return o
}
export default function render() {
  const out = [['defs', {}, GR()], ...ground(11.8, 21.3, 9.6)]
  // the standing coin behind, face on
  const UP = ell(15.6, 9.6, 5.2)
  out.push(P(wall(UP, 0.7, 0.3), { fill: C4 }, 'wm-k'), P(wall(UP, 0.7, 0.3), { fill: SH, 'fill-opacity': 0.25 }, 'wm-k'))
  out.push(P(UP, { fill: C2 }, 'wm-k'), P(UP, { fill: u(0) }, 'wm-k'))
  out.push(P(ell(15.6, 9.6, 3.9), { fill: 'none', stroke: C4, 'stroke-width': 0.6 }, 'wm-k'))
  out.push(P(ell(15.6, 9.6, 1.7), { fill: C3, 'fill-opacity': 0.85 }, 'wm-k'), P(ell(15.6, 9.6, 1.7), { fill: 'none', stroke: C4, 'stroke-width': 0.45 }, 'wm-k'))
  out.push(S('M11.4 8.2A4.5 4.5 0 0 1 14.2 5.2', SN, 0.6, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  // the stack, bottom up
  out.push(...coin(9.6, 17.4, 'wm-k'), ...coin(10.1, 15.3, 'wm-k'), ...coin(9.5, 13.2, 'wm-a', true))
  return out
}
