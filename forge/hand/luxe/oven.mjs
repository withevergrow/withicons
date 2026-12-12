// forge/hand/luxe/oven.mjs — a sapphire kitchen oven: a control strip with three gold knobs, a long gold door handle, a big engraved window with a gold baking tray inside, (the generated one read as a vending machine).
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

TUNE['oven'] = { wk: 0.6, wa: 1.2, cut: 0.8, aFront: true }

const BODY = 'M5 2.5 H19 A2 2 0 0 1 21 4.5 V19 A2 2 0 0 1 19 21 H5 A2 2 0 0 1 3 19 V4.5 A2 2 0 0 1 5 2.5 Z'
const knob = x => `M${x + 0.65} 5.5 A0.65 0.65 0 1 0 ${x - 0.65} 5.5 A0.65 0.65 0 1 0 ${x + 0.65} 5.5 Z`
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: knob(6.5), plate: 'A' }, { d: knob(10), plate: 'A' }, { d: knob(13.5), plate: 'A' },
    { d: 'M7 9.25 H17', plate: 'A' },
    { d: 'M7.75 15.25 V16.5 H16.25 V15.25', plate: 'A' },
  ],
  fills: [BODY, knob(6.5), knob(10), knob(13.5)],
  cutouts: [
    'M7 11.25 H17 A1 1 0 0 1 18 12.25 V17.75 A1 1 0 0 1 17 18.75 H7 A1 1 0 0 1 6 17.75 V12.25 A1 1 0 0 1 7 11.25 Z',
    'M15.75 4.75 H18.25 V6.25 H15.75 Z',
  ],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
