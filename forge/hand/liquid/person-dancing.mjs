// forge/hand/liquid/person-dancing.mjs — a dancer in one piece of clear liquid glass: a round head, a leaning torso, one arm flung up, one out, a kicking leg; chunky limbs at the walking figure's weight.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_liquid-core.mjs'

// a prepared skeleton for the liquid glass model: [d, plate] centrelines, fill masses, cut-through cutouts
function glass(name, paths, fills = [], cutouts = []) {
  const ps = paths.map(([d, plate], i) => ({ id: 'p' + i, d, plate, subs: parsePath(d) }))
  return {
    name, paths: ps,
    lines: ps.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fills: fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } }),
    cutouts: cutouts.map(d => ({ d, subs: parsePath(d) })),
  }
}
const circ = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const HEAD = circ(14.75, 4.25, 1)
export default function render(icon) {
  return build(glass((icon && icon.name) || 'person-dancing', [
    [HEAD, 'K'],
    ['M13.75 8.75 L12 14', 'K'],               // torso
    ['M13.75 8.75 L10.25 7.25 L8.25 3', 'K'],   // arm flung up
    ['M13.75 8.75 L17 11 L19.75 10', 'K'],      // arm out
    ['M12 14 L9.25 17.25 L10.25 21', 'K'],      // standing leg
    ['M12 14 L15.75 15.75 L17.25 20', 'K'],     // kicking leg
  ], [HEAD])) || []
}
