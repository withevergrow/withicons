// forge/hand/luxe/chinese-knot.mjs — a bold ruby enamel diamond knot with an engraved woven lattice, three large looped ears and a polished gold bead and tassel swinging below (the generated lattice collapsed at 24px).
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

TUNE['chinese-knot'] = { tone: { c1: '#C8203A', c3: '#6E0F1E', shadow: '#2A0610', edge: '#FFC4CC' }, wk: 1.9, wa: 1.2, cut: 0.95 }

const KNOT = 'M12 4.25 L17.25 9.5 L12 14.75 L6.75 9.5 Z'
const G = {
  paths: [
    { d: KNOT, plate: 'K' },
    // three ears: left, right and the hanging loop on top
    { d: 'M7 9.5 A2.25 2.25 0 1 0 2.5 9.5 A2.25 2.25 0 1 0 7 9.5 Z M21.5 9.5 A2.25 2.25 0 1 0 17 9.5 A2.25 2.25 0 1 0 21.5 9.5 Z M12 4.5 V2', plate: 'K' },
    // gold bead and tassel
    { d: 'M13.1 16.25 A1.1 1.1 0 1 0 10.9 16.25 A1.1 1.1 0 1 0 13.1 16.25 Z', plate: 'A' },
    { d: 'M10.75 17.75 H13.25 L14.25 21.75 H9.75 Z', plate: 'A' },
  ],
  fills: [KNOT, 'M13.1 16.25 A1.1 1.1 0 1 0 10.9 16.25 A1.1 1.1 0 1 0 13.1 16.25 Z', 'M10.75 17.75 H13.25 L14.25 21.75 H9.75 Z'],
  cutouts: ['M10.75 6.25 L15.5 11', 'M8.5 8.5 L13.25 13.25', 'M13.25 6.25 L8.5 11', 'M15.5 8.5 L10.75 13.25', 'M11.25 19.25 L11 21.75', 'M12.75 19.25 L13 21.75'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
