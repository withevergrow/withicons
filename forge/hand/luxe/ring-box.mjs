// forge/hand/luxe/ring-box.mjs — an open sapphire ring box: the lid tipped up behind, a cream velvet cushion in the base and a gold ring standing in its slit, crowned with a ruby gem (the generated gem on a plain box was a blob).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// a fill is a path string or a ready region set (rings of points)
function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.map(r => ({ pts: r, closed: true })), set: f }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(x => x.pts)) }
  })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

TUNE['ring-box'] = { wk: 0.6, wa: 1.25, ws: 1.4, cut: 0.7, aFront: true }
TUNE['ring-box:cushion'] = { tone: { c1: '#F1E4C6', c3: '#A08A5E', shadow: '#3A3324', edge: '#FFFFFF' }, wk: 0.5, cut: 0.7, noShadow: true }

const LID = 'M4.5 10.5 L5.5 3.5 A1 1 0 0 1 6.5 2.5 H17.5 A1 1 0 0 1 18.5 3.5 L19.5 10.5 Z'
const BASE = 'M3.5 13.25 H20.5 V19 A2 2 0 0 1 18.5 21 H5.5 A2 2 0 0 1 3.5 19 Z'
const B = { paths: [{ d: LID, plate: 'K' }, { d: BASE, plate: 'K' }, { d: 'M4.25 17.25 H19.75', plate: 'A' }], fills: [LID, BASE], cutouts: [] }
const CUSH = 'M6.5 6 H17.5 A1 1 0 0 1 18.5 7 V11.75 H5.5 V7 A1 1 0 0 1 6.5 6 Z'
const C = { paths: [{ d: CUSH, plate: 'K' }], fills: [CUSH], cutouts: ['M9.5 11.25 C10.75 10.5 13.25 10.5 14.5 11.25'] }
const RING = 'M14.75 11.5 A2.75 2.75 0 1 0 9.25 11.5 A2.75 2.75 0 1 0 14.75 11.5 Z'
const GEM = 'M10.75 6 L11.5 5.25 H12.5 L13.25 6 L12 7.5 Z'
const R = { paths: [{ d: RING, plate: 'A' }, { d: GEM, plate: 'S' }], fills: [GEM], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name, B)), ...build(prep(icon.name + ':cushion', C)), ...build(prep(icon.name + ':ring', R))]
}
