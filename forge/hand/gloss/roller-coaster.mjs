// forge/hand/gloss/roller-coaster.mjs — a glossy roller coaster: one bold track that climbs a hill, drops and swings
// through a full loop, held up by slim posts on a ground line, with a little car riding the hill crest (wm-s,
// nudged by the motion spec). The generated drawing was a tangle of thin legs and humps under a floating cap.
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

const TRACK = 'M1.25 15C3.5 15 4.25 7 8 7C11.5 7 12 15.25 15.5 15.25H22.75'
const LOOP = ring(18, 11.25, 3.75)

export default function render() {
  const s = sk('roller-coaster', [], [bar(TRACK, 2.2), bar(LOOP, 2.2)])
  const car = sk('roller-coaster', [], ['M5.5 1.25H9.25C10.25 1.25 10.75 1.75 11 2.5L11.5 4.5H4.5V2.25A1 1 0 0 1 5.5 1.25Z', disc(6.25, 5.1, 0.85), disc(9.75, 5.1, 0.85)])
  const posts = ['path', { d: 'M3 16V21.5M8 8.5V21.5M12.5 13V21.5M18 16.5V21.5M21.75 16.5V21.5M1.5 21.5H22.5', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'wm-k' }]
  return [posts, ...draw(s, 'wm-k'), ...draw(car, 'wm-s')]
}
