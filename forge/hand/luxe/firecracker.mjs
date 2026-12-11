// forge/hand/luxe/firecracker.mjs — an upright ruby-red enamel cracker tube with two polished gold bands, its gold fuse curling up
// from the top into a gold spark star (the generated one was a navy can with loose specks and a broken fuse).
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

TUNE['firecracker'] = { tone: { c1: '#C42433', c3: '#650B16', shadow: '#1E0306', edge: '#FFB4B4' }, wa: 1.5 }

const TUBE = 'M6.5 10.5 A1.5 1.5 0 0 1 8 9 H13 A1.5 1.5 0 0 1 14.5 10.5 V20 A1.5 1.5 0 0 1 13 21.5 H8 A1.5 1.5 0 0 1 6.5 20 Z'
const STAR = 'M18 1 L19 3.5 L21.5 4.5 L19 5.5 L18 8 L17 5.5 L14.5 4.5 L17 3.5 Z'
const G = {
  paths: [
    { d: TUBE, plate: 'K' },
    { d: 'M7 12.5 H14', plate: 'A' },
    { d: 'M7 18 H14', plate: 'A' },
    { d: 'M10.5 9 C10.5 7 12 5.75 14.75 5.75', plate: 'A' },
  ],
  fills: [TUBE, STAR],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
