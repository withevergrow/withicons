// forge/hand/clay/iron.mjs: a clay clothes iron from the side: a violet body with a pointed nose, a loop handle over
// it, a pink dial, a silver soleplate under the body and soft steam puffs rising off the nose (the generated iron
// merged into a boot). Same model and light as the generator (_clay-core.mjs).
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

const BODY = 'M2.75 16.75C3.25 13.25 6.25 11 10.5 11H19.25C20.5 11 21.25 12 21.25 13.25V16.75Z'
const HANDLE = 'M9.75 11V9.25C9.75 7.75 10.75 6.75 12.25 6.75H18.75C20 6.75 20.75 7.5 20.75 8.75V11'

export default function render(icon) {
  const name = (icon && icon.name) || 'iron'
  const nodes = build(skeleton(name, [
    { d: disc(14, 14.25, 1), f: BODY, plate: 'K' },
    { d: HANDLE, plate: 'K' },
    // soleplate: a silver plate along the bottom, pointed at the nose
    { d: 'M4 17.75H20.25', plate: 'S' },
    // steam puffs off the nose
    { d: disc(4.25, 9.5, 0.35), plate: 'A' },
    { d: disc(6.25, 6.75, 0.25), plate: 'A' },
    { d: disc(3.5, 5.5, 0.15), plate: 'A' },
  ], [disc(15.5, 13.9, 0.9)]))
  // pale steam (c2) and a silver soleplate (c3)
  return nodes.map(n => recolor(n, { c2: '#F4F2FF', c3: '#B4BED6' }))
}
