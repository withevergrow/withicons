// forge/hand/luxe/api.mjs — polished gold code braces around a sapphire enamel node: { • }, the API mark
// (the generated block with gold side blobs read as a game controller or a bone).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'

function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

const NODE = 'M15.25 12 A3.25 3.25 0 1 1 8.75 12 A3.25 3.25 0 1 1 15.25 12 Z'
const G = {
  paths: [
    { d: 'M7.25 3.5 C5.5 3.5 4.75 4.5 4.75 6.25 V9.25 C4.75 10.75 4 11.75 2.5 12 C4 12.25 4.75 13.25 4.75 14.75 V17.75 C4.75 19.5 5.5 20.5 7.25 20.5', plate: 'A' },
    { d: 'M16.75 3.5 C18.5 3.5 19.25 4.5 19.25 6.25 V9.25 C19.25 10.75 20 11.75 21.5 12 C20 12.25 19.25 13.25 19.25 14.75 V17.75 C19.25 19.5 18.5 20.5 16.75 20.5', plate: 'A' },
    { d: NODE, plate: 'K' },
  ],
  fills: [NODE],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
