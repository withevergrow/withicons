// forge/hand/soft3d/megaphone-off.mjs — a whole soft 3D megaphone (horn, handle) with a small glossy red off token at its lower right.
// The slash through the object (which chopped it) is replaced by a badge: the megaphone stays whole, lit by the style's own
// solid builder, and the S plate is a short bar the builder paints as a 3D token disc with the bar embossed in white.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import { build } from '../../styles/_soft3d-core.mjs'

const BASE = 'megaphone'
const RAW = {"paths":[{"d":"M3 11 A2 2 0 0 1 5 9 H8 L17.6 4.2 Q20 3 20 5.5 V18.5 Q20 21 17.6 19.8 L8 15 H5 A2 2 0 0 1 3 13 Z","plate":"K"},{"d":"M6 15 V18.5 A1.5 1.5 0 0 0 7.5 20 H8 A1.5 1.5 0 0 0 9.5 18.5 V15.75","plate":"K"},{"d":"M8 9 V15","plate":"A"}],"fills":["M3 11 A2 2 0 0 1 5 9 H8 L17.6 4.2 Q20 3 20 5.5 V18.5 Q20 21 17.6 19.8 L8 15 H5 A2 2 0 0 1 3 13 Z","M6 14.5 V18.5 A1.5 1.5 0 0 0 7.5 20 H8 A1.5 1.5 0 0 0 9.5 18.5 V15 Z"],"cutouts":["M8 9.75 V14.25"]}
// the off badge: one short diagonal bar at the lower right (classified as a token, coloured red by the 'off' word)
const BADGE = 'M17 16.5 L20.3 19.8'
// the body is a saturated blue (c1) so it reads on white and on dark
const RECOLOR = {"c1":"#4A8FEA"}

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
