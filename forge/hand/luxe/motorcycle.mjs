// forge/hand/luxe/motorcycle.mjs — a motorcycle in clear profile: two big sapphire tyres with gold hubs, a sapphire tank and engine, a dark seat, a gold fork, handlebar and swingarm (the generated one had small wheels and a gold lump body).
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

TUNE['motorcycle'] = { wk: 0.6, wa: 1.2, cut: 0.8 }

const RW = 'M9.5 17 A3.75 3.75 0 1 0 2 17 A3.75 3.75 0 1 0 9.5 17 Z'
const FW = 'M22 17 A3.75 3.75 0 1 0 14.5 17 A3.75 3.75 0 1 0 22 17 Z'
const BODY = 'M3 9.5 A0.75 0.75 0 0 1 3.75 8.75 H8.75 L10.25 7.25 H14.25 A1.25 1.25 0 0 1 15.4 9 L14.25 11.75 H13.25 V15 H9.75 L8.75 11.25 H3.75 A0.75 0.75 0 0 1 3 10.5 Z'
const HUB1 = 'M6.75 17 A1 1 0 1 0 4.75 17 A1 1 0 1 0 6.75 17 Z'
const HUB2 = 'M19.25 17 A1 1 0 1 0 17.25 17 A1 1 0 1 0 19.25 17 Z'
const G = {
  paths: [
    { d: RW, plate: 'K' }, { d: FW, plate: 'K' }, { d: BODY, plate: 'K' },
    { d: HUB1, plate: 'A' }, { d: HUB2, plate: 'A' },
    // fork, handlebar and swingarm
    { d: 'M18.25 17 L15 8 L14 5 H16.5', plate: 'A' },
    { d: 'M5.75 17 L10 14', plate: 'A' },
  ],
  fills: [RW, FW, BODY, HUB1, HUB2],
  cutouts: [
    'M8.25 17 A2.5 2.5 0 1 0 3.25 17 A2.5 2.5 0 1 0 8.25 17 Z',
    'M20.75 17 A2.5 2.5 0 1 0 15.75 17 A2.5 2.5 0 1 0 20.75 17 Z',
    'M9.25 8.75 V11', 'M10.25 13 H12.75',
  ],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
