// forge/hand/gloss/rat.mjs — a glossy rat in side profile facing left: a long body with an arched back and a pointed
// snout, a big round ear standing behind the head (parted from it by a clear gap), a carved eye, two small feet and a
// long tail curling up behind. The generated drawing was a small earless mound with no tail (a mole or a blob).
import { parsePath, resample, ribbon, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, normalize, roundStrokeSet } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- a skeleton fed through the gloss renderer itself (same SDF mass, same carved light) ----
// paths [{ d, plate }] inflate to the style's 2.7u tube; fills are path data or region sets; cutouts are carved
const offRow = y => { const t = (y + 0.8) * 10; return Math.abs(t - Math.round(t)) < 1e-3 ? y + 0.003 : y }
function sk(name, paths = [], fills = [], cutouts = []) {
  const P = paths.map((p, i) => ({ id: `p${i}`, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const F = fills.map(f => {
    // (a vertex lying exactly on one of the field's 0.1u scanline rows can drop that row's crossing: lift it a hair)
    if (typeof f !== 'string') { f = f.map(r => r.map(([x, y]) => [x, offRow(y)])); return { d: '', subs: f.map(r => ({ pts: r, closed: true })), set: f } }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(s => s.pts)) }
  })
  const C = cutouts.map(d => ({ d, subs: parsePath(d) }))
  return {
    name, paths: P, fills: F, cutouts: C,
    lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: F.length ? unionSets(F.map(f => f.set)) : [],
  }
}
// a round-capped bar of width w along d (a region: slimmer than the 2.7u tube)
const bar = (d, w) => unionSets(parsePath(d).map(s => roundStrokeSet(s.pts, w, s.closed)))
// a round-capped ribbon along d tapering from width w0 to w1
function taper(d, w0, w1) {
  const pts = resample(parsePath(d, 0.1)[0].pts, 0.2).map(o => o.p)
  const body = normalize(ribbon(pts, (t, i, u) => w0 + (w1 - w0) * u).outer)
  const a = pts[0], b = pts.at(-1)
  return unionSets([body, normalize(circle(a[0], a[1], w0 / 2, 0.15)), normalize(circle(b[0], b[1], w1 / 2, 0.15))])
}
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ring = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const draw = (s, cls) => gloss.render(s).map(([t, a]) => [t, { ...a, class: cls || a.class || 'wm-k' }])
import { dilate } from '../../kernel/bool.mjs'

const BODY = 'M1.25 15.25C2.5 13.5 5 10.25 8.75 9.75C10.5 8.5 12.5 7.75 14.25 7.75C18 7.75 20.25 10.75 20.25 14.5C20.25 16.75 19.25 18.25 17.25 18.25H4C1.75 18.25 0.75 16.5 1.25 15.25Z'

export default function render() {
  const body = setOf(parsePath(BODY).map(s => s.pts))
  const ear = differenceSets(disc(7.75, 7.75, 3), dilate(body, 0.6))
  const s = sk('rat', [], [body, ear, bar('M6.25 18.25V20.25M15.5 18.25V20.25', 2.3), taper('M19.5 16C22 16 23 14 22.6 11.75C22.3 10.25 21.25 9.5 21.25 8', 1.9, 0.8)],
    [ring(5.25, 13.5, 0.75)])
  return draw(s, 'wm-k')
}
