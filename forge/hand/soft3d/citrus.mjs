// forge/hand/soft3d/citrus.mjs — half an orange seen from three-quarter above: the round rind bowl below, the cut face
// on top with a white pith ring and eight juicy segments around a pale core, and a green leaf behind. Replaces the
// blue-and-orange wedge that read as a hat or a boat. Roles (citrus palettes): fruit c1, pulp light c2, deep rind c3,
// leaf c4, pith tint. Motion: the fruit wm-k (rocks on its rind), its speculars wm-shine.
const N = 'citrus'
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
const C1 = v('c1', '#FF8C1A'), C2 = v('c2', '#FFD49A'), C3 = v('c3', '#E06A00'), C4 = v('c4', '#4E9F3D'), TN = v('tint', '#FFF8EC')
const CX = 11.6, CY = 10.4, RX = 8.6, RY = 5.6
// a point on the cut face (an ellipse), radius k of the face at deg
const fp = (k, deg) => { const t = deg * Math.PI / 180; return [CX + RX * k * Math.cos(t), CY + RY * k * Math.sin(t)] }
export default function render() {
  const out = [['defs', {}, [...GR(),
    ['radialGradient', { id: id(2), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, C2, 0.85), stop(0.55, C2, 0.25), stop(1, C2, 0)]],
  ]], ...ground(12.1, 21.3, 8.8)]
  // the leaf behind the upper right
  const LEAF = 'M15.6 5.6C16.2 3 18.4 1.4 21.6 1.6C21 4.2 18.8 5.8 15.6 5.6Z'
  out.push(...solid(LEAF, C4, 'wm-k', 1, 0.25, 0.35))
  out.push(S('M16.4 5C17.8 3.9 19.3 3 20.8 2.4', SN, 0.4, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // the rind bowl: the face's lower rim continued down into a round bottom
  const BOWL = `M${q(CX - RX, CY)}C${q(CX - RX, CY + 6.4)} ${q(CX - 4.6, CY + 9.8)} ${q(CX, CY + 9.8)}C${q(CX + 4.6, CY + 9.8)} ${q(CX + RX, CY + 6.4)} ${q(CX + RX, CY)}Z`
  out.push(...solid(BOWL, C1, 'wm-k', 1, 0.45, 0.45, 0.3))
  out.push(P(BOWL, { fill: u(0) }, 'wm-k'))
  // rind dimples
  out.push(P([[7.2, 16.4], [10.4, 18.2], [14.4, 17.6], [17, 15.4], [8.8, 14.4], [12.8, 15.6]].map(([x, y]) => ell(x, y, 0.28, 0.22)).join(''), { fill: C3, 'fill-opacity': 0.55 }, 'wm-k'))
  // the cut face: rind edge, white pith, segments, core
  out.push(P(ell(CX, CY, RX, RY), { fill: C3 }, 'wm-k'))
  out.push(P(ell(CX, CY, RX - 0.7, RY - 0.5), { fill: TN }, 'wm-k'))
  const SEG = []
  for (let i = 0; i < 8; i++) {
    const a0 = i * 45 + 5, a1 = i * 45 + 40, am = (a0 + a1) / 2
    const p0 = fp(0.2, am), pa = fp(0.82, a0), pb = fp(0.82, a1), pc = fp(0.9, am)
    SEG.push(`M${q(...p0)}L${q(...pa)}Q${q(...pc)} ${q(...pb)}Z`)
  }
  out.push(P(SEG.join(''), { fill: C1 }, 'wm-k'), P(SEG.join(''), { fill: u(2) }, 'wm-k'))
  // juice sacs: a light stroke down the middle of each segment
  out.push(S(Array.from({ length: 8 }, (_, i) => { const am = i * 45 + 22.5, a = fp(0.38, am), b = fp(0.68, am); return `M${q(...a)}L${q(...b)}` }).join(''), C2, 0.45, { 'stroke-opacity': 0.7 }, 'wm-k'))
  out.push(P(ell(CX, CY, 1.3, 0.85), { fill: TN }, 'wm-k'))
  // studio highlight on the rind and a glint on the wet face
  out.push(S('M4.2 13.4C4.8 15.6 6.2 17.4 8.2 18.6', SN, 0.7, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  out.push(S('M6.2 7.6C7.6 6.4 9.4 5.8 11.2 5.7', SN, 0.55, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  return out
}
