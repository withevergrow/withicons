// forge/hand/luxe/wallet-minimal.mjs — a sapphire enamel wallet with an engraved top flap fold, a gold card edge peeking out
// above it and a polished gold clasp tab with its snap jutting out on the right (the generated square read as an app tile).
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
// every node of one build (its shadow included) moves as one motion part
const retag = (nodes, cls) => nodes.map(([t, a, c]) => [t, { ...a, class: cls }, ...(c ? [c] : [])])

TUNE['wallet-minimal:card'] = { wa: 0.6, aFront: true }
TUNE['wallet-minimal'] = { wk: 0.6, wa: 0.6, cut: 0.8, aFront: true }

const CARD = 'M6.25 4 H15.75 A1 1 0 0 1 16.75 5 V9 H5.25 V5 A1 1 0 0 1 6.25 4 Z'
const BODY = 'M4.5 7.5 H18 A1.75 1.75 0 0 1 19.75 9.25 V18 A1.75 1.75 0 0 1 18 19.75 H4.5 A1.75 1.75 0 0 1 2.75 18 V9.25 A1.75 1.75 0 0 1 4.5 7.5 Z'
const TAB = 'M14.75 11 H20.5 A1.25 1.25 0 0 1 21.75 12.25 V14.75 A1.25 1.25 0 0 1 20.5 16 H14.75 A1.25 1.25 0 0 1 13.5 14.75 V12.25 A1.25 1.25 0 0 1 14.75 11 Z'
const C = { paths: [{ d: CARD, plate: 'A' }], fills: [CARD], cutouts: ['M7.25 6 H11.5'] }
const G = {
  paths: [{ d: BODY, plate: 'K' }, { d: TAB, plate: 'A' }],
  fills: [BODY, TAB],
  cutouts: ['M3.5 11.25 C6.5 12.25 9.5 12.25 13 11.5', 'M18.75 13.5 L18.75 13.5', 'M18.75 13.5 A1 1 0 1 1 18.74 13.5 Z'],
}

export default function render(icon) {
  return [...retag(build(prep(icon.name + ':card', C)), 'wm-k'), ...build(prep(icon.name, G))]
}
