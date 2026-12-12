// forge/hand/luxe/citrus.mjs — an orange enamel citrus slice seen face-on: a full round rind with six polished gold wedges around a pith centre and a green enamel leaf (the generated half-slice read as a bowl or a wheel).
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

TUNE['citrus:leaf'] = { tone: { c1: '#2E9A5E', c3: '#0F4A2A', shadow: '#04170F', edge: '#B6F2D2' }, wk: 0.6, cut: 0.7 }
TUNE['citrus'] = { tone: { c1: '#F08A1C', c3: '#9A4A0C', shadow: '#3A1A04', edge: '#FFE0B0' }, wk: 0.6, wa: 0.4, aFront: true }

const SLICE = 'M18.25 13.25 A7.25 7.25 0 1 1 3.75 13.25 A7.25 7.25 0 1 1 18.25 13.25 Z'
const LEAF = 'M13.75 5.75 C14.25 3.25 17 1.75 20.5 2.25 C20.25 5.25 17.5 7.25 14.5 6.75 Z'
const W = ['M11.5 12.15 L11.5 7.65 A5.6 5.6 0 0 1 15.6 10.02 L11.7 12.27 Z', 'M12.2 13.13 L16.1 10.88 A5.6 5.6 0 0 1 16.1 15.62 L12.2 13.37 Z', 'M11.7 14.23 L15.6 16.48 A5.6 5.6 0 0 1 11.5 18.85 L11.5 14.35 Z', 'M10.5 14.35 L10.5 18.85 A5.6 5.6 0 0 1 6.4 16.48 L10.3 14.23 Z', 'M9.8 13.37 L5.9 15.62 A5.6 5.6 0 0 1 5.9 10.88 L9.8 13.13 Z', 'M10.3 12.27 L6.4 10.02 A5.6 5.6 0 0 1 10.5 7.65 L10.5 12.15 Z']
const G = {
  paths: [{ d: SLICE, plate: 'K' }, ...W.map(d => ({ d, plate: 'A' }))],
  fills: [SLICE, ...W],
  cutouts: [],
}
const L = { paths: [{ d: LEAF, plate: 'K' }], fills: [LEAF], cutouts: ['M14.75 6.25 C16.25 5 17.75 4 19.5 3'] }

export default function render(icon) {
  return [...build(prep(icon.name + ':leaf', L)), ...build(prep(icon.name, G))]
}
