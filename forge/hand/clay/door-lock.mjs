// forge/hand/clay/door-lock.mjs — a violet clay door with two recessed panels and an orange knob, and a pink candy
// padlock with a white keyhole overlapping its lower right corner, a moat of clear space round it. The generated door
// was a tall blob with the lock merged into its side and no panel or knob; here the door reads as a door first and the
// lock as a badge on it. Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
// recolour the fallbacks of the given roles (palettes still set the roles)
function recolor(n, FB) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-([a-z0-9]+), (#[0-9A-Fa-f]+)\)/g, (m, r, h) => `var(--with-clay-${r}, ${FB[r] || h})`) : a[k]
  return kids ? [tag, b, kids.map(k => recolor(k, FB))] : [tag, b]
}

const DOOR = 'M5.6 2.6H14.4A1.6 1.6 0 0 1 16 4.2V21.2H4V4.2A1.6 1.6 0 0 1 5.6 2.6Z'
const PANELS = ['M6.6 5.2H13.4V10.2H6.6Z', 'M8.6 12.4H12.6V18.6H8.6Z']
const KNOB = disc(6.1, 13.4, 0.7)
// the padlock: a candy body with the shackle rising from it (both nod together)
const SHACKLE = 'M15.1 15.2V12.8A2.4 2.4 0 0 1 19.9 12.8V15.2'
const LOCK = 'M14.6 15.6H20.4A1.4 1.4 0 0 1 21.8 17V19.8A1.4 1.4 0 0 1 20.4 21.2H14.6A1.4 1.4 0 0 1 13.2 19.8V17A1.4 1.4 0 0 1 14.6 15.6Z'
const KEYHOLE = 'M17.5 17.6V19'

export default function render(icon) {
  const name = (icon && icon.name) || 'door-lock'
  return build(skeleton(name, [
    { d: DOOR, plate: 'K', fill: true },
    { d: KNOB, plate: 'A', fill: true },
    { d: SHACKLE, plate: 'A' },
    { d: LOCK, plate: 'S', fill: true },
    { d: KEYHOLE, plate: 'S' },
  ], PANELS))
}
