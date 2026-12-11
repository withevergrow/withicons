// forge/hand/luxe/squirrel.mjs — a sapphire enamel squirrel sitting upright: a big bushy tail curling up behind it as its own piece with a clear gap, a body with a snout, pointed ear and engraved eye, holding a small polished gold acorn out in its paws (the generated tail and body fused into one blob).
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

TUNE['squirrel'] = { aFront: true, cut: 0.9, wa: 1.2 }

const TAIL = 'M9.75 20.25 C5 20.25 1.75 17.25 1.75 12.75 C1.75 7.25 4.25 2.5 8.25 2.5 C10.75 2.5 12 4.25 11.5 6.25 C11.15 7.6 9.75 8.1 8.9 7.25 C8.4 6.75 7.6 6.75 7.15 7.4 C6.1 8.9 5.5 10.75 5.5 12.75 C5.5 15.5 6.75 17.25 9.75 17.75 Z'
const BODY = 'M10.75 20.25 C9.75 20.25 9.5 19.25 10 18.25 C11 16.25 11.5 14.25 12.75 12.75 C12.25 12 12.25 10.75 12.5 9.75 C13 7.75 14.75 6.5 16.75 6.5 C18.5 6.5 20.25 7.75 21 9.5 C21.5 10.75 21 11.75 20 12 L19 12.25 C19.75 14.25 20 17 19.5 18.75 C19.75 19.5 19.35 20.25 18.5 20.25 Z'
const EAR = 'M15.25 7.25 L15.5 3.75 L17.75 6.75'
const ACORN = 'M20 13.5 H23.5 C23.5 12.5 22.85 12 21.75 12 C20.65 12 20 12.5 20 13.5 Z M20.4 13.75 H23.1 C23.1 15.4 22.6 16.25 21.75 16.25 C20.9 16.25 20.4 15.4 20.4 13.75 Z'
const T = { paths: [{ d: TAIL, plate: 'K' }], fills: [TAIL], cutouts: [] }
const G = {
  paths: [{ d: BODY, plate: 'K' }, { d: EAR, plate: 'K' }, { d: 'M17.5 14.5 L19.75 14.5', plate: 'K' }, { d: ACORN, plate: 'A' }, { d: 'M21.75 12 V11', plate: 'A' }],
  fills: [BODY, ACORN],
  cutouts: ['M19.1 9.5 A0.6 0.6 0 1 1 17.9 9.5 A0.6 0.6 0 1 1 19.1 9.5 Z', 'M13 20.25 C13 18.5 14 17.25 15.5 17'],
}

export default function render(icon) {
  return [...build(prep(icon.name + ':tail', T)), ...build(prep(icon.name, G))]
}
