// forge/hand/luxe/coins.mjs — a stack of three amber-gold enamel coins with engraved rims, and one polished gold coin hopping on top-left (the generated coins merged into a flat gold blob and a navy disc).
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

TUNE['coins'] = { tone: { c1: '#D9962A', c3: '#7A4A0E', shadow: '#2E1A04', edge: '#FFE6A8' }, wk: 0.6, cut: 0.75, aFront: true }
TUNE['coins:top'] = { wk: 0.6, wa: 0.6, cut: 0.75 }

// three coins stacked: one cylinder with the top face rim and the two coin seams engraved
const STACK = 'M9 12.25 A6 2.25 0 0 1 21 12.25 V18.75 A6 2.25 0 0 1 9 18.75 Z'
const TOP = 'M2.5 6.75 A5 2 0 0 1 12.5 6.75 V8.75 A5 2 0 0 1 2.5 8.75 Z'
const G = {
  paths: [{ d: STACK, plate: 'K' }],
  fills: [STACK],
  cutouts: ['M9.75 12.25 A5.25 1.75 0 0 0 20.25 12.25', 'M9 14.5 A6 2.25 0 0 0 21 14.5', 'M9 16.75 A6 2.25 0 0 0 21 16.75'],
}
const T = {
  paths: [{ d: TOP, plate: 'A' }],
  fills: [TOP],
  cutouts: ['M3.25 6.75 A4.25 1.5 0 0 0 11.75 6.75'],
}

// the hopping coin's highlight moves with it
const retag = nodes => nodes.map(([t, a, c]) => [t, { ...a, class: a.class === 'wm-shine' ? 'wm-a' : a.class || 'wm-a' }, ...(c ? [c] : [])])

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...retag(build(prep(icon.name + ':top', T)))]
}
