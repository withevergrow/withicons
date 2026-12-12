// forge/hand/luxe/toaster.mjs — a sapphire toaster with two dark slots on top, two gold slices of bread peeking out, a side lever, a front dial and little feet (the generated gold ears read as a cat or a lunchbox).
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

TUNE['toaster'] = { wk: 1.5, wa: 0.6, cut: 0.8, aFront: false }

const BODY = 'M6 10 H18 A3.5 3.5 0 0 1 21.5 13.5 V18 A1.5 1.5 0 0 1 20 19.5 H4 A1.5 1.5 0 0 1 2.5 18 V13.5 A3.5 3.5 0 0 1 6 10 Z'
const bread = x => `M${x} 11 V6.5 C${x - 1.25} 6.25 ${x - 1.25} 3.5 ${x + 0.75} 3.5 H${x + 3.75} C${x + 5.75} 3.5 ${x + 5.75} 6.25 ${x + 4.5} 6.5 V11 Z`
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: 'M5 19.5 V21 M19 19.5 V21', plate: 'K' },
    { d: bread(6), plate: 'A' }, { d: bread(13.5), plate: 'A' },
  ],
  fills: [BODY, bread(6), bread(13.5)],
  cutouts: ['M5.5 12.25 H11 M13 12.25 H18.5', 'M17.75 15.75 H19.5', 'M6.5 16 A1.25 1.25 0 1 1 9 16 A1.25 1.25 0 1 1 6.5 16 Z'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
