// forge/hand/clay/hand-grab.mjs: a clay fist seen from the front: four curled finger rolls along the top with pressed
// creases between them, a lighter thumb wrapped across the fingers and a short wrist (the generated grab read as a
// mitten with faint lines and no thumb). Same model and light as the generator (_clay-core.mjs).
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

// the fist: four knuckle rolls on top, square sides, narrowing into the wrist
const FIST = 'M4.5 16V9.5C4.5 7.8 5.5 6.75 6.75 6.75C7.5 6.75 8 7.1 8.25 7.6C8.6 6.6 9.3 6 10.25 6C11.1 6 11.75 6.5 12 7.2C12.3 6.4 13 6 13.85 6C14.8 6 15.5 6.6 15.75 7.6C16 7.1 16.5 6.75 17.25 6.75C18.4 6.75 19.25 7.75 19.25 9.25V14.5C19.25 17 17.75 18.5 16 19.25V21.25H8.5V19.25C6.25 18.5 4.5 17.75 4.5 16Z'
// the thumb: a plump roll lying across the lower finger joints
const THUMB = 'M4.25 13.25C4.25 11.75 5.25 11 6.75 11H14C15.5 11 16.5 11.9 16.5 13.25C16.5 14.6 15.5 15.5 14 15.5H7.5C5.5 15.5 4.25 14.75 4.25 13.25Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'hand-grab'
  const nodes = build(skeleton(name, [
    { f: FIST, plate: 'K' },
    { f: THUMB, plate: 'A' },
  ], ['M8.25 7.75V10.5', 'M12 7.4V10.5', 'M15.75 7.75V10.5', 'M8.75 19.25H15.75']))
  return nodes.map(n => recolor(n, { c2: '#A99DFF', c3: '#6253E6' }))
}
