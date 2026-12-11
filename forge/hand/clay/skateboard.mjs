// forge/hand/clay/skateboard.mjs: a clay skateboard from the side: a long slim violet deck with gently kicked-up nose and tail,
// two truck knobs under it and two plump orange wheels (the generated deck curled up like a bracket and read as a sled).
// Same model and light as the generator (_clay-core.mjs).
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

// the deck: a slim plank, flat in the middle, its nose and tail kicked up
const DECK = 'M2.5 9.75C3 12.5 4.5 14 6.75 14H17.25C19.5 14 21 12.5 21.5 9.75L20.25 9.5C19.75 11.5 18.75 12.25 17.25 12.25H6.75C5.25 12.25 4.25 11.5 3.75 9.5Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'skateboard'
  return build(skeleton(name, [
    // trucks: two short knobs under the deck (they also anchor the deck to the body)
    { d: disc(7, 14.75, 0.3), plate: 'K' },
    { d: disc(17, 14.75, 0.3), plate: 'K' },
    { f: DECK, plate: 'K' },
    // wheels
    { d: disc(7, 17.75, 0.8), f: disc(7, 17.75, 2), plate: 'A' },
    { d: disc(17, 17.75, 0.8), f: disc(17, 17.75, 2), plate: 'A' },
  ]))
}
