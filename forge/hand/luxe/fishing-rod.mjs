// forge/hand/luxe/fishing-rod.mjs — a full-weight sapphire enamel rod with a round reel and gold hub at the grip, a fine gold line
// falling from the tip to a ruby bobber and a gold hook (the generated rod was a hairline beside a blobby reel).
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

TUNE['fishing-rod'] = { wa: 0.9, ws: 1.6, aFront: true }

const REEL = 'M11 17 A2.25 2.25 0 1 1 6.5 17 A2.25 2.25 0 1 1 11 17 Z'
const HUB = 'M9.5 17 A0.75 0.75 0 1 1 8 17 A0.75 0.75 0 1 1 9.5 17 Z'
const BOB = 'M20.5 12.5 A1.5 1.75 0 1 1 17.5 12.5 A1.5 1.75 0 1 1 20.5 12.5 Z'
const G = {
  paths: [
    { d: 'M3 21 L18 3', plate: 'K' },
    { d: REEL, plate: 'K' },
    { d: HUB, plate: 'A' },
    { d: 'M18 3 C19 5 19 8 19 10.75', plate: 'A' },
    { d: 'M19 14.25 V18.25 A1.5 1.5 0 0 1 16 18.25 V17.5', plate: 'A' },
    { d: BOB, plate: 'S' },
  ],
  fills: [REEL, HUB, BOB],
  cutouts: [],
}

export default function render(icon) {
  // the line, bobber and hook drop together as the motion part A
  return build(prep(icon.name, G)).map(([t, a, c]) => [t, a.class === 'wm-s' ? { ...a, class: 'wm-a' } : a, ...(c ? [c] : [])])
}
