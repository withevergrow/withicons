// forge/hand/luxe/cow.mjs — a front-view sapphire enamel cow head: two leaf ears, two small polished gold horns, two engraved eyes and a broad gold muzzle with two engraved nostrils, spaced clearly (the generated face was crowded and read as a robot).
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

TUNE['cow'] = { wa: 1.6, aFront: false, cut: 1 }
TUNE['cow:muzzle'] = { cut: 1 }

const HEAD = 'M12 4.25 C15.5 4.25 17.25 6 17.25 9 C17.25 11 16.75 12.5 16.5 14 H7.5 C7.25 12.5 6.75 11 6.75 9 C6.75 6 8.5 4.25 12 4.25 Z'
const EARS = 'M7.25 7.75 C5.25 6.75 2.75 7 1.5 8.5 C2.75 10 5 10.5 7 9.75 Z M16.75 7.75 C18.75 6.75 21.25 7 22.5 8.5 C21.25 10 19 10.5 17 9.75 Z'
const MUZ = 'M12 12.25 C15.75 12.25 17.75 14 17.75 16.5 C17.75 19 15.5 20.5 12 20.5 C8.5 20.5 6.25 19 6.25 16.5 C6.25 14 8.25 12.25 12 12.25 Z'
const G = {
  paths: [{ d: HEAD, plate: 'K' }, { d: EARS, plate: 'K' }, { d: 'M8.75 5 C7.75 4.5 7.25 3.5 7.5 2.25 M15.25 5 C16.25 4.5 16.75 3.5 16.5 2.25', plate: 'A' }],
  fills: [HEAD, EARS],
  cutouts: ['M10.35 9.25 A0.85 0.85 0 1 1 8.65 9.25 A0.85 0.85 0 1 1 10.35 9.25 Z', 'M15.35 9.25 A0.85 0.85 0 1 1 13.65 9.25 A0.85 0.85 0 1 1 15.35 9.25 Z'],
}
const M = {
  paths: [{ d: MUZ, plate: 'A' }],
  fills: [MUZ],
  cutouts: ['M10.25 16 A0.75 0.75 0 1 1 8.75 16 A0.75 0.75 0 1 1 10.25 16 Z', 'M15.25 16 A0.75 0.75 0 1 1 13.75 16 A0.75 0.75 0 1 1 15.25 16 Z'],
}

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...build(prep(icon.name + ':muzzle', M))]
}
