// forge/hand/clay/factory.mjs — a violet clay factory: a long hall under a sawtooth roof of three ridges, a tall
// chimney at the right with two soft cream smoke puffs drifting off its top, and a row of three warm orange lit windows
// pressed into the wall. The generated factory had a jagged lump of a roof, no real chimney and two dark pits for
// windows, so it read as a face; here roof, chimney, smoke and windows carry the read. Same model and light as the
// generator (_clay-core.mjs); the smoke is laid on through the model's transform.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { colorsFor } from '../../styles/_clay-color.mjs'
import { K } from '../../styles/_clay-model.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = n => Math.round(n * 100) / 100
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const ring = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`

// hall with a sawtooth roof (each tooth rises steeply on its right) and the chimney, as one outline
const BODY = 'M2.5 20.5V12.25L7 9.25V12.25L11.5 9.25V12.25L16 9.25V6.5Q16 5.5 17 5.5H19.5Q20.5 5.5 20.5 6.5V20.5Q20.5 21.5 19.5 21.5H3.5Q2.5 21.5 2.5 20.5Z'
const WINDOWS = [5.25, 9.5, 13.75].map(x => [x, 14.5])

export default function render(icon) {
  const name = (icon && icon.name) || 'factory'
  const sk = skeleton(name, [
    { d: ring(7, 18.5, 0.3), f: BODY, plate: 'K' },
    { d: ring(18.25, 9, 0.3), plate: 'K' },
    { d: ring(13, 18.5, 0.3), plate: 'K' },
    ...WINDOWS.map(([x, y]) => ({ d: `M${x} ${y - 0.4}V${y + 1.1}`, f: rr(x - 1.15, y - 1.6, x + 1.15, y + 2.3, 0.35), plate: 'A' })),
  ])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // smoke: two soft cream puffs over the chimney (shadowed underneath, lit at the top left)
  for (const [x, y, r] of [[18.1, 3.5, 1.55], [20.9, 1.95, 1.1]]) {
    const [cx, cy] = tf(x, y)
    nodes.push(['path', { d: ellD(cx + 0.06, cy + 0.22, r, r * 0.9), fill: col('shadow'), 'fill-opacity': 0.25, class: 'wm-deco' }])
    nodes.push(['path', { d: ellD(cx, cy, r, r * 0.9), fill: col('tint'), class: 'wm-deco' }])
    nodes.push(['path', { d: ellD(cx + r * 0.12, cy + r * 0.25, r * 0.8, r * 0.55), fill: col('c1'), 'fill-opacity': 0.3, class: 'wm-deco' }])
    nodes.push(['path', { d: ellD(cx - r * 0.35, cy - r * 0.35, r * 0.32, r * 0.2, -40), fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }])
  }
  return nodes
}
