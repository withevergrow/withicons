// forge/hand/clay/skateboard.mjs: a clay skateboard from the side: a long slim violet deck with gently kicked-up nose and tail,
// two truck knobs under it and two plump orange wheels (the generated deck curled up like a bracket and read as a sled).
// Same model and light as the generator (_clay-core.mjs).
import { parsePath, resample, distToPolyline, pointInRing } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

// a fill's own plate: tiny closed rings set just inside its edge (their tubes stay within the fill), so the fill keeps its
// exact outline and is claimed by its plate rather than by whichever line runs nearest
const R = { K: 1.33, A: 1.21, S: 1.21 }
function anchors(f, plate) {
  const r = R[plate], out = []
  for (const s of parsePath(f)) {
    if (!s.closed) continue
    for (const o of resample(s.pts, 0.6, true)) {
      for (const sg of [1, -1]) {
        const p = [o.p[0] - sg * o.t[1] * (r + 0.02), o.p[1] + sg * o.t[0] * (r + 0.02)]
        if (pointInRing(p, s.pts) && distToPolyline(p, s.pts, true) >= r) out.push(p)
      }
    }
  }
  return out.map(([x, y]) => { const a = Math.round(x * 100) / 100, b = Math.round(y * 100) / 100; return `M${a} ${b}h0.02v0.02h-0.02Z` }).join('')
}
// a skeleton in the shape the clay model expects: parts { d (a line), f (a fill), plate }, cutouts are creases / pits
function skeleton(name, parts, cuts = []) {
  const P = parts.map(p => (p.d || !p.f) ? p : { ...p, d: anchors(p.f, p.plate || 'K') }).filter(p => p.d)
  const paths = P.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  // fills carry evenly spaced ring points (straight edges too), so the plate vote samples the whole outline
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.closed ? resample(s.pts, 0.25, true).map(o => o.p) : s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// natural clay colours for this object: only the fallbacks change, every colour stays a role variable
function recolor(n, MAP) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-(\w+), #[0-9A-Fa-f]+\)/g, (m, r) => MAP[r] ? `var(--with-clay-${r}, ${MAP[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, MAP))] : [tag, b]
}
// a dot: a tiny closed ring the model strokes as a ball; a disc as a closed path
const dot = (x, y) => `M${x} ${y}h0.02v0.02h-0.02Z`
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

// the deck: a long plank, flat in the middle, its nose and tail gently kicked up
const DECK = 'M2.75 10.5C3.25 12.5 4.5 13.25 6.5 13.25H17.5C19.5 13.25 20.75 12.5 21.25 10.5'

export default function render(icon) {
  const name = (icon && icon.name) || 'skateboard'
  return build(skeleton(name, [
    { d: DECK, plate: 'K' },
    // trucks and wheels
    { d: dot(7, 18.5), f: disc(7, 18.5, 2.25), plate: 'A' },
    { d: 'M7 14.75V17', plate: 'A' },
    { d: dot(17, 18.5), f: disc(17, 18.5, 2.25), plate: 'A' },
    { d: 'M17 14.75V17', plate: 'A' },
  ]))
}
