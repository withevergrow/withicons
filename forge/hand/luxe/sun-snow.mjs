// forge/hand/luxe/sun-snow.mjs — a sapphire enamel sun with short even rays, half hidden behind a polished gold snowflake that bites into its lower-right edge (the generated sun and flake floated apart with stray ray fragments).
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

TUNE['sun-snow'] = { wa: 1.5, aFront: true }
TUNE['sun-snow:rays'] = { wk: 1.5 }

const R = (a, r0, r1, cx = 9.5, cy = 9.5) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), f = v => Math.round(v * 4) / 4
  return `M${f(cx + c * r0)} ${f(cy + s * r0)} L${f(cx + c * r1)} ${f(cy + s * r1)}` }
// the disc with a round bite where the flake sits
const SUN = 'M14.43 10.35 A5 5 0 1 0 10.53 14.39 A6.25 6.25 0 0 1 14.43 10.35 Z'
const RAYS = [90, 135, 180, 225, 270, 315].map(a => R(a, 6.75, 8.25)).join(' ')
// six-armed flake about (16.5, 16.25)
const FX = 16.5, FY = 16.25
const arm = a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), f = v => Math.round(v * 4) / 4
  const p = (r, o) => [f(FX + c * r - s * o), f(FY + s * r + c * o)]
  const [x1, y1] = p(3.75, 0), [x2, y2] = p(3.75, 0), [xa, ya] = p(5.25, 1.25), [xb, yb] = p(5.25, -1.25)
  return `M${FX} ${FY} L${x1} ${y1} M${xa} ${ya} L${x2} ${y2} L${xb} ${yb}` }
const FLAKE = [30, 90, 150, 210, 270, 330].map(arm).join(' ')
const G = {
  paths: [{ d: SUN, plate: 'K' }, { d: FLAKE, plate: 'A' }],
  fills: [SUN],
  cutouts: [],
}

export default function render(icon) {
  return [...build(prep(icon.name + ':rays', { paths: [{ d: RAYS, plate: 'K' }], fills: [], cutouts: [] })), ...build(prep(icon.name, G))]
}
