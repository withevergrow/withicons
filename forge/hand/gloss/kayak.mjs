// forge/hand/gloss/kayak.mjs — a glossy kayak seen from above: a long pointed hull lying level with a carved oval
// cockpit, and a double-bladed paddle crossing it on the diagonal (wm-a, rocked by the motion spec), parted from the
// hull by a clear gap. The generated drawing was a diagonal blob with a splayed paddle (a bird or a leaf).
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

// the paddle: shaft a -> b, a blade at each end along the shaft
const A = [7.75, 3.25], B = [16.25, 20.75]
const u = [(B[0] - A[0]) / Math.hypot(B[0] - A[0], B[1] - A[1]), (B[1] - A[1]) / Math.hypot(B[0] - A[0], B[1] - A[1])]
const along = (p, t) => [p[0] + u[0] * t, p[1] + u[1] * t]
const pt = p => p[0] + ' ' + p[1]
const blade = (c, s) => { const a = along(c, -2.4 * s), b = along(c, 2.4 * s), n = [-u[1] * 1.45, u[0] * 1.45], m = along(c, 0.4 * s)
  return 'M' + pt(a) + 'Q' + pt([m[0] + n[0] * 1.6, m[1] + n[1] * 1.6]) + ' ' + pt(b) + 'Q' + pt([m[0] - n[0] * 1.6, m[1] - n[1] * 1.6]) + ' ' + pt(a) + 'Z' }
const SHAFT = 'M' + pt(along(A, 1.5)) + 'L' + pt(along(B, -1.5))
// the gap the paddle lies in: a closed band 1.3u + 0.8u either side
const bandOf = d => { const r = bar(d, 2.9)[0]; return 'M' + r.map(pt).join('L') + 'Z' }
const HULL = 'M1 12C4.5 9 8.5 8.75 12 8.75C15.5 8.75 19.5 9 23 12C19.5 15 15.5 15.25 12 15.25C8.5 15.25 4.5 15 1 12Z'

export default function render() {
  const hull = sk('kayak', [], [HULL], ['M10 11H14A1 1 0 0 1 14 13H10A1 1 0 0 1 10 11Z', bandOf(SHAFT)])
  const paddle = sk('kayak', [], [bar(SHAFT, 1.3), blade(along(A, 0), 1), blade(along(B, 0), -1)])
  return [...draw(hull, 'wm-k'), ...draw(paddle, 'wm-a')]
}
