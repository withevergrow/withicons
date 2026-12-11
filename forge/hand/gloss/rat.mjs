// forge/hand/gloss/rat.mjs — a glossy rat in side profile facing right, following the redesigned skeleton: an arched
// egg body sloping down to a pointed snout, a round ear standing off the back of the head (parted by a clear gap), a
// carved eye, two small feet and a long tapering tail curling forward under the body. The generated drawing melted
// ear and tail into one lumpy blob.
import { parsePath, resample, ribbon, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, normalize, roundStrokeSet, dilate } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// a skeleton fed through the gloss renderer itself (same SDF mass, same carved light)
const offRow = y => { const t = (y + 0.8) * 10; return Math.abs(t - Math.round(t)) < 1e-3 ? y + 0.003 : y }
function sk(name, fills = [], cutouts = []) {
  const F = fills.map(f => {
    f = f.map(r => r.map(([x, y]) => [x, offRow(y)]))
    return { d: '', subs: f.map(r => ({ pts: r, closed: true })), set: f }
  })
  const C = cutouts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths: [], fills: F, cutouts: C, lines: [], fillSet: unionSets(F.map(f => f.set)) }
}
const bar = (d, w) => unionSets(parsePath(d).map(s => roundStrokeSet(s.pts, w, s.closed)))
function taper(d, w0, w1) {
  const pts = resample(parsePath(d, 0.1)[0].pts, 0.2).map(o => o.p)
  const body = normalize(ribbon(pts, (t, i, u) => w0 + (w1 - w0) * u).outer)
  const a = pts[0], b = pts.at(-1)
  return unionSets([body, normalize(circle(a[0], a[1], w0 / 2, 0.15)), normalize(circle(b[0], b[1], w1 / 2, 0.15))])
}
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ring = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`

const BODY = 'M8.5 18C5.25 18 3.5 16.25 3.5 14C3.5 10.5 6.5 8.5 10.75 8.5C14 8.5 16.25 10 17.75 11.75L21.4 14.6C21.9 15.1 21.6 16 20.9 16.1L18.75 16.4C17.75 17.5 16.5 18 15 18Z'

export default function render() {
  const body = setOf(parsePath(BODY).map(s => s.pts))
  const ear = differenceSets(disc(13.5, 8.25, 3.25), dilate(body, 0.5))
  const tail = differenceSets(taper('M4.75 16.25C2.5 16.75 1.5 18.75 2.5 20.25C3.5 21.5 5.75 21.5 7.75 21', 1.9, 0.8), dilate(body, 0.5))
  const s = sk('rat', [body, ear, bar('M9.75 18V20M15 18V20', 2.3), tail], [])
  // the eye is knocked out of the finished mass (evenodd), where the field's own cutouts would smooth it away
  return gloss.render(s).map(([t, a], i) => [t, { ...a, ...(i ? {} : { d: a.d + ring(17.25, 12.5, 0.85), 'fill-rule': 'evenodd' }), class: a.class || 'wm-k' }])
}
