// forge/hand/luxe/git-cherry-pick.mjs — a sapphire main branch with one commit node, a ruby cherry commit with a gold stem on the side, and one clean gold arrow curving from the cherry down onto the branch (the generated parts read as random pieces).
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

TUNE['git-cherry-pick'] = { wa: 1.6, aFront: false }

const NODE = 'M9.25 17 A2.75 2.75 0 1 1 3.75 17 A2.75 2.75 0 1 1 9.25 17 Z'
const CHERRY = 'M20.5 7 A2.75 2.75 0 1 1 15 7 A2.75 2.75 0 1 1 20.5 7 Z'
const G = {
  paths: [
    { d: 'M6.5 2 V22', plate: 'K' }, { d: NODE, plate: 'K' },
    { d: CHERRY, plate: 'S' },
    { d: 'M17.75 4.25 C17.75 2.75 18.75 1.75 20.5 1.5 M17.75 11.25 C17.75 15 15.5 17 11.75 17 M14 14.75 L11.75 17 L14 19.25', plate: 'A' },
  ],
  fills: [NODE, CHERRY],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
