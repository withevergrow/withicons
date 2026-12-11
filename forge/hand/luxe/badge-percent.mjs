// forge/hand/luxe/badge-percent.mjs — a regular ten-scallop sapphire seal with a clear gold percent: two round studs and a thick slash (the generated sign was a smear).
// Built with the Luxe recipe (_luxe-core build); the seal is the same regular ten-scallop plate on every badge-* override.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// a bolder gold glyph than the default inlay
TUNE['badge-percent'] = { wa: 2.1 }

// a regular seal: ten equal scallops, valleys on r 8.3, arc radius 2.8 (crests reach r 9.57)
const r2 = v => +v.toFixed(2)
const SEAL = (() => {
  const n = 10, r0 = 8.3, ra = 2.8
  const pt = k => { const a = (-90 + (k + 0.5) * 360 / n) * Math.PI / 180; return [r2(12 + r0 * Math.cos(a)), r2(12 + r0 * Math.sin(a))] }
  let d = `M${pt(0).join(' ')}`
  for (let k = 1; k <= n; k++) d += ` A${ra} ${ra} 0 0 1 ${pt(k % n).join(' ')}`
  return d + ' Z'
})()

const G = {
  paths: [
    { d: SEAL, plate: 'K' },
    { d: 'M15.75 8.25 L8.25 15.75', plate: 'A' },
    { d: 'M10 8.6 A1.4 1.4 0 1 1 7.2 8.6 A1.4 1.4 0 1 1 10 8.6 Z', plate: 'A' },
    { d: 'M16.8 15.4 A1.4 1.4 0 1 1 14 15.4 A1.4 1.4 0 1 1 16.8 15.4 Z', plate: 'A' },
  ],
  fills: [SEAL, 'M10 8.6 A1.4 1.4 0 1 1 7.2 8.6 A1.4 1.4 0 1 1 10 8.6 Z', 'M16.8 15.4 A1.4 1.4 0 1 1 14 15.4 A1.4 1.4 0 1 1 16.8 15.4 Z'],
  cutouts: [],
}

function prep(name) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

export default function render(icon) {
  return build(prep(icon.name))
}
