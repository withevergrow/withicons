// forge/hand/luxe/cable.mjs — a sapphire plug with gold prongs at the top-left, a smooth S-curved cord and a connector with a polished gold tip at the bottom-right (the generated cable tangled into a hose).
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

TUNE['cable'] = { wk: 1.7, wa: 1.2, aFront: false, cut: 0.8 }

const PLUG = 'M3 5.5 H8.5 V8.75 A2 2 0 0 1 6.5 10.75 H5 A2 2 0 0 1 3 8.75 Z'
const JACK = 'M15.5 13.25 H21 V16.5 A1 1 0 0 1 20 17.5 H16.5 A1 1 0 0 1 15.5 16.5 Z'
const TIP = 'M16.5 17.5 H20 V21 A0.5 0.5 0 0 1 19.5 21.5 H17 A0.5 0.5 0 0 1 16.5 21 Z'
const G = {
  paths: [
    { d: PLUG, plate: 'K' },
    { d: 'M5.75 10.75 V12 C5.75 18 18.25 7 18.25 13.25', plate: 'K' },
    { d: JACK, plate: 'K' },
    { d: 'M4.75 5.5 V2.5 M6.75 5.5 V2.5', plate: 'A' },
    { d: TIP, plate: 'A' },
  ],
  fills: [PLUG, JACK, TIP],
  cutouts: ['M17.5 19.5 H19'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
