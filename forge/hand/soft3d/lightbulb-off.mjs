// forge/hand/soft3d/lightbulb-off.mjs — an unlit soft 3D bulb (whole glass, filament, screw base) with a small glossy red off token at its lower right.
// The slash through the object (which chopped it) is replaced by a badge: the lightbulb stays whole, lit by the style's own
// solid builder, and the S plate is a short bar the builder paints as a 3D token disc with the bar embossed in white.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import { build } from '../../styles/_soft3d-core.mjs'

const BASE = 'lightbulb'
const RAW = {"paths":[{"d":"M9 15.5 C9 13.75 5 12.25 5 9 A7 7 0 0 1 19 9 C19 12.25 15 13.75 15 15.5 Z","plate":"K"},{"d":"M9 15.5 V19 A2 2 0 0 0 11 21 H13 A2 2 0 0 0 15 19 V15.5","plate":"K"},{"d":"M12 15.5 V12.5 M9.75 10.25 L12 12.5 L14.25 10.25","plate":"A"}],"fills":["M9 15.5 C9 13.75 5 12.25 5 9 A7 7 0 0 1 19 9 C19 12.25 15 13.75 15 15.5 Z","M9 15.5 H15 V19 A2 2 0 0 1 13 21 H11 A2 2 0 0 1 9 19 Z"],"cutouts":["M12 13.5 V12.5 M9.75 10.25 L12 12.5 L14.25 10.25","M8 16 H16"]}
// the off badge: one short diagonal bar at the lower right (classified as a token, coloured red by the 'off' word)
const BADGE = 'M17 16.5 L20.3 19.8'
// unlit: the glass is a dim warm grey (c1), no glow
const RECOLOR = {"c1":"#CFC9B6"}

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
