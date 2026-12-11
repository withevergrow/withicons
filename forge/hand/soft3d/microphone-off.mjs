// forge/hand/soft3d/microphone-off.mjs — a whole chunky soft 3D microphone (capsule, yoke, stem) with a small glossy red off token at its lower right.
// The slash through the object (which chopped it) is replaced by a badge: the microphone stays whole, lit by the style's own
// solid builder, and the S plate is a short bar the builder paints as a 3D token disc with the bar embossed in white.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import { build } from '../../styles/_soft3d-core.mjs'

const BASE = 'microphone'
const RAW = {"paths":[{"d":"M8 6.5 A4 4 0 0 1 16 6.5 V10.5 A4 4 0 0 1 8 10.5 Z","plate":"K"},{"d":"M5 11 A7 7 0 0 0 19 11","plate":"A"},{"d":"M12 17.5 V21","plate":"A"}],"fills":["M8 6.5 A4 4 0 0 1 16 6.5 V10.5 A4 4 0 0 1 8 10.5 Z"],"cutouts":[]}
// the off badge: one short diagonal bar at the lower right (classified as a token, coloured red by the 'off' word)
const BADGE = 'M17.3 16.6 L20.6 19.9'
// a chunkier capsule (8 wide) in a lighter graphite (c1) so it reads on dark too
const RECOLOR = {"c1":"#535B6B"}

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
