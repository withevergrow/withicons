// forge/hand/luxe/volcano.mjs — a sapphire volcano cone with a notched crater, gold lava spilling down its flank and gold sparks erupting above (the generated plain triangle read as a tent).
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

TUNE['volcano'] = { wk: 0.6, wa: 0.6, cut: 0.8, aFront: true }
TUNE['volcano:sparks'] = { wa: 1.5 }

const CONE = 'M2.5 20.5 L8.75 9.5 Q12 11.5 15.25 9.5 L21.5 20.5 Z'
const LAVA = 'M9.3 10.1 Q12 11.75 14.7 10.1 L16.2 12.75 C15.5 12.75 15.25 13.25 15.25 14 V15 A1 1 0 0 1 13.25 15 V14.25 C13.25 13.5 12.5 13.25 11.75 13.5 C11 13.75 10.75 14.25 10.75 15 V16.5 A1 1 0 0 1 8.75 16.5 V13.75 C8.75 13.1 8.4 12.75 7.8 12.75 Z'
const G = { paths: [{ d: CONE, plate: 'K' }, { d: LAVA, plate: 'A' }], fills: [CONE, LAVA], cutouts: [] }
const S = { paths: [{ d: 'M12 7.75 V4.75 M8.75 8 L6.75 5.75 M15.25 8 L17.25 5.75', plate: 'A' }], fills: [], cutouts: [] }

export default function render(icon) {
  return [...retag(build(prep(icon.name, G)), 'wm-k'), ...build(prep(icon.name + ':sparks', S))]
}
