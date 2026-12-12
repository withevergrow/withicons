// forge/hand/luxe/badge-check.mjs — a regular ten-scallop sapphire seal with a large bold gold check (the generated plate was a wobbly cloud and the check small).
// Built with the Luxe recipe (_luxe-core build); the seal is the same regular ten-scallop plate on every badge-* override.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// a bolder gold glyph than the default inlay
TUNE['badge-check'] = { wa: 2.35 }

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
    { d: 'M7.75 12.25 L10.75 15.25 L16.25 9', plate: 'A' },
  ],
  fills: [SEAL],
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
