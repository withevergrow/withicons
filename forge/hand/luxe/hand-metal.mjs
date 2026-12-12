// forge/hand/luxe/hand-metal.mjs — a sapphire rock-on hand: index and pinky raised as horns, the middle fingers folded with the thumb crossing over them engraved, and a gold cuff at the wrist (the generated V blob read as a peace sign).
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
// every node of one build moves as one motion part (its cast shadow stays a shadow)
const retag = (nodes, c) => nodes.map(([t, a, k]) => [t, { ...a, class: a.class === 'wm-shadow' ? 'wm-shadow' : c }, ...(k ? [k] : [])])

TUNE['hand-metal'] = { wk: 2.5, wa: 0.6, cut: 0.8, aFront: true }

// the palm with the two folded middle fingers as knuckle bumps between the raised index and pinky
const PALM = 'M6 10.75 H8.5 V10.75 A1.5 1.5 0 0 1 11.5 10.25 A1.5 1.5 0 0 1 14.5 10.25 A1.5 1.5 0 0 1 16 11.25 H18.5 V15.5 C18.5 17.75 16.75 19.25 14.5 19.25 H10 C7.75 19.25 6 17.5 6 15 Z'
const CUFF = 'M9 19 H15.5 A0.75 0.75 0 0 1 16.25 19.75 V21.25 A0.75 0.75 0 0 1 15.5 22 H9 A0.75 0.75 0 0 1 8.25 21.25 V19.75 A0.75 0.75 0 0 1 9 19 Z'
const G = {
  paths: [
    { d: 'M7.25 11.5 V3.75', plate: 'K' },
    { d: 'M17.25 11.5 V5.75', plate: 'K' },
    { d: PALM, plate: 'K' },
    { d: CUFF, plate: 'A' },
  ],
  fills: [PALM, CUFF],
  // the folded finger split, and the thumb lying across them, its tip rounded at the right
  cutouts: ['M6.25 13.25 H14.25 A1.5 1.5 0 0 1 14.25 16.25 H7.75'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
