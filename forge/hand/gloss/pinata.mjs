// forge/hand/gloss/pinata.mjs — a glossy party pinata: a chunky donkey (barrel body, raised neck and head with a
// blunt snout, two tall ears, four stubby legs and a tail) banded by two carved fringe zigzags, with a carved eye,
// hanging from a rope (wm-a, swayed by the motion spec). The generated drawing was a thin-legged donkey scribble.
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

const BODY = 'M5 10.5H12.25V6.5A1.75 1.75 0 0 1 14 4.75H19.75A1.75 1.75 0 0 1 21.5 6.5V8A1.75 1.75 0 0 1 19.75 9.75H16.75V15.25A1.75 1.75 0 0 1 15 17H5A1.75 1.75 0 0 1 3.25 15.25V12.25A1.75 1.75 0 0 1 5 10.5Z'
const ZIG = y => 'M3 ' + y + [4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5].map((x, i) => 'L' + x + ' ' + (i % 2 ? y : y - 1)).join('')

export default function render() {
  const s = sk('pinata', [], [BODY, bar('M5.5 17V20.5M8.25 17V20.5M11.5 17V20.5M14.25 17V20.5', 1.9), bar('M13.5 4.75L12.75 1.75M16.25 4.75L16.75 1.75', 1.8), bar('M3.5 11.5L1.75 14.75', 1.5)],
    [ZIG(13), ZIG(15.25), ring(18.25, 7, 0.65)])
  const rope = ['path', { d: 'M8.5 10.5V1', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, 'stroke-linecap': 'round', class: 'wm-a' }]
  return [rope, ...draw(s, 'wm-k')]
}
