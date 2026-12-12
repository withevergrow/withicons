// forge/hand/luxe/person-dancing.mjs — a dancer at full person weight: a big sapphire head, a leaning torso, one leg kicked up to the side
// and one gold arm flung high with the other swinging low (the generated one was a spindly stick figure).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}
const retag = (nodes, cls) => nodes.map(([t, a, c]) => [t, { ...a, class: a.class === 'wm-shadow' ? a.class : cls }, ...(c ? [c] : [])])

TUNE['person-dancing'] = { wk: 2.5, wa: 2.2, aFront: true }

const HEAD = 'M13.75 4.25 A2.25 2.25 0 1 1 9.25 4.25 A2.25 2.25 0 1 1 13.75 4.25 Z'
const G = {
  paths: [
    { d: HEAD, plate: 'K' },
    { d: 'M12.5 8.75 L12 14 L9.5 17.5 L10 21.25', plate: 'K' },
    { d: 'M12 14 L16 15.75 L19 13.75', plate: 'K' },
    { d: 'M18 2.75 L16 7 L12.5 8.75 L9 10.5 L7 13.25', plate: 'A' },
  ],
  fills: [HEAD],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
