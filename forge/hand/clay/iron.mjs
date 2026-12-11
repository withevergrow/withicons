// forge/hand/clay/iron.mjs: a clay clothes iron from the side: a violet body with a pointed nose, a loop handle over
// it, a pink dial, a silver soleplate under the body and soft steam puffs rising off the nose (the generated iron
// merged into a boot). Same model and light as the generator (_clay-core.mjs).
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

const BODY = 'M2.75 16.75C3.25 13.25 6.25 11 10.5 11H19.25C20.5 11 21.25 12 21.25 13.25V16.75Z'
const HANDLE = 'M9.75 11V9.25C9.75 7.75 10.75 6.75 12.25 6.75H18.75C20 6.75 20.75 7.5 20.75 8.75V11'

export default function render(icon) {
  const name = (icon && icon.name) || 'iron'
  const nodes = build(skeleton(name, [
    { f: BODY, plate: 'K' },
    { d: HANDLE, plate: 'K' },
    // soleplate: a silver plate along the bottom, pointed at the nose
    { d: 'M4 17.75H20.25', plate: 'S' },
    // steam puffs off the nose
    { f: disc(4.25, 9.5, 1.5), plate: 'A' },
    { f: disc(6.75, 6.5, 1.25), plate: 'A' },
    { d: dot(3.75, 5.25), plate: 'A' },
  ], [disc(15.5, 13.9, 0.9)]))
  // pale steam (c2) and a silver soleplate (c3)
  return nodes.map(n => recolor(n, { c2: '#F4F2FF', c3: '#B4BED6' }))
}
