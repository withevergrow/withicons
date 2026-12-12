// forge/hand/soft3d/lion-head.mjs — a lion head face on: a round mane of twelve puffy tufts around a round golden face
// with two little round ears, two dark eyes, a white muzzle, a heart-shaped nose and a small smile. Replaces the
// busier drawing (white forehead tuft, wide open mouth) whose mane and face muddied together. Roles (lion palettes):
// mane c1, face c2, muzzle c3, eyes + nose ink c4. Motion: mane/face wm-k, the eyes wm-a (they blink), speculars.
const N = 'lion-head'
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
const C1 = v('c1', '#D7261E'), C2 = v('c2', '#FFC93C'), C3 = v('c3', '#FFFFFF'), C4 = v('c4', '#1F1F1F')
const CX = 12, CY = 11.6
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12.3, 21.4, 8.4)]
  // the mane: twelve tufts unioned with a disc (all wound the same way so nonzero unions them)
  const tufts = Array.from({ length: 12 }, (_, i) => { const [x, y] = pol(CX, CY, 7.3, i * 30 - 75); return ell(x, y, 2.45) }).join('')
  const MANE = ell(CX, CY, 7.4) + tufts
  out.push(...solid(MANE, C1, 'wm-k', 0, 0.45, 0.55, 0.32))
  // the creases between tufts
  out.push(S(Array.from({ length: 12 }, (_, i) => { const a = pol(CX, CY, 6.6, i * 30 - 60), b = pol(CX, CY, 8.4, i * 30 - 60); return `M${q(...a)}L${q(...b)}` }).join(''),
    SH, 0.45, { 'stroke-opacity': 0.28 }, 'wm-k'))
  // ears, then the face
  for (const x of [7.6, 16.4]) { out.push(...solid(ell(x, 6.9, 1.7), C2, 'wm-k', 1, 0.3, 0.35)); out.push(P(ell(x, 6.95, 0.85), { fill: C1, 'fill-opacity': 0.75 }, 'wm-k')) }
  const FACE = ell(CX, CY + 0.6, 5.5, 5.2)
  out.push(...solid(FACE, C2, 'wm-k', 0, 0.35, 0.45, 0.25))
  // muzzle: two white puffs, the nose on top, a small smile
  const MUZ = ell(10.85, 14.5, 1.75, 1.5) + ell(13.15, 14.5, 1.75, 1.5)
  out.push(P(mv(MUZ, 0.15, 0.2), { fill: SH, 'fill-opacity': 0.2 }, 'wm-k'), P(MUZ, { fill: C3 }, 'wm-k'))
  out.push(S('M10.8 15.7C11.3 16.2 11.7 16.2 12 15.7C12.3 16.2 12.7 16.2 13.2 15.7', C4, 0.45, { 'stroke-opacity': 0.75 }, 'wm-k'))
  const NOSE = 'M12 14.6C11.2 14.1 10.5 13.6 10.5 13C10.5 12.5 10.9 12.3 11.3 12.3C11.6 12.3 11.9 12.5 12 12.7C12.1 12.5 12.4 12.3 12.7 12.3C13.1 12.3 13.5 12.5 13.5 13C13.5 13.6 12.8 14.1 12 14.6Z'
  out.push(P(NOSE, { fill: C4 }, 'wm-k'), P(ell(11.4, 12.85, 0.3, 0.2), { fill: SN, 'fill-opacity': 0.6 }, 'wm-shine'))
  // eyes
  out.push(P(ell(9.6, 10.6, 0.85, 1.05) + ell(14.4, 10.6, 0.85, 1.05), { fill: C4 }, 'wm-a'))
  out.push(P(ell(9.85, 10.25, 0.3) + ell(14.65, 10.25, 0.3), { fill: SN }, 'wm-a'))
  // brows
  out.push(S('M8.5 8.8C9.1 8.3 10 8.2 10.7 8.5M13.3 8.5C14 8.2 14.9 8.3 15.5 8.8', C1, 0.55, { 'stroke-opacity': 0.8 }, 'wm-k'))
  // studio highlights on the mane and the face
  out.push(S('M3.5 9.2C4 6.7 5.6 4.6 7.8 3.6', SN, 0.7, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  out.push(S('M7.5 10.4C7.8 8.9 8.6 7.9 9.6 7.4', SN, 0.55, { 'stroke-opacity': 0.65 }, 'wm-shine'))
  return out
}
