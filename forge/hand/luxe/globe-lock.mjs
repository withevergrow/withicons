// forge/hand/luxe/globe-lock.mjs — a sapphire globe with a gold meridian and equator, bitten clear at the lower right where a
// smaller ruby padlock with a gold shackle sits apart (the generated lock sat on the globe and the two fused).
import { parsePath, circle, polyD, splitRuns } from '../../kernel/geom.mjs'
import { setOf, differenceSets, normalize } from '../../kernel/bool.mjs'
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

TUNE['globe-lock'] = { wa: 1.6 }

const GC = [9.75, 9.75], GR = 8, BC = [18.5, 18.5], BR = 6.4
const dist = (p, c) => Math.hypot(p[0] - c[0], p[1] - c[1])
const GLOBE = differenceSets(normalize(circle(GC[0], GC[1], GR, 0.15)), normalize(circle(BC[0], BC[1], BR, 0.15)))
// gold grid, kept well inside the bitten globe
const keep = p => dist(p, GC) < GR - 0.2 && dist(p, BC) > BR + 1.2
const runs = pts => splitRuns(pts, keep, 0.5).map(r => polyD(r)).join(' ')
const ell = []
// a lens meridian (two arcs meeting at the poles), like the luxe globe
for (let i = 0; i <= 96; i++) {
  const t = i / 96 * 2 * Math.PI, y = -Math.cos(t), sx = Math.sin(t)
  ell.push([GC[0] + 3.1 * sx * (1 - y * y), GC[1] + GR * y])
}
const eq = []
for (let i = 0; i <= 40; i++) eq.push([GC[0] - GR + i / 40 * 2 * GR, GC[1]])
const BODY = 'M15.5 15.75 H20.5 A1.25 1.25 0 0 1 21.75 17 V20.25 A1.25 1.25 0 0 1 20.5 21.5 H15.5 A1.25 1.25 0 0 1 14.25 20.25 V17 A1.25 1.25 0 0 1 15.5 15.75 Z'
const G = {
  paths: [
    { d: polyD(GLOBE[0], true), plate: 'K' },
    { d: runs(ell), plate: 'A' },
    { d: runs(eq), plate: 'A' },
    { d: BODY, plate: 'S' },
    { d: 'M15.9 15.75 V12.9 A2.1 2.1 0 0 1 20.1 12.9 V15.75', plate: 'A' },
  ],
  fills: [GLOBE, BODY],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
