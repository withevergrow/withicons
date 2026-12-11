// forge/hand/clay/axe.mjs: a clay axe on the diagonal: a steel crescent blade with a pressed bevel line along its
// curved cutting edge, set on a straight wooden handle that runs down to the bottom left (the generated axe read as a
// mushroom). Same model and light as the generator (_clay-core.mjs); steel and wood colour fallbacks.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

// a skeleton in the shape the clay model expects: parts [{ d, plate, fill }], closed cutouts become pits / dents / creases
function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = p.set ? [] : parsePath(p.d); return { d: p.d, subs, set: p.set || setOf(subs.map(s => s.pts)) } })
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
const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const circ = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`

const STEEL = { c1: '#AEB9D0', tint: '#F4F7FD', shadow: '#232B48', c2: '#D99A5B', c3: '#A8652E', ink: '#232B48' }
const HANDLE = 'M7.6 21.4L16.2 5.7'
const BLADE = 'M17 5.4C14.6 5.2 12.2 3.8 10.2 1.8C6.6 3.2 4.2 6.8 4.6 10.8C7.2 10.2 10.4 10.4 13.6 11.6L15.4 8.3Z'
const POLL = 'M15.6 4.2L18.8 5.9L17.8 7.8L14.6 6.1Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'axe'
  const nodes = build(skeleton(name, [
    { d: BLADE, plate: 'K', fill: true },
    { d: POLL, plate: 'K', fill: true },
    { d: HANDLE, plate: 'A' },
    { d: 'M9.8 4.4C7.8 5.6 6.6 7.4 6.6 9.4', plate: 'K' },
  ]))
  return nodes.map(n => recolor(n, STEEL))
}
