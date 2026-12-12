// forge/hand/luxe/hockey.mjs — a sapphire ice-hockey stick with its angled blade and a gold tape band, and a separate gold puck on the ice beside it (the generated thin stick and block read as a golf club).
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

TUNE['hockey'] = { wk: 2.6, wa: 1.2, cut: 0.8, aFront: true }
TUNE['hockey:puck'] = { tone: { c1: '#D9962A', c3: '#7A4A0E', shadow: '#2E1A04', edge: '#FFE6A8' }, wk: 0.6, cut: 0.75 }

const PUCK = 'M14.5 17.25 A3.25 1.5 0 0 1 21 17.25 V19 A3.25 1.5 0 0 1 14.5 19 Z'
const G = {
  paths: [
    { d: 'M15.75 2.75 L10.25 17 Q9.5 19.25 7.25 19.25 H3.5', plate: 'K' },
    { d: 'M6.5 19.25 H8.5', plate: 'A' },
  ],
  fills: [],
  cutouts: [],
}
const P = { paths: [{ d: PUCK, plate: 'K' }], fills: [PUCK], cutouts: ['M15.25 17.25 A2.5 1 0 0 0 20.25 17.25'] }

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...retag(build(prep(icon.name + ':puck', P)), 'wm-a')]
}
