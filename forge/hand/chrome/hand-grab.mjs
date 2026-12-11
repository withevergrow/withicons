// forge/hand/chrome/hand-grab.mjs — a grabbing fist in polished chrome, seen from the front: four curled finger bumps
// across the top parted by grooves, a thumb wrapped across the front of the fingers (cut free by its own groove), and
// a gunmetal wrist cuff below. The generated drawing was a cloud-like loaf with two slots and no fingers or thumb.
// Motion: the whole fist squeezes (wm-k).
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


// the fist: four finger bumps (index at the right is tallest) over a squared-off back of the hand
const FINGER = (x, top) => `M${x} 12V${top + 1.75}A1.75 1.75 0 0 1 ${x + 3.5} ${top + 1.75}V12Z`
const FIST = [FINGER(4.5, 6.75), FINGER(8, 5.25), FINGER(11.5, 4.75), FINGER(15, 5.5),
  'M4.5 10H18.5V16C18.5 18 17 19.25 15 19.25H8C6 19.25 4.5 18 4.5 16Z']
// the thumb: its root at the right edge, wrapped across the front of the fingers, its round tip at the left
const THUMB = 'M10.25 12H17.5C19 12 20 13 20 14.4C20 15.75 19 16.75 17.6 16.75L13.25 16.25H10.25C9 16.25 8.1 15.4 8.1 14.1C8.1 12.85 9 12 10.25 12Z'
// grooves between the fingers, down to the thumb
const PARTS = 'M8 7.25V11.5M11.5 6.5V11.5M15 7V11.5'
const CUFF = 'M8 19.75H15A1 1 0 0 1 16 20.75V22.5H7V20.75A1 1 0 0 1 8 19.75Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'hand-grab'
  const fist = reg(FIST)
  const th = reg(THUMB)
  // the fingers stop short of the thumb: a clean groove all round its upper edge
  let k = minus(fist, grow(th, 0.55))
  k = minus(k, tube(PARTS, 0.55))
  F.union(k, th)
  const cuff = reg(CUFF)
  return paint(name, { K: minus(k, grow(cuff, 0.5)), Ab: cuff, flat: true })
}
