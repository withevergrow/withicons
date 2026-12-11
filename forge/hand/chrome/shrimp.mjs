// forge/hand/chrome/shrimp.mjs — a shrimp in polished chrome, curled in a clear C that opens to the right: a big rounded
// head-shell at the top right with a pointed beak, a printed eye and two long gunmetal antennae sweeping back over the
// top, a body of five shell segments (parted by dark seams) shrinking round the curl, and a gunmetal fan tail at the
// bottom. The generated drawing was a busy knot of curves. Motion: the whole shrimp floats and darts (wm-k).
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


// the C: centre line from the head round the left to the tail (drawing units)
const CX = 11.5, CY = 12.5, RC = 5.25
const arcPt = a => [CX + RC * Math.cos(a * Math.PI / 180), CY + RC * Math.sin(a * Math.PI / 180)]
const SPINE = 'M' + [-70, -100, -130, -160, -190, -220, -250, -280].map(a => arcPt(a).map(r2).join(' ')).join('L')
// head shell with a beak pointing right
const HEAD = 'M10.75 6.5C10.75 4.25 12.75 3 15 3C17 3 18.5 3.75 19.5 4.75L22 5.5L19.5 6.5C19 8.25 17.25 9.5 15 9.5C12.75 9.5 10.75 8.5 10.75 6.5Z'
// fan tail: two lobes splayed down and right from the end of the curl
const TAIL = 'M12.5 16.75L17.75 15.75C18.5 15.6 19 16.25 18.6 16.9L17.25 18.75L18 20.75C18.25 21.5 17.6 22 16.9 21.6L12.5 19.25Z'
// antennae: from the beak's root, sweeping up and back over the shell
const ANT = 'M18.25 4.5C16.5 1.75 11 1.5 6.5 2.75M17.75 5C14.75 3.25 9.5 4 5.25 6'

export default function render(icon) {
  const name = (icon && icon.name) || 'shrimp'
  const k = taper(SPINE, 2.6, 1.6)
  reg(HEAD, k)
  const back = reg(TAIL)
  tube(ANT, 0.75, back)
  const out = paint(name, { K: k, Ab: back, flat: true })
  // shell seams: short dark cuts across the curl, between the segments (output units)
  const seams = [-115, -145, -175, -205, -235].map(a => {
    const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), u = (a + 70) / -210
    const r = 2.6 + (1.6 - 2.6) * u - 0.45
    return `M${TD(`${r2(CX + (RC - r) * c)} ${r2(CY + (RC - r) * s)}`)}L${TD(`${r2(CX + (RC + r) * c)} ${r2(CY + (RC + r) * s)}`)}`
  }).join('')
  return [
    ...out,
    ['path', { d: seams, stroke: col('c3'), 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-k' }],
    ...eye(15.5, 5.5, 0.85),
  ]
}
