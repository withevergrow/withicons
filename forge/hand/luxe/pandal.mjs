// forge/hand/luxe/pandal.mjs — a festival pandal: a sapphire peaked tent canopy with a gold scalloped valance, two sapphire pillars on gold bases, a gold kalash finial on the peak and a gold lamp hanging in the arch (the generated roof and drapes read as a house).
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

TUNE['pandal'] = { wk: 0.6, wa: 1.0, cut: 0.75, aFront: true }

const ROOF = 'M2 10 C6 9 9.5 6.5 12 3.5 C14.5 6.5 18 9 22 10 V11 H2 Z'
let s = 'M2.25 10.75 H21.75 V11.5'
for (let x = 21.75; x > 2.3; x -= 3.25) s += ` A1.625 1.625 0 0 1 ${+(x - 3.25).toFixed(2)} 11.5`
const VAL = s + ' Z'
const POSTS = 'M3.75 12.5 H6 V20.5 H3.75 Z M18 12.5 H20.25 V20.5 H18 Z'
const FIN = 'M13 2.5 A1 1 0 1 0 11 2.5 A1 1 0 1 0 13 2.5 Z'
const LAMP = 'M10.75 14.5 H13.25 L12.75 16.5 H11.25 Z'
const G = {
  paths: [
    { d: ROOF, plate: 'K' }, { d: POSTS, plate: 'K' },
    { d: VAL, plate: 'A' }, { d: FIN, plate: 'A' },
    { d: 'M3 21.25 H6.75 M17.25 21.25 H21', plate: 'A' },
    { d: 'M12 13 V14.5', plate: 'A' }, { d: LAMP, plate: 'A' },
  ],
  fills: [ROOF, POSTS, VAL, FIN, LAMP],
  cutouts: ['M6.5 9 C9 7.75 10.75 6.25 12 5 C13.25 6.25 15 7.75 17.5 9'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
