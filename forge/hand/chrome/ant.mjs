// forge/hand/chrome/ant.mjs — an ant in side view facing right, in polished chrome: three clearly separate body ovals
// (a big abdomen, a small thorax, a round head) joined by thin waists, six thin chrome legs in three pairs, bent at the knee, a
// printed eye, and two bent gunmetal antennae. The generated drawing merged the segments into one lumpy mass with stub
// legs. Motion: the body scurries (wm-k), the antennae twitch about their root (wm-a, origin 18.5 8).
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

const ABDOMEN = 'M1.5 12.5C1.5 9.5 3.75 7.75 6.25 7.75C8.9 7.75 10.5 9.75 10.5 12.25C10.5 15 8.5 16.75 6 16.75C3.4 16.75 1.5 15 1.5 12.5Z'
const THORAX = 'M11.25 12.25C11.25 11 12.4 10.25 13.5 10.25C14.75 10.25 15.6 11.1 15.6 12.25C15.6 13.5 14.6 14.25 13.4 14.25C12.25 14.25 11.25 13.5 11.25 12.25Z'
const HEAD = discD(19, 10.25, 2.9)
const WAIST = 'M9.75 12.25H12.25M15 12H16.75'
// six legs in three pairs (back, middle, front), from three roots along the thorax, each bent outward at the knee
const LEGS = 'M12 13.4L8.5 14.75L5.75 20.25M12.75 13.9L10 16.25L8.75 20.75' +
  'M13.25 14.1L12.5 17L11.75 20.75M13.75 14.1L14.25 17L14.75 20.75' +
  'M14.25 13.9L17 16.25L18.25 20.75M14.75 13.4L18.5 14.75L21.25 20.25'
// two elbowed antennae from the crown of the head
const ANTENNAE = 'M17.75 7.75L17 4.5L19.25 2.25M19.75 7.75L21 5L22.75 4.25'
export default function render(icon) {
  const name = (icon && icon.name) || 'ant'
  const k = reg([ABDOMEN, THORAX, HEAD])
  tube(WAIST, 0.9, k)
  tube(LEGS, 1.05, k)
  const ant = tube(ANTENNAE, 1.2)
  return [...paint(name, { K: k, Ab: ant }), ...eye(20, 9.75, 0.85)]
}
