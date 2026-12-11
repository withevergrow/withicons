// forge/hand/gloss/door-open.mjs — an open gloss door: a heavy inflated frame (posts, lintel and a floor sill, the same
// weight as door-closed's slab) with the leaf swung inward on its left hinge as a filled, foreshortened panel carrying
// a round knob hole; the bright doorway shows to its right. The leaf is the moving part (wm-a, wiggles on its hinge).
// The generated drawing had a hairline frame and a small door panel, so it looked flimsy next to the solid set.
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

export default function render() {
  // frame: posts + lintel 2.7u thick (the style's tube), rounded top corners, fused into a floor sill
  const jamb = cut(soft('M3 2 H21 V21 H3 Z', 2), soft('M6 5 H18 V23 H6 Z', 0.45))
  const frame = union(
    jamb,
    soft('M1.75 19.9 H22.25 V22.5 H1.75 Z', 1.1),
  )
  // the leaf: hinged at the left post, its far edge foreshortened (shorter, drawn in toward the room)
  const leaf = soft('M7.05 6.05 L14.1 7.7 V18.3 L7.05 19 Z', 0.5)
  cut(leaf, region(ell(12.2, 13.1, 0.9, 1)))
  const HF = hl()
  streak(HF, 'M4.6 9.5 V5.6 C4.6 4.4 5.1 3.6 6.4 3.5 H10', 0.46)
  splat(HF, 11.7, 3.5, 0.38)
  const RF = hl()
  streak(RF, 'M20.5 6.5 V19', 0.15)
  const HL = hl()
  streak(HL, 'M8.5 9.6 V15.2', 0.4)
  splat(HL, 8.5, 7.9, 0.34)
  return [node(lit(frame, HF, RF), 'wm-k'), node(lit(leaf, HL), 'wm-a')]
}
