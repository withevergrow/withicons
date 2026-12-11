// forge/hand/luxe/nutcracker.mjs — a standing nutcracker soldier: tall sapphire shako with a gold band and plume, a cream face with a gold hinged jaw, a ruby coat with gold belt and buttons, sapphire boots and a gold lever at his back (the generated stack of blocks read as a robot or a lock).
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

TUNE['nutcracker'] = { tone: { c1: '#C42433', c3: '#650B16', shadow: '#1E0306', edge: '#FFB4B4' }, wk: 0.6, wa: 0.95, cut: 0.7, aFront: true }
TUNE['nutcracker:face'] = { tone: { c1: '#F1E4C6', c3: '#A08A5E', shadow: '#3A3324', edge: '#FFFFFF' }, wk: 0.5, wa: 1.1, cut: 0.75, noShadow: true }

const HAT = 'M8.25 7.5 V3.25 A1.75 1.75 0 0 1 10 1.5 H14 A1.75 1.75 0 0 1 15.75 3.25 V7.5 Z'
const BOOTS = 'M8.5 17.5 H11.25 V21.75 H8 A0.75 0.75 0 0 1 8 20.25 H8.5 Z M12.75 17.5 H15.5 V20.25 H16 A0.75 0.75 0 0 1 16 21.75 H12.75 Z'
const COAT = 'M8.75 12.5 H15.25 A1.75 1.75 0 0 1 17 14.25 V18.25 H7 V14.25 A1.75 1.75 0 0 1 8.75 12.5 Z'
// the ruby soldier: tall shako with a gold band, coat with a gold belt and buttons, boots, and the lever at his back
const C = {
  paths: [
    { d: HAT, plate: 'K' }, { d: COAT, plate: 'K' }, { d: BOOTS, plate: 'K' },
    { d: 'M8.5 6 H15.5', plate: 'A' },
    { d: 'M7.25 16.25 H16.75', plate: 'A' },
    { d: 'M12 14 V14', plate: 'A' },
    { d: 'M17 13.5 L19.5 11.75 V17', plate: 'A' },
  ],
  fills: [HAT, COAT, BOOTS],
  cutouts: ['M12 18.25 V21.5'],
}
const FACE = 'M8.75 7.5 H15.25 V10.5 A2.25 2.25 0 0 1 13 12.75 H11 A2.25 2.25 0 0 1 8.75 10.5 Z'
const JAW = 'M9.75 10.75 H14.25 V11.5 A1.25 1.25 0 0 1 13 12.75 H11 A1.25 1.25 0 0 1 9.75 11.5 Z'
const F = {
  paths: [{ d: FACE, plate: 'K' }, { d: JAW, plate: 'A' }],
  fills: [FACE, JAW],
  cutouts: ['M10.75 9 A0.6 0.6 0 1 0 10.75 9.01 Z', 'M13.25 9 A0.6 0.6 0 1 0 13.25 9.01 Z'],
}

export default function render(icon) {
  return [...build(prep(icon.name, C)), ...build(prep(icon.name + ':face', F))]
}
