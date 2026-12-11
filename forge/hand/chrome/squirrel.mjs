// forge/hand/chrome/squirrel.mjs — a squirrel sitting up in profile, facing right: a small upright chrome body and head
// with a pointed ear, a printed eye and nose, holding a little gunmetal acorn, and behind it a big bushy gunmetal tail
// that rises from the rump and curls over at the top, parted from the body by a clear seam. The generated drawing
// merged body and tail into one blob that read as a bird or a bag. Motion: the whole squirrel sways and hops (wm-k).
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { layers, emit, K, col } from '../../styles/_chrome-core.mjs'

// the style's placement: drawing scaled about the centre and lifted for the shadow
const M0 = 0.7
const tf = p => [(p[0] - 12) * K.SCALE + 12 + K.TX, (p[1] - 12) * K.SCALE + 12 + K.TY]
const lines = d => parsePath(d).map(s => ({ pts: s.pts.map(tf), closed: s.closed }))
const rings = d => parsePath(d).map(s => s.pts.map(tf))
const r2 = v => Math.round(v * 100) / 100
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : x[1].d.length + 70), 0)
// fields: filled shapes (each subpath its own shape, unioned), round-capped tubes, booleans
const reg = (ds, into = F.field(M0)) => { for (const d of [].concat(ds)) for (const r of rings(d)) F.region([r], M0, into); return into }
const tube = (d, w, into = F.field(M0)) => F.strokes(lines(d), w, M0, into)
const minus = (A, B) => F.subtract(F.copy(A), B)
const grow = (A, e) => F.offset(F.copy(A), -e)
const round = A => A && F.open(F.copy(A), K.ROUND)
const discD = (cx, cy, r) => `M${r2(cx + r)} ${r2(cy)}A${r} ${r} 0 1 1 ${r2(cx - r)} ${r2(cy)}A${r} ${r} 0 1 1 ${r2(cx + r)} ${r2(cy)}Z`
// a tapering tube: discs along a centre line, radius running from r0 to r1
function taper(d, r0, r1, into = F.field(M0), step = 0.2) {
  for (const s of parsePath(d)) {
    const P = s.pts.map(tf), L = [0]
    for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    const T = L[L.length - 1] || 1
    for (let i = 0; i < P.length - 1; i++) {
      const n = Math.max(1, Math.ceil((L[i + 1] - L[i]) / step))
      for (let k = 0; k < n; k++) {
        const t = k / n, p = [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t]
        const u = (L[i] + (L[i + 1] - L[i]) * t) / T
        F.strokes([{ pts: [p], closed: false }], 2 * (r0 + (r1 - r0) * u) * K.SCALE, M0, into)
      }
    }
    F.strokes([{ pts: [P[P.length - 1]], closed: false }], 2 * r1 * K.SCALE, M0, into)
  }
  return into
}
// paint with the style's own recipe: K chrome body, Ab gunmetal behind, Af gunmetal in front (parted by a seam), S enamel
function paint(name, { K: k, Ab = null, Af = null, S = null, flat = false }) {
  let K0 = k, seam = null
  if (Af) { const g = grow(Af, K.GAP); seam = F.intersect(F.copy(g), k); K0 = minus(k, g) }
  if (S) { const m = grow(S, K.MOAT); K0 = minus(K0, m); if (Ab) Ab = minus(Ab, m); if (Af) Af = minus(Af, m) }
  const sil = F.copy(k); for (const x of [Ab, Af, S]) if (x) F.union(sil, x)
  const Ls = layers({ T: {}, K: round(K0), Af: round(Af), Ab: round(Ab), S, sil, txt: null, seam })
  if (flat) for (const L of Ls.list) if (!L.cls) L.cls = 'wm-k'
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}
// a printed eye: a light ring, an ink pupil and a catchlight (drawing units)
function eye(x, y, r = 1.1, cls = 'wm-k') {
  const [cx, cy] = tf([x, y]), s = K.SCALE
  return [
    ['circle', { cx: r2(cx), cy: r2(cy), r: r2((r + 0.35) * s), fill: col('edge'), class: cls }],
    ['circle', { cx: r2(cx), cy: r2(cy), r: r2(r * s), fill: col('ink'), class: cls }],
    ['circle', { cx: r2(cx - 0.3 * r * s), cy: r2(cy - 0.35 * r * s), r: r2(0.36 * r * s), fill: col('shine'), class: cls }],
  ]
}
// path data moved into the style's placement
const TD = d => d.replace(/(-?\d*\.?\d+)[ ,](-?\d*\.?\d+)/g, (_, x, y) => { const [a, b] = tf([+x, +y]); return `${r2(a)} ${r2(b)}` })


// the body: a pear sitting on its haunches, the head on top, with the ear standing up
const BODY = 'M10 20.75C9.25 18.75 9.25 16 10.25 13.75C11 12 12.25 11 13.5 11C15.25 11 16.5 12.5 16.75 14.75C17 17.25 16.75 19.5 16 20.75Z'
const HEAD = 'M11.75 9.5C11.75 7.5 13 6.25 14.75 6.25C16.25 6.25 17.25 7 18 8L19.75 9.25C20.25 9.6 20.25 10.4 19.75 10.75L18.25 11.75C17.5 12.5 16.5 12.75 15.25 12.75C13.25 12.75 11.75 11.5 11.75 9.5Z'
const EAR = 'M13.25 7.25L13.75 3.75C13.85 3.1 14.6 3 14.9 3.6L16.25 6.75Z'
const FOOT = 'M13.5 20.75H17.75A1 1 0 0 1 17.75 21.75H13.5Z'
// the tail: a tall plume from the rump, up the left and curling over the top towards the head
const TAIL = 'M10.25 20.75C6.75 20.75 3.25 18.25 2.5 14C1.75 9.75 3 5.75 6.25 4C8.75 2.75 11.75 3.25 12.5 5.25C13 6.75 12 8 10.5 8C9 8 8.25 7 7.5 7.75C6.5 8.75 6.75 11.25 7.75 13.25C8.5 14.75 9.25 16 9.5 17.5Z'
// the acorn held at the chest: a nut under a cap with a stalk
const NUT = 'M17.25 14.75H20.25C20.25 16.75 19.6 18.25 18.75 18.25C17.9 18.25 17.25 16.75 17.25 14.75Z'
const CAP = 'M16.75 14.75C16.75 13.6 17.6 13 18.75 13C19.9 13 20.75 13.6 20.75 14.75Z M18.6 13.25L18.9 12.25'

export default function render(icon) {
  const name = (icon && icon.name) || 'squirrel'
  const k = reg([BODY, HEAD, EAR, FOOT])
  const tail = minus(reg(TAIL), grow(k, K.GAP + 0.15))
  const acorn = reg([NUT, CAP])
  tube('M18.75 13.25L19.1 12.1', 0.6, acorn)
  const out = paint(name, { K: k, Ab: tail, Af: acorn, flat: true })
  const [nx, ny] = tf([20, 10])
  return [
    ...out,
    ...eye(16, 8.75, 0.8),
    ['circle', { cx: r2(nx), cy: r2(ny), r: r2(0.5 * K.SCALE), fill: col('ink'), class: 'wm-k' }],
  ]
}
