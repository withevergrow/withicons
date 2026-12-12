// forge/hand/luxe/tractor.mjs — a side-view sapphire enamel tractor: a tall cab with an engraved window, a long hood with a gold
// exhaust stack, a big graphite rear wheel and a small front wheel, each with a polished gold hub and clear gaps between parts
// (the generated cab, hood and wheels merged into one lumpy blob).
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

TUNE['tractor'] = { wk: 0.8, wa: 1.5, cut: 0.9, aFront: false }
// graphite rubber tyres (still the c1 / c3 / shadow / edge role variables) with gold hubs set in front
TUNE['tractor:wheels'] = { tone: { c1: '#3B4058', c3: '#141726', shadow: '#05060C', edge: '#B9C4EA' }, wk: 0.6, wa: 0.6, aFront: true }

const BODY = 'M6.25 3.5 H11.25 A1 1 0 0 1 12.25 4.5 V8.5 H19 A1.25 1.25 0 0 1 20.25 9.75 V12.75 A1 1 0 0 1 19.25 13.75 H12.5 V11.75 H6.25 A1 1 0 0 1 5.25 10.75 V4.5 A1 1 0 0 1 6.25 3.5 Z'
const G = {
  paths: [{ d: BODY, plate: 'K' }, { d: 'M16.5 8.5 V4.25', plate: 'A' }],
  fills: [BODY],
  cutouts: ['M7.25 5.25 H10.25 V9.25 H7.25 Z', 'M14.75 10.5 H18.5'],
}
const REAR = 'M13 16.75 A5 5 0 1 1 3 16.75 A5 5 0 1 1 13 16.75 Z'
const FRONT = 'M21 18.75 A3 3 0 1 1 15 18.75 A3 3 0 1 1 21 18.75 Z'
const HUB1 = 'M10 16.75 A2 2 0 1 1 6 16.75 A2 2 0 1 1 10 16.75 Z'
const HUB2 = 'M19.25 18.75 A1.25 1.25 0 1 1 16.75 18.75 A1.25 1.25 0 1 1 19.25 18.75 Z'
const W = {
  paths: [{ d: REAR, plate: 'K' }, { d: FRONT, plate: 'K' }, { d: HUB1, plate: 'A' }, { d: HUB2, plate: 'A' }],
  fills: [REAR, FRONT, HUB1, HUB2],
  cutouts: [],
}

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...build(prep(icon.name + ':wheels', W))]
}
