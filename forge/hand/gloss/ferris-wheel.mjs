// forge/hand/gloss/ferris-wheel.mjs — a glossy Ferris wheel: an open rim ring on a hub with six slim spokes and six
// gondola beads ringed round the rim (the wheel is wm-a, spun about the hub by the motion spec), standing on a sturdy A-frame that runs out from under the rim
// with a ground bar. The generated drawing filled the wheel into a disc with a thick X star (a fan or a pinwheel).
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

const C = [12, 9.5], R = 5.25, RW = 0.7, POD = 1.15, PR = R + RW + 0.55 + POD
const at = (a, r) => [C[0] + r * Math.cos(a * Math.PI / 180), C[1] + r * Math.sin(a * Math.PI / 180)]
const ANG = [30, 90, 150, 210, 270, 330]
const SPOKES = [0, 60, 120, 180, 240, 300].map(a => { const p = at(a, 1.5), q = at(a, R); return 'M' + p.join(' ') + 'L' + q.join(' ') }).join('')

// the A-frame's legs run from under the rim (on the line from the hub) to the ground
const foot = (x) => { const dx = x - C[0], dy = 21.25 - C[1], l = Math.hypot(dx, dy), k = (R + RW + 0.3) / l; return 'M' + (C[0] + dx * k) + ' ' + (C[1] + dy * k) + 'L' + x + ' 21.25' }
const LEGS = foot(5.75) + foot(18.25)

export default function render() {
  const stand = sk('ferris-wheel', [], [bar(LEGS, 1.9), bar('M3.75 21.5H20.25', 2)])
  const wheel = sk('ferris-wheel', [], [differenceSets(disc(C[0], C[1], R + RW), disc(C[0], C[1], R - RW)), bar(SPOKES, 1), disc(C[0], C[1], 1.6), ...ANG.map(a => disc(...at(a, PR), POD))],
    [ring(C[0], C[1], 0.6)])
  return [...draw(stand, 'wm-k'), ...draw(wheel, 'wm-a')]
}
