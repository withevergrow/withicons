// forge/hand/luxe/dumpling.mjs — a plump porcelain-white half-moon dumpling with five crimped pleats scalloped along its top edge and engraved folds (the generated one was a flat blob with gold marks).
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

TUNE['dumpling'] = { tone: { c1: '#F0E0BC', c3: '#9A8152', shadow: '#3A3324', edge: '#FFFFFF' }, wk: 0.8, cut: 0.85, recFloor: 'c3' }

// a half moon; its top edge crimped into five round pleats
const BODY = 'M2 14.5 L2.5 13.0 A1.81 1.81 0 0 1 5.0 10.5 A2.39 2.39 0 0 1 9.5 9.25 A2.56 2.56 0 0 1 14.5 9.25 A2.39 2.39 0 0 1 19.0 10.5 A1.81 1.81 0 0 1 21.5 13.0 L22 14.5 C21.25 18.25 17.25 20 12 20 C6.75 20 2.75 18.25 2 14.5 Z'
const G = {
  paths: [{ d: BODY, plate: 'K' }],
  fills: [BODY],
  cutouts: [
    'M5.0 10.75 Q5.25 12.5 7.0 14.0',
    'M9.5 9.5 Q9.5 11.25 10.25 12.75',
    'M14.5 9.5 Q14.5 11.25 13.75 12.75',
    'M19.0 10.75 Q18.75 12.5 17.0 14.0',
  ],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
