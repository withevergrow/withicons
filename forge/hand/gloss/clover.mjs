// forge/hand/gloss/clover.mjs — a glossy four-leaf clover: four plump heart-shaped leaves on the diagonals, their tips
// meeting at the centre and parted by thin seams, on a curved stem sweeping down to the right. The generated drawing
// had blocky leaves split by a fat cross, so it read as a window or a tile.
import { distField, evenOddMask, contours, ringsToD, segsOf, NN, N, gx } from '../../styles/_gloss-field.mjs'
import { parsePath, resample } from '../../kernel/geom.mjs'

// ---- the gloss field kit (same SDF modelling and highlight rim as forge/styles/gloss.mjs) ----
const BAND = 4.5, RIM = 0.5
const subs = d => parsePath(d, 0.1).filter(s => s.pts.length)
// a vertex lying exactly on one of the field's 0.1u scanline rows can drop that row's crossing: lift it a hair
const offRow = y => { const t = (y + 0.8) * 10; return Math.abs(t - Math.round(t)) < 1e-3 ? y + 0.003 : y }
const region = (d, g = 0) => {
  const ss = subs(d), m = evenOddMask(ss.map(s => s.pts.map(([x, y]) => [x, offRow(y)])))
  const df = distField(segsOf(ss.map(s => ({ pts: s.pts, closed: true }))), BAND), F = new Float32Array(NN)
  for (let k = 0; k < NN; k++) F[k] = (m[k] ? df[k] : -df[k]) + g
  return F
}
const soft = (d, r) => region(ringsToD(contours(region(d, -r), 0)), r)   // round every convex corner by r
const tube = (d, r) => { const df = distField(segsOf(subs(d)), BAND), F = new Float32Array(NN); for (let k = 0; k < NN; k++) F[k] = r - df[k]; return F }
const union = (...fs) => { const o = Float32Array.from(fs[0]); for (const f of fs.slice(1)) for (let k = 0; k < NN; k++) if (f[k] > o[k]) o[k] = f[k]; return o }
const cut = (a, b, gap = 0) => { for (let k = 0; k < NN; k++) a[k] = Math.min(a[k], -b[k] - gap); return a }
const splat = (H, x, y, r) => {
  const i0 = Math.max(0, Math.floor((x - r - 0.3 - gx(0)) * 10)), i1 = Math.min(N - 1, Math.ceil((x + r + 0.3 - gx(0)) * 10))
  const j0 = Math.max(0, Math.floor((y - r - 0.3 - gx(0)) * 10)), j1 = Math.min(N - 1, Math.ceil((y + r + 0.3 - gx(0)) * 10))
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * N + i, v = r - Math.hypot(gx(i) - x, gx(j) - y); if (v > H[k]) H[k] = v }
}
const streak = (H, d, w, tip = 0.1) => { for (const s of subs(d)) resample(s.pts, 0.08).forEach(({ p, u }) => splat(H, p[0], p[1], tip + (w - tip) * Math.pow(Math.sin(Math.PI * u), 0.5))) }
// specular holes keep RIM of body to the edge; the reflected rim light (R) sits a hairline inside the shadow side
const lit = (B, H, R) => { const S = new Float32Array(NN); for (let k = 0; k < NN; k++) { let v = Math.max(-H[k], RIM - B[k]); if (R) v = Math.min(v, Math.max(-R[k], 0.33 - B[k])); S[k] = Math.min(B[k], v) } return S }
const node = (S, cls) => ['path', { d: ringsToD(contours(S, 0)), 'fill-rule': 'evenodd', class: cls }]
const hl = () => new Float32Array(NN).fill(-9)
// ellipses and rounded rects as polygons
const poly = pts => 'M' + pts.map(p => p[0].toFixed(3) + ' ' + p[1].toFixed(3)).join('L') + 'Z'
const ell = (cx, cy, rx, ry) => poly(Array.from({ length: 96 }, (_, i) => { const a = i * Math.PI / 48; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] }))

const C = [12, 10.4]
// one heart leaf, tip at the origin, lobes out along -y; sampled from cubics then turned to its diagonal
const HEART = [[[0, 0], [-1.4, -1.3], [-5, -3.4], [-4.75, -6.35]], [[-4.75, -6.35], [-4.5, -8.6], [-1.5, -9.4], [0, -7.25]],
  [[0, -7.25], [1.5, -9.4], [4.5, -8.6], [4.75, -6.35]], [[4.75, -6.35], [5, -3.4], [1.4, -1.3], [0, 0]]]
const bez = ([a, b, c, d], t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]) }
const leaf = deg => {
  const r = deg * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r), pts = []
  for (const c of HEART) for (let i = 0; i < 24; i++) { const [x, y] = bez(c, i / 24).map(v => v * 1.07); pts.push([C[0] + x * cs - y * sn, C[1] + x * sn + y * cs]) }
  return poly(pts)
}

export default function render() {
  const leaves = union(...[-45, 45, 135, 225].map(a => region(leaf(a))))
  // thin seams between the leaves (a + through the centre) and a moat round the stem
  cut(leaves, tube('M12 1 V20.5 M1.5 10.4 H22.5', 0.32))
  const stem = 'M12 11.5 C12 15.8 12.5 19.2 15.7 21.9'
  cut(leaves, tube(stem, 1.35))
  const body = union(leaves, tube(stem, 0.9), region(ell(C[0], C[1], 1.05, 1.05)))
  const H = hl()
  streak(H, 'M5.45 8.6 C5.2 7.2 5.75 5.95 6.95 5.3', 0.52)
  splat(H, 8.55, 4.85, 0.38)
  streak(H, 'M14.4 5.7 C14.95 4.85 15.8 4.4 16.8 4.4', 0.4)
  const R = hl()
  streak(R, 'M20.15 13.4 C20.6 14.9 20.3 16.5 19.2 17.45', 0.15)
  return [node(lit(body, H, R), 'wm-k')]
}
