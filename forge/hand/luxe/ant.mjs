// forge/hand/luxe/ant.mjs — a top-down sapphire enamel ant: abdomen, thorax and head as three separate beads in a row, six
// short polished gold legs from the thorax and two curved gold antennae that twitch (the generated one read as a horse or a fly).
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

TUNE['ant'] = { wk: 0.5, cut: 0.6 }
TUNE['ant:legs'] = { wa: 1.05, aFront: false }
TUNE['ant:feelers'] = { wa: 0.95, aFront: false }

const ABD = 'M9.5 12 C9.5 14.25 7.75 15.5 5.75 15.5 C3.5 15.5 2 14.25 2 12 C2 9.75 3.5 8.5 5.75 8.5 C7.75 8.5 9.5 9.75 9.5 12 Z'
const THX = 'M14.75 12 C14.75 13 13.75 13.5 12.75 13.5 C11.75 13.5 10.75 13 10.75 12 C10.75 11 11.75 10.5 12.75 10.5 C13.75 10.5 14.75 11 14.75 12 Z'
const HEAD = 'M20.5 12 A2.25 2.25 0 1 1 16 12 A2.25 2.25 0 1 1 20.5 12 Z'
const G = {
  paths: [{ d: ABD, plate: 'K' }, { d: THX, plate: 'K' }, { d: HEAD, plate: 'K' }],
  fills: [ABD, THX, HEAD],
  cutouts: ['M6.25 9.5 C7 11 7 13 6.25 14.5'],
}
const L = {
  paths: [
    { d: 'M11.75 10.5 L9.75 7.75 L8 7.25 M12.75 10.25 L12.75 6.75 L11.75 5.5 M13.75 10.5 L15.75 7.75 L16.25 6.25', plate: 'A' },
    { d: 'M11.75 13.5 L9.75 16.25 L8 16.75 M12.75 13.75 L12.75 17.25 L11.75 18.5 M13.75 13.5 L15.75 16.25 L16.25 17.75', plate: 'A' },
  ],
  fills: [], cutouts: [],
}
const A = {
  paths: [{ d: 'M19 10 C19.25 8 20.25 6.75 21.75 6.5 M19 14 C19.25 16 20.25 17.25 21.75 17.5', plate: 'A' }],
  fills: [], cutouts: [],
}

export default function render(icon) {
  return [...retag(build(prep(icon.name + ':legs', L)), 'wm-k'), ...build(prep(icon.name + ':feelers', A)), ...build(prep(icon.name, G))]
}
