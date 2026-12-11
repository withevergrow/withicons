// forge/hand/luxe/shrimp.mjs — a sapphire enamel shrimp curled in a clean tapering C, its shell parted into five segments by engraved grooves, a head with an engraved eye and one pair of gold antennae, and a polished gold fan tail (the generated one tangled into a bird).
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

TUNE['shrimp'] = { wa: 1, aFront: false, cut: 0.7 }
TUNE['shrimp:tail'] = { cut: 0.7 }

const CX = 11.5, CY = 12, R = 6.25, A0 = -40, A1 = -292
const f = v => Math.round(v * 100) / 100
const at = (a, r) => [f(CX + r * Math.cos(a * Math.PI / 180)), f(CY + r * Math.sin(a * Math.PI / 180))]
const w = a => 5.2 - 2.8 * (a - A0) / (A1 - A0)
// the body: outer edge from head to tail, inner edge back, every 12 degrees
const outer = [], inner = []
for (let a = A0; a >= A1; a -= 12) { outer.push(at(a, R + w(a) / 2)); inner.push(at(a, R - w(a) / 2)) }
outer.push(at(A1, R + w(A1) / 2)); inner.push(at(A1, R - w(A1) / 2))
// a short pointed rostrum leads the head into the curl
const ht = at(A0 + 12, R - 0.5)
const BODY = 'M' + [ht, ...outer, at(A1 - 4, R), ...inner.reverse()].map(p => p.join(' ')).join(' L') + ' Z'
// four grooves part the shell into five segments
const CUTS = [-100, -148, -196, -244].map(a => { const p = at(a, R - w(a) / 2 - 0.6), q = at(a + 6, R + w(a) / 2 + 0.6); return `M${p[0]} ${p[1]} L${q[0]} ${q[1]}` })
const LEGS = [-110, -150, -190, -230].map(a => { const p = at(a, R - w(a) / 2 + 0.25), q = at(a + 10, R - w(a) / 2 - 1.5); return `M${p[0]} ${p[1]} L${q[0]} ${q[1]}` }).join(' ')
const G = {
  paths: [{ d: BODY, plate: 'K' }, { d: LEGS, plate: 'A' }, { d: 'M16.5 7 C18.5 5.75 19.75 4 20 1.75 M17.75 8.5 C19.75 8 21.25 7 22.25 5.25', plate: 'A' }],
  fills: [BODY],
  cutouts: [...CUTS, 'M15.95 7.75 A0.6 0.6 0 1 1 14.75 7.75 A0.6 0.6 0 1 1 15.95 7.75 Z'],
}
// the fan: five gold blades spreading from the end of the tail, alternately long and short
const [tx, ty] = at(A1 - 3, R)
const dir = (A1 - 60) * Math.PI / 180
const FAN = `M${tx} ${ty} ` + [[-50, 4], [-25, 2.1], [0, 4.5], [25, 2.1], [50, 4]].map(([a, l]) => { const t = dir + a * Math.PI / 180; return `L${f(tx + l * Math.cos(t))} ${f(ty + l * Math.sin(t))}` }).join(' ') + ' Z'
const T = { paths: [{ d: FAN, plate: 'A' }], fills: [FAN], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name, G)), ...build(prep(icon.name + ':tail', T))]
}
