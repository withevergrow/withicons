// forge/hand/chrome/hand-helping.mjs — a helping hand in polished chrome: an open hand lying palm up, fingers extended
// flat to the right and parted by one groove, the thumb raised on its own, a gunmetal wrist cuff at the left, and a
// hot-pink enamel heart floating just above the palm (the care being offered). The generated drawing was a flat blob
// with a bump that read as a boot or a fish. Motion: the whole icon floats and nods (wm-k; the heart is wm-s).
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


// the hand: a deep palm at the left, four fingers held together and straight out to the right, round at the tips
const HAND = 'M5.25 13.25H11.5L13.5 13.75H19.75C21.1 13.75 22 14.75 22 15.9C22 17.1 21.1 18 19.75 18H15C13.25 18 12 20.5 9.25 20.5H5.25Z'
// the thumb: raised from the palm on its own, leaning out to the upper right
const THUMB = 'M8.75 13.5L11.75 9.25'
// one seam along the fingers: the top finger lies over the rest
const PART = 'M14.5 15.9L20.5 15.9'
const CUFF = 'M2.75 12.5H5.25V21.25H2.75A1 1 0 0 1 1.75 20.25V13.5A1 1 0 0 1 2.75 12.5Z'
// the heart, offered above the palm
const HEART = 'M17.25 11C14.5 9.25 13.25 7.5 13.25 5.75C13.25 4.25 14.4 3.25 15.6 3.25C16.4 3.25 17 3.7 17.25 4.25C17.5 3.7 18.1 3.25 18.9 3.25C20.1 3.25 21.25 4.25 21.25 5.75C21.25 7.5 20 9.25 17.25 11Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'hand-helping'
  const k = reg(HAND)
  tube(THUMB, 2.6, k)
  const cuff = reg(CUFF)
  const out = paint(name, { K: minus(k, grow(cuff, 0.5)), Ab: cuff, S: reg(HEART) })
  return [...out, ['path', { d: TD(PART), stroke: col('c3'), 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-k' }]]
}
