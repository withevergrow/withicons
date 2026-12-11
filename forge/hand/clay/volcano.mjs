// forge/hand/clay/volcano.mjs: a rocky clay volcano: a broad brown cone with a crater notch at the top, an orange
// lava stream pressed on it running down from the crater, and ember blobs flying up (the generated volcano was a violet
// cone with three finger-like spikes). Same model and light as the generator (_clay-core.mjs).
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

const ROCK = { c1: '#9A6B58', tint: '#E9CBBE', shadow: '#341208', c2: '#FF8A2E', c3: '#E2401F' }
const CONE = 'M2.5 20.5L8.25 10.25C8.75 9.4 9.75 9.25 10.4 9.9L12 11.25L13.6 9.9C14.25 9.25 15.25 9.4 15.75 10.25L21.5 20.5Z'
// lava: a pool in the crater and a stream winding down the front
const LAVA = 'M12 11.5C12 13.5 10.5 14.25 10.75 16.25C10.9 17.4 12 18 11.75 19.25'

export default function render(icon) {
  const name = (icon && icon.name) || 'volcano'
  const nodes = build(skeleton(name, [
    { d: disc(12, 16.5, 1.5), f: CONE, plate: 'K' },
    { d: LAVA, plate: 'A' },
    // embers flying up out of the crater
    { d: disc(12, 6.5, 0.25), plate: 'A' },
    { d: disc(8.25, 5.25, 0.05), plate: 'A' },
    { d: disc(15.75, 5.25, 0.05), plate: 'A' },
  ]))
  return nodes.map(n => recolor(n, ROCK))
}
