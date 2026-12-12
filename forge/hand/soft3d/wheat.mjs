// forge/hand/soft3d/wheat.mjs — a golden ear of wheat on a green-gold stalk: plump grains in two staggered columns
// tapering to a single top grain, each with a long fine awn, and one leaf off the stalk. Replaces the generated
// pinecone-like lump. Studio recipe of the soft3d set: contact shadow, a shaded wall to the lower right, face light.
// Roles (wheat palettes): grain c1, stalk + leaf c2, grain light c3, awns c4. Motion: the whole ear wm-k (sways).
const N = 'wheat'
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
const C1 = v('c1', '#E8B84A'), C2 = v('c2', '#B88A2E'), C3 = v('c3', '#FFE29A'), C4 = v('c4', '#7A5A1E')
// a grain from its base (bx, by) pointing at deg, length L, half width w: round at the base, pointed at the tip
function grain(bx, by, deg, L, w) {
  const t = deg * Math.PI / 180, a = [Math.cos(t), Math.sin(t)], n = [-a[1], a[0]]
  const p = (s, k) => q(bx + a[0] * s + n[0] * k, by + a[1] * s + n[1] * k)
  return { d: `M${p(0, 0)}C${p(-0.1 * L, w * 1.2)} ${p(0.62 * L, w * 1.25)} ${p(L, 0)}C${p(0.62 * L, -w * 1.25)} ${p(-0.1 * L, -w * 1.2)} ${p(0, 0)}Z`,
    tip: [bx + a[0] * L, by + a[1] * L], a }
}
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12.4, 21.4, 6.2)]
  // stalk and leaf
  out.push(S('M12.2 21.2C12.2 18.4 12 16.4 11.9 14', C2, 1.4, {}, 'wm-k'))
  out.push(S('M12.55 20.6C12.5 18.5 12.4 16.6 12.3 14.6', SH, 0.5, { 'stroke-opacity': 0.22 }, 'wm-k'))
  const LEAF = 'M12.2 19.2C13.4 16.6 15.6 15 18.4 14.4C17.6 17 15.3 18.9 12.2 19.2Z'
  out.push(...solid(LEAF, C2, 'wm-k', 1, 0.3, 0.35))
  out.push(S('M12.9 18.6C14.4 17.2 15.9 16.2 17.4 15.2', SN, 0.4, { 'stroke-opacity': 0.45 }, 'wm-shine'))
  // the ear: five staggered pairs and a top grain (lower grains first so the upper ones overlap them)
  const G = []
  for (let i = 0; i < 5; i++) {
    const y = 15.6 - i * 2.2, k = 1 - i * 0.06
    G.push(grain(11.3, y, -136, 4.4 * k, 1.5 * k), grain(12.6, y - 1, -44, 4.4 * k, 1.5 * k))
  }
  G.push(grain(11.95, 6.1, -90, 3.7, 1.35))
  // awns behind the grains: from each tip, long and fine, fanning outward
  const awn = G.map(({ tip, a }) => `M${q(tip[0] - a[0] * 0.6, tip[1] - a[1] * 0.6)}L${q(tip[0] + a[0] * 2.3, tip[1] + a[1] * 2.3)}`).join('')
  out.push(S(awn, C4, 0.45, { 'stroke-opacity': 0.9 }, 'wm-k'))
  for (const { d } of G) out.push(...solid(d, C1, 'wm-k', 0, 0.3, 0.38, 0.32))
  // a crease and a lit edge on each grain
  out.push(S(G.map(({ tip, a }) => { const b = [tip[0] - a[0] * 2.4, tip[1] - a[1] * 2.4]; return `M${q(b[0], b[1])}L${q(tip[0] - a[0] * 0.7, tip[1] - a[1] * 0.7)}` }).join(''),
    C3, 0.4, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  return out
}
