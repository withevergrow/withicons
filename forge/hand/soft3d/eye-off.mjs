// forge/hand/soft3d/eye-off.mjs — a whole soft 3D eye (almond white, iris and pupil) with a small glossy red off token at its lower right.
// The slash through the object (which chopped it) is replaced by a badge: the eye stays whole, lit by the style's own
// solid builder, and the S plate is a short bar the builder paints as a 3D token disc with the bar embossed in white.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import { build } from '../../styles/_soft3d-core.mjs'

const BASE = 'eye'
const RAW = {"paths":[{"d":"M2.5 12 C4.5 7.5 8 5 12 5 C16 5 19.5 7.5 21.5 12 C19.5 16.5 16 19 12 19 C8 19 4.5 16.5 2.5 12 Z","plate":"K"},{"d":"M15 12 A3 3 0 1 1 9 12 A3 3 0 1 1 15 12 Z","plate":"A"}],"fills":["M2.5 12 C4.5 7.5 8 5 12 5 C16 5 19.5 7.5 21.5 12 C19.5 16.5 16 19 12 19 C8 19 4.5 16.5 2.5 12 Z"],"cutouts":["M16.25 12 A4.25 4.25 0 1 1 7.75 12 A4.25 4.25 0 1 1 16.25 12 Z M14.75 12 A2.75 2.75 0 1 1 9.25 12 A2.75 2.75 0 1 1 14.75 12 Z"]}
// the off badge: one short diagonal bar at the lower right (classified as a token, coloured red by the 'off' word)
const BADGE = 'M17 16.5 L20.3 19.8'
// a white eye with a blue iris (c1 white, c2 blue) so the red off token reads against it
const RECOLOR = {"c1":"#E4E9F2","c2":"#3D8BF2","accent":"#EF4B4B"}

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
