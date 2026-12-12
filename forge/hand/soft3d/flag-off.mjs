// forge/hand/soft3d/flag-off.mjs — a whole waving soft 3D flag on its pole with a small glossy off token (graphite on the red body) at the lower right.
// The slash through the object (which chopped it) is replaced by a badge: the flag stays whole, lit by the style's own
// solid builder, and the S plate is a short bar the builder paints as a 3D token disc with the bar embossed in white.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import { build } from '../../styles/_soft3d-core.mjs'

const BASE = 'flag'
const RAW = {"paths":[{"d":"M5 3.5 C7.5 2.25 10 2.25 12.5 3.5 C15 4.75 17.5 4.75 20 3.5 V13.5 C17.5 14.75 15 14.75 12.5 13.5 C10 12.25 7.5 12.25 5 13.5","plate":"K"},{"d":"M5 21.5 V3.5","plate":"A"}],"fills":["M5 3.5 C7.5 2.25 10 2.25 12.5 3.5 C15 4.75 17.5 4.75 20 3.5 V13.5 C17.5 14.75 15 14.75 12.5 13.5 C10 12.25 7.5 12.25 5 13.5 Z"],"cutouts":[]}
// the off badge: one short diagonal bar at the lower right (classified as a token, coloured red by the 'off' word)
const BADGE = 'M16.6 12.6 L19.9 15.9'
const RECOLOR = {}

function prep(icon) {
  const paths = [...RAW.paths, { d: BADGE, plate: 'S' }].map((p, i) => ({ id: 'h' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = RAW.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = RAW.cutouts.map(d => ({ d, subs: parsePath(d) }))
  return { ...icon, __as: BASE, paths, fills, cutouts,
    lines: paths.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: fills.length ? unionSets(fills.map(f => f.set)) : [] }
}
export default function render(icon) {
  const ic = prep(icon)
  let nodes = null
  for (const lite of [0, 1, 2, 3]) {
    nodes = build(ic, lite, { mods: true })
    if (nodes && nodes.length > 1 && JSON.stringify(nodes).length < 18500) break
  }
  if (!nodes || nodes.length < 2) return null
  const re = /--with-soft3d-([a-z0-9]+), (#[0-9A-Fa-f]{6})/g
  const fix = v => typeof v === 'string' ? v.replace(re, (m, r) => RECOLOR[r] ? `--with-soft3d-${r}, ${RECOLOR[r]}` : m) : v
  const walk = n => [n[0], Object.fromEntries(Object.entries(n[1]).map(([k, v]) => [k, fix(v)])), ...(n[2] ? [n[2].map(walk)] : [])]
  return nodes.map(walk)
}
