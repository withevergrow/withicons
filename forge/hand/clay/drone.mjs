// forge/hand/clay/drone.mjs — a violet clay quadcopter seen from the front: a rounded body with a camera pod hanging
// under it (a dark glossy lens), two arms reaching out to masts at either side, and a flat orange rotor disc spinning on
// top of each mast. The generated drone was four round rotor blobs round a purple X and read as a flower or a clover;
// the side-on rotor discs and the camera are what say drone. Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const ring = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

const BODY = 'M9 9.75H15A2.75 2.75 0 0 1 17.75 12.5V13A2.5 2.5 0 0 1 15.25 15.5H8.75A2.5 2.5 0 0 1 6.25 13V12.5A2.75 2.75 0 0 1 9 9.75Z'
const CAM = ring(12, 17.25, 2.1)
const LENS = ring(12, 17.4, 0.95)
const ARMS = 'M3.75 12H20.25'
const MASTS = ['M3.75 12V9', 'M20.25 12V9']
const ROTORS = ['M1 7.6H6.5', 'M17.5 7.6H23']

export default function render(icon) {
  const name = (icon && icon.name) || 'drone'
  return build(skeleton(name, [
    { d: ring(12, 12.6, 0.4), f: BODY, plate: 'K' },
    { d: ring(12, 17.25, 0.3), f: CAM, plate: 'K' },
    { d: ARMS, plate: 'K' },
    ...MASTS.map(d => ({ d, plate: 'K' })),
    ...ROTORS.map(d => ({ d, plate: 'A' })),
  ], [LENS]))
}
