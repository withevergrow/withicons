// forge/hand/gloss/worm.mjs — a glossy earthworm crawling right: a plump body arched over one hump, parted into four
// rounded segments by narrow gaps, a rounded head with a carved eye and a tapering tail. The generated drawing was a
// short lumpy squiggle with merged segments and no head.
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

const BODY = 'M2.5 19.75C5 19.75 5.75 16.75 7 13.75C8.5 10.25 10 8.25 12.5 8.25C15.25 8.25 16.75 11.5 18.5 15'
// segments: slices of the tapered body between these stations (u along the centreline), 1u apart, their four
// corners eased r0.7 so each one is a soft pillow
const W0 = 2.4, W1 = 4.6, CUTS = [0, 0.32, 0.56, 0.79, 1], GAP = 1, EASE = 0.7
const f = v => Math.round(v * 1000) / 1000
function eased(poly, corners) {
  const m = poly.length, at = (a, b, d) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [a[0] + (b[0] - a[0]) / l * d, a[1] + (b[1] - a[1]) / l * d] }
  let d = ''
  poly.forEach((p, i) => {
    if (!corners.includes(i)) { d += (d ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1]); return }
    const a = at(p, poly[(i - 1 + m) % m], EASE), b = at(p, poly[(i + 1) % m], EASE)
    d += (d ? 'L' : 'M') + f(a[0]) + ' ' + f(a[1]) + 'Q' + f(p[0]) + ' ' + f(p[1]) + ' ' + f(b[0]) + ' ' + f(b[1])
  })
  return d + 'Z'
}
function segments() {
  const pts = resample(parsePath(BODY, 0.1)[0].pts, 0.1), n = pts.length - 1, L = n * 0.1
  const w = u => W0 + (W1 - W0) * u
  return CUTS.slice(1).map((u1, i) => {
    const u0 = CUTS[i] + (i ? GAP / 2 / L : 0), ue = u1 - (i < CUTS.length - 2 ? GAP / 2 / L : 0)
    const run = pts.slice(Math.round(u0 * n), Math.round(ue * n) + 1)
    const Lp = [], Rp = []
    run.forEach((o, k) => { const h = w(u0 + (ue - u0) * k / (run.length - 1)) / 2, nn = [-o.t[1], o.t[0]]; Lp.push([o.p[0] + nn[0] * h, o.p[1] + nn[1] * h]); Rp.push([o.p[0] - nn[0] * h, o.p[1] - nn[1] * h]) })
    const d = eased([...Lp, ...Rp.reverse()], [0, Lp.length - 1, Lp.length, 2 * Lp.length - 1])
    const set = setOf(parsePath(d, 0.1).map(q => q.pts))
    return i ? set : unionSets([set, disc(run[0].p[0], run[0].p[1], W0 / 2)])
  })
}

export default function render() {
  const s = sk('worm', [], [...segments(), ring(18.9, 15.6, 2.85)],
    [ring(19.6, 14.75, 0.75)])
  return draw(s, 'wm-k')
}
