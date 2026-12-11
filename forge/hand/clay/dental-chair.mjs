// forge/hand/clay/dental-chair.mjs: a teal clay dental chair in side view: a reclined back with a round headrest, a
// seat and a sloping leg rest on a pedestal and base, and a separate golden dome lamp hanging from an overhead arm (A, the
// part the motion spec sways). The generated chair read as an armchair with a bell. Same model and light (_clay-core.mjs).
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

const CHAIR = { c2: '#FFC247', c3: '#E8903A' }
// back: a thick reclined slab from the headrest down to the seat
const BACK = 'M3.6 7.6C4.6 6.6 6.2 6.8 7 7.8L11.4 13.4L8.2 16L3.4 10C2.8 9.2 2.9 8.2 3.6 7.6Z'
const SEAT = 'M8.6 13H16.8A1.7 1.7 0 0 1 16.8 16.4H8.6A1.7 1.7 0 0 1 8.6 13Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'dental-chair'
  const nodes = build(skeleton(name, [
    { d: BACK, plate: 'K', fill: true },
    { d: SEAT, plate: 'K', fill: true },
    { d: circ(3.4, 4.4, 1.8), plate: 'K', fill: true },         // headrest
    { d: 'M4.2 6L4.8 7.2', plate: 'K' },
    { d: 'M16.4 15L19.6 18.2', plate: 'K' },                     // leg rest
    { d: 'M12.5 16.4V20.4M8.6 20.8H16.4', plate: 'K' },          // pedestal and base
    // the lamp: an arm from the ceiling mount, a dome hanging over the chair
    { d: 'M21.4 1.8H15.5V4.6', plate: 'A' },
    { d: 'M11.6 8.4A3.9 3.6 0 0 1 19.4 8.4Z', plate: 'A', fill: true },
  ]))
  return nodes.map(n => recolor(n, CHAIR))
}
