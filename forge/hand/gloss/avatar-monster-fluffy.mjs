// forge/hand/gloss/avatar-monster-fluffy.mjs — a fluffy vinyl monster: a smooth domed head with one curl of a tuft, a
// fur hem of a few big round scallops down the sides and bottom, two big eye windows with pupils standing in them
// (the blinking part) and a wide open mouth with two square teeth. The earlier drawings had a dense fur fringe and small
// face details that turned to noise at 24px.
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
  // head dome + a ring of big fur scallops round the lower half + one tuft on top
  const scallops = [[4.6, 13.2], [5.4, 17.3], [8.4, 20.1], [12, 20.7], [15.6, 20.1], [18.6, 17.3], [19.4, 13.2]]
  const fur = union(
    region(ell(12, 12.2, 7.4, 7.6)),
    ...scallops.map(([x, y]) => region(ell(x, y, 2.35, 2.35))),
    soft('M10.2 5.4 C10.2 3.6 11.4 2.3 13.3 2.2 C12.6 2.9 12.5 3.7 13 4.4 C13.5 5.1 13.8 5.3 13.8 5.4 Z', 0.3),
  )
  // two big eye windows; pupils stand in them (they blink)
  cut(fur, region(ell(9.2, 10.6, 2.05, 2.25)))
  cut(fur, region(ell(14.8, 10.6, 2.05, 2.25)))
  const pupils = union(region(ell(9.65, 11.05, 0.95, 1.05)), region(ell(15.25, 11.05, 0.95, 1.05)))
  // a wide open mouth with two square teeth hanging from its top lip
  cut(fur, soft('M7.6 14.5 H16.4 C16.4 17 14.5 18.4 12 18.4 C9.5 18.4 7.6 17 7.6 14.5 Z', 0.6))
  const teeth = union(soft('M9.3 14 H11.3 V16.1 H9.3 Z', 0.35), soft('M12.7 14 H14.7 V16.1 H12.7 Z', 0.35))
  const body = union(fur, teeth)
  const H = hl()
  streak(H, 'M5.95 9.4 C6.3 8.05 7.2 6.95 8.5 6.3', 0.5)
  splat(H, 9.85, 5.85, 0.36)
  const R = hl()
  streak(R, 'M19.35 9.6 C19.8 10.6 19.95 11.4 19.9 12.2', 0.15)
  return [node(lit(body, H, R), 'wm-k'), node(lit(pupils, hl()), 'wm-a')]
}
