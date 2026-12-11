// forge/hand/luxe/monitor-speaker.mjs — a broad sapphire enamel monitor on a gold stand with its screen engraved, and a polished gold
// speaker with engraved woofer and tweeter standing in front of its corner behind a clear gap (the generated pink box clashed and merged).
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

TUNE['monitor-speaker'] = { wk: 1.8, wa: 1.5, cut: 0.85 }
TUNE['monitor-speaker:spk'] = { wa: 1.4, cut: 0.85, aFront: true }

// the monitor stops 1.5u short of the speaker
const MON = 'M3.5 2.5 H16.5 A2 2 0 0 1 18.5 4.5 V8.25 H15.5 A2.5 2.5 0 0 0 13 10.75 V14.5 H3.5 A2 2 0 0 1 1.5 12.5 V4.5 A2 2 0 0 1 3.5 2.5 Z'
const M = {
  paths: [{ d: MON, plate: 'K' }, { d: 'M7.25 14.5 V19.75 M4 19.75 H10.5', plate: 'A' }],
  fills: [MON],
  cutouts: ['M3.75 4.75 H16.25 V6.25 H14.75 A3.5 3.5 0 0 0 11.25 9.75 V12.25 H3.75 Z'],
}
const SPK = 'M16.25 9.75 H20.25 A1.75 1.75 0 0 1 22 11.5 V19.75 A1.75 1.75 0 0 1 20.25 21.5 H16.25 A1.75 1.75 0 0 1 14.5 19.75 V11.5 A1.75 1.75 0 0 1 16.25 9.75 Z'
const S = {
  paths: [{ d: SPK, plate: 'A' }],
  fills: [SPK],
  cutouts: [
    'M20.25 17.5 A2 2 0 1 1 16.25 17.5 A2 2 0 1 1 20.25 17.5 Z',
    'M19.1 12.75 A0.85 0.85 0 1 1 17.4 12.75 A0.85 0.85 0 1 1 19.1 12.75 Z',
  ],
}

export default function render(icon) {
  return [...retag(build(prep(icon.name, M)), 'wm-k'), ...retag(build(prep(icon.name + ':spk', S)), 'wm-s')]
}
