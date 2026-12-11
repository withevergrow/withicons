// forge/hand/gloss/fishing-rod.mjs — a glossy fishing rod: a bold rod tapering from a thick grip to a fine tip, a
// round reel with a carved hub and a crank knob under the grip, and a line dropping in a soft curve to a fat bobber
// banded by a carved groove, with a hook below (line, bobber and hook are wm-a, dropped by the motion spec). The
// generated drawing was a thin scratchy diagonal with a blob reel and a barely-there line.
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

export default function render() {
  const rod = sk('fishing-rod', [], [taper('M2.75 21.25L17.75 3', 3.2, 1.5), ring(8.75, 17.5, 2.6), bar('M8.75 17.5L11.75 19.25', 1.2), disc(11.75, 19.25, 0.95)],
    [ring(8.75, 17.5, 0.8)])
  const bob = sk('fishing-rod', [], ['M20 12.25A2.4 2.75 0 0 1 20 17.75A2.4 2.75 0 0 1 20 12.25Z'], ['M17 15H23'])
  const line = ['path', { d: 'M17.75 3C19.5 5 20.25 8.5 20 12.25M20 17.75V20.25A1.4 1.4 0 0 1 17.2 20.25V19.5', fill: 'none', stroke: 'currentColor', 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-a' }]
  return [...draw(rod, 'wm-k'), line, ...draw(bob, 'wm-a')]
}
