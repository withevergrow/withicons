// forge/hand/clay/air-vent.mjs: a wide clay grille plate mounted flush with four screw pits and three recessed louvre
// slots, with one long blue wave of airflow below it (the generated vent read as a stool with legs).
// Same model and light as the generator (_clay-core.mjs); the airflow is the A part the motion spec drops.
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

const AIR = { c2: '#62C3FF', c3: '#3B8EE0' }
const PLATE = 'M5 2.5H19A2.5 2.5 0 0 1 21.5 5V11.5A2.5 2.5 0 0 1 19 14H5A2.5 2.5 0 0 1 2.5 11.5V5A2.5 2.5 0 0 1 5 2.5Z'
const slot = y => `M7 ${y - 0.85}H17A0.85 0.85 0 0 1 17 ${y + 0.85}H7A0.85 0.85 0 0 1 7 ${y - 0.85}Z`

export default function render(icon) {
  const name = (icon && icon.name) || 'air-vent'
  const nodes = build(skeleton(name, [
    { d: PLATE, plate: 'K', fill: true },
    // airflow: one long gentle wave of air under the grille
    { d: 'M4.6 19.8C6.5 18.4 8.4 18.4 10.3 19.8S14.1 21.2 16 19.8C17 19.1 18 18.8 19.4 19.2', plate: 'A' },
  ], [slot(5.6), slot(8.25), slot(10.9), circ(4.7, 4.7, 0.65), circ(19.3, 4.7, 0.65), circ(4.7, 11.8, 0.65), circ(19.3, 11.8, 0.65)]))
  return nodes.map(n => recolor(n, AIR))
}
