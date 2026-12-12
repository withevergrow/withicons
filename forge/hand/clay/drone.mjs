// forge/hand/clay/drone.mjs — a violet clay quadcopter seen from the front: a rounded body with a camera pod hanging
// under it (a dark glossy lens), two arms reaching out to masts at either side, and a flat orange rotor disc spinning on
// top of each mast. The generated drone was four round rotor blobs round a purple X and read as a flower or a clover;
// the side-on rotor discs and the camera are what say drone. Body, arms and camera are the generator's model and light
// (_clay-core.mjs); the thin spinning discs are laid on through the model's transform.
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

const BODY = 'M9.25 9.25H14.75A3 3 0 0 1 17.75 12.25V13A2.75 2.75 0 0 1 15 15.75H9A2.75 2.75 0 0 1 6.25 13V12.25A3 3 0 0 1 9.25 9.25Z'
const CAM = ring(12, 17.6, 2.3)
const LENS = ring(12, 17.8, 1.05)
const ARMS = 'M3.25 12H20.75'
const MASTS = ['M3.25 12V8.6', 'M20.75 12V8.6']
const HUBS = [[3.25, 7.75], [20.75, 7.75]]

export default function render(icon) {
  const name = (icon && icon.name) || 'drone'
  const sk = skeleton(name, [
    { d: ring(12, 12.5, 0.4), f: BODY, plate: 'K' },
    { d: ring(12, 17.6, 0.3), f: CAM, plate: 'K' },
    { d: ARMS, plate: 'K' },
    ...MASTS.map(d => ({ d, plate: 'K' })),
  ], [LENS])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // rotors: a flat spinning disc on each mast (a soft shadow, the orange disc, a lit front rim) with a small hub cap
  for (const [x, y] of HUBS) {
    const [cx, cy] = tf(x, y)
    nodes.push(['path', { d: ellD(cx + 0.08, cy + 0.32, 3.55, 0.78), fill: col('shadow'), 'fill-opacity': 0.3, class: 'wm-a' }])
    nodes.push(['path', { d: ellD(cx, cy, 3.55, 0.78), fill: col('c2'), class: 'wm-a' }])
    nodes.push(['path', { d: ellD(cx, cy + 0.2, 3.3, 0.5), fill: col('c3'), 'fill-opacity': 0.35, class: 'wm-a' }])
    nodes.push(['path', { d: ellD(cx - 0.6, cy - 0.3, 2.2, 0.22), fill: col('shine'), 'fill-opacity': 0.7, class: 'wm-shine' }])
    nodes.push(['path', { d: ellD(cx, cy - 0.05, 0.75, 0.55), fill: col('c1'), stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 0.2, class: 'wm-a' }])
    nodes.push(['path', { d: ellD(cx - 0.22, cy - 0.22, 0.25, 0.15), fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }])
  }
  return nodes
}
