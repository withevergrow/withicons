// forge/hand/soft3d/bug-off.mjs — an intact soft 3D red beetle (body, head, antennae, six legs) with a small glossy off token (graphite on the red body) at its lower right.
// The slash through the object (which chopped it) is replaced by a badge: the bug stays whole, lit by the style's own
// solid builder, and the S plate is a short bar the builder paints as a 3D token disc with the bar embossed in white.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import { build } from '../../styles/_soft3d-core.mjs'

const BASE = 'bug'
const RAW = {"paths":[{"d":"M7 11 A2 2 0 0 1 9 9 H15 A2 2 0 0 1 17 11 V15 A5 5 0 0 1 7 15 Z","plate":"K"},{"d":"M9 9 A3 3 0 0 1 15 9","plate":"K"},{"d":"M12 9 V20","plate":"A"},{"d":"M7 11.5 L3.5 10 M7 15.5 H3 M9 19 L5.5 21 M17 11.5 L20.5 10 M17 15.5 H21 M15 19 L18.5 21","plate":"K"},{"d":"M10.5 6.5 L8.5 3.5 M13.5 6.5 L15.5 3.5","plate":"A"}],"fills":["M7 11 A2 2 0 0 1 9 9 H15 A2 2 0 0 1 17 11 V15 A5 5 0 0 1 7 15 Z","M9 9 A3 3 0 0 1 15 9 Z"],"cutouts":["M7 9 H17","M12 11.5 V20"]}
// the off badge: one short diagonal bar at the lower right (classified as a token, coloured red by the 'off' word)
const BADGE = 'M17 16.5 L20.3 19.8'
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
