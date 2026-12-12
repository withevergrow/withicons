// forge/hand/clay/cctv.mjs: a clay security camera in side view: a boxy light-grey housing with a sun visor, a big dark
// glossy lens on its front end, held by a short arm from its top to a wall bracket at the upper right (the generated camera read as a
// megaphone). Same model and light as the generator (_clay-core.mjs); camera colour fallbacks.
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

const CAM = { c1: '#E4E8F2', tint: '#FFFFFF', shadow: '#28304E', c2: '#8C94AD', c3: '#2E3550', ink: '#1C2238' }
// housing: a rounded box tilted a little nose-down, the visor a lip along its top
// housing: a rounded box tilted a little nose-down, the visor a lip along its top
const BODY = 'M5.4 7.6L17.4 9.4A1.8 1.8 0 0 1 18.9 11.4L18.4 14.4A1.8 1.8 0 0 1 16.4 15.9L4.6 14.1A1.8 1.8 0 0 1 3.1 12.1L3.4 9.1A1.8 1.8 0 0 1 5.4 7.6Z'
const VISOR = 'M2.6 6.6L18 8.4'
const LENS = circ(4.8, 11.4, 2.2)
const WALL = 'M20.2 2.6H22.2V11.4H20.2Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'cctv'
  const nodes = build(skeleton(name, [
    { d: BODY, plate: 'K', fill: true },
    { d: VISOR, plate: 'K' },
    { d: 'M14.6 8.2L16.6 4.6H20.6', plate: 'A' },
    { d: WALL, plate: 'A', fill: true },
    { d: LENS, plate: 'S' },
  ]))
  return nodes.map(n => recolor(n, CAM))
}
