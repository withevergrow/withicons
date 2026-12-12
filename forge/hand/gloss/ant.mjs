// forge/hand/gloss/ant.mjs — a glossy ant from above, walking right: three distinct pillowy segments (a big oval
// abdomen, a small thorax, a round head) parted by clear waists, six slim bent legs fanning off the thorax and two
// elbowed antennae on the head (wm-a, wiggled by the motion spec). The generated drawing merged the segments into
// one lump on stubby legs (a dog or a bug blob).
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

const LEGS = 'M13.5 11.25L15.25 8.75L17.75 7.75M12 10.75L12.25 7.5L11 4.5M10.5 11.25L8.75 8.5L5.75 7.25'
  + 'M13.5 12.75L15.25 15.25L17.75 16.25M12 13.25L12.25 16.5L11 19.5M10.5 12.75L8.75 15.5L5.75 16.75'

export default function render() {
  const s = sk('ant', [], [
    'M1.5 12A3.3 2.75 0 0 1 8.1 12A3.3 2.75 0 0 1 1.5 12Z',
    'M9.6 12A2.4 1.85 0 0 1 14.4 12A2.4 1.85 0 0 1 9.6 12Z',
    ring(17.9, 12, 2.2),
  ])
  const legs = ['path', { d: LEGS, fill: 'none', stroke: 'currentColor', 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }]
  const ant = ['path', { d: 'M19 10.25L20 7.75L22.5 6.75M19 13.75L20 16.25L22.5 17.25', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }]
  return [legs, ...draw(s, 'wm-k'), ant]
}
