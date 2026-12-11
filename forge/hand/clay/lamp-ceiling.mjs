// forge/hand/clay/lamp-ceiling.mjs: a clay pendant lamp: a small ceiling canopy, a slim cord, a wide violet dome
// shade with a socket cap, and a warm yellow bulb glowing out under its rim (the generated lamp read as a bell or a
// jellyfish with little feet). Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

// a skeleton in the shape the clay model expects: parts { d (a line), f (a fill), plate }, cutouts are creases / pits
function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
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
// a disc as a closed path (an anchor dot or a round fill)
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

const CANOPY = 'M8.5 3.75C8.5 2.5 9.75 1.75 12 1.75C14.25 1.75 15.5 2.5 15.5 3.75Z'
const CORD = 'M11.6 3.5H12.4V8.5H11.6Z'
const CAP = 'M10.25 9.25V8.25C10.25 7.6 11 7.25 12 7.25C13 7.25 13.75 7.6 13.75 8.25V9.25Z'
const SHADE = 'M3.75 16.25C3.75 11.5 7.5 8.5 12 8.5C16.5 8.5 20.25 11.5 20.25 16.25Z'
const BULB = 'M8.75 16A3.25 3.25 0 0 0 15.25 16Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'lamp-ceiling'
  const nodes = build(skeleton(name, [
    { d: disc(12, 2.75, 0.1), plate: 'K' },
    { f: CANOPY, plate: 'K' },
    { f: CORD, plate: 'K' },
    { f: CAP, plate: 'K' },
    { d: disc(12, 13, 1.5), f: SHADE, plate: 'K' },
    { d: disc(12, 17.25, 0.3), f: BULB, plate: 'A' },
  ]))
  return nodes.map(n => recolor(n, { c2: '#FFD24A', c3: '#FF9A2E' }))
}
