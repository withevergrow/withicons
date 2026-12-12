// forge/hand/luxe/vacuum.mjs — a canister vacuum cleaner: a sapphire body on a gold wheel, a gold hose looping up into the sapphire wand and a wide gold floor head (the generated blob and stick read as a lamp).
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

TUNE['vacuum'] = { wk: 2, wa: 1.6, cut: 0.8, aFront: true }

// a canister cleaner: the body on its wheel at right, the hose looping up into the wand, the floor head at bottom left
const BODY = 'M13 19.5 V16.25 C13 13.75 15 12 17.25 12 C19.5 12 21.5 13.75 21.5 16.25 V19.5 Z'
const WHEEL = 'M18.75 19.5 A1.75 1.75 0 1 1 15.25 19.5 A1.75 1.75 0 1 1 18.75 19.5 Z'
const FOOT = 'M3.5 18.25 H9 A1.25 1.25 0 0 1 10.25 19.5 V20.75 H2.25 V19.5 A1.25 1.25 0 0 1 3.5 18.25 Z'
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: 'M8.75 4.5 L6.75 18.25', plate: 'K' },
    { d: 'M14.5 13 C14.5 7.25 12.5 4 9.75 4 C9.25 4 8.75 4.25 8.75 4.75', plate: 'A' },
    { d: WHEEL, plate: 'A' },
    { d: FOOT, plate: 'A' },
  ],
  fills: [BODY, WHEEL, FOOT],
  cutouts: ['M17.75 19.5 A0.75 0.75 0 1 1 16.25 19.5 A0.75 0.75 0 1 1 17.75 19.5 Z', 'M3.5 19.75 H8.75'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
