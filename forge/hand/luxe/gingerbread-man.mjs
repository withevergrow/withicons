// forge/hand/luxe/gingerbread-man.mjs — a baked-brown enamel gingerbread man: round head with engraved eyes and smile, open arms
// and striding legs, gold icing bands at wrists and ankles and two gold buttons (the generated one blobbed the limbs).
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

TUNE['gingerbread-man'] = { tone: { c1: '#B0662C', c3: '#5C2C0C', shadow: '#1C0B02', edge: '#FFD6A6' }, wa: 1.3 }

const HEAD = 'M15.5 5.75 A3.5 3.5 0 1 1 8.5 5.75 A3.5 3.5 0 1 1 15.5 5.75 Z'
const BODY = 'M9.25 9.5 H14.75 L15.25 16.5 H8.75 Z'
const ARMS = 'M4.5 9.25 H19.5 A1.9 1.9 0 0 1 19.5 13.05 H4.5 A1.9 1.9 0 0 1 4.5 9.25 Z'
const LEG_L = 'M9 14.75 L12 15.75 L8.85 20.9 A1.85 1.85 0 0 1 5.6 19.1 Z'
const LEG_R = 'M15 14.75 L12 15.75 L15.15 20.9 A1.85 1.85 0 0 0 18.4 19.1 Z'
const B1 = 'M12.5 11.1 A0.5 0.5 0 1 1 11.5 11.1 A0.5 0.5 0 1 1 12.5 11.1 Z'
const B2 = 'M12.5 14.1 A0.5 0.5 0 1 1 11.5 14.1 A0.5 0.5 0 1 1 12.5 14.1 Z'
const G = {
  paths: [
    { d: HEAD, plate: 'K' }, { d: BODY, plate: 'K' }, { d: ARMS, plate: 'K' }, { d: LEG_L, plate: 'K' }, { d: LEG_R, plate: 'K' },
    { d: 'M5.4 9.6 Q6.1 11.15 5.4 12.7', plate: 'A' },
    { d: 'M18.6 9.6 Q17.9 11.15 18.6 12.7', plate: 'A' },
    { d: 'M6.3 18.2 Q7.4 19.3 8.6 18.9', plate: 'A' },
    { d: 'M17.7 18.2 Q16.6 19.3 15.4 18.9', plate: 'A' },
    { d: B1, plate: 'A' }, { d: B2, plate: 'A' },
  ],
  fills: [HEAD, BODY, ARMS, LEG_L, LEG_R, B1, B2],
  cutouts: [
    'M11.3 5 A0.65 0.65 0 1 1 10 5 A0.65 0.65 0 1 1 11.3 5 Z',
    'M14 5 A0.65 0.65 0 1 1 12.7 5 A0.65 0.65 0 1 1 14 5 Z',
    'M10.4 6.8 Q12 8.1 13.6 6.8',
  ],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
