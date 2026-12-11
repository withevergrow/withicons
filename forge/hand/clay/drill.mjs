// forge/hand/clay/drill.mjs — a violet clay power drill in side view, pointing right: a rounded motor housing on a
// slanted pistol grip with a chunky battery foot, an orange chuck on the nose and a pale steel twist bit with spiral
// flutes running out to a point. The generated drill was a block with a stub and read as a hair dryer or a mallet;
// here the pistol grip, chuck and spiral bit carry the read. Body and chuck are the generator's model and light
// (_clay-core.mjs); the bit is laid on through the model's transform.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'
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

// housing + grip + battery foot as one body outline
const BODY = 'M4.5 4.5H13.5Q15 4.5 15 6V10Q15 11.5 13.5 11.5H11.4L10.4 16.75H12Q13 16.75 13 17.75V20Q13 21 12 21H4.5Q3.5 21 3.5 20V17.75Q3.5 16.75 4.5 16.75H5.6L6.5 11.5H4.5Q2.5 11.5 2.5 9.5V6.5Q2.5 4.5 4.5 4.5Z'
// the chuck: a short taper on the nose
const CHUCK = 'M15 5.5H16.25Q17.75 6 17.75 7V9Q17.75 10 16.25 10.5H15Z'
// a trigger notch and a vent slot pressed into the body
const VENTS = ['M5 6.9H9', 'M5 9.1H9']
const TRIGGER = 'M10.6 12.7Q11.6 13.1 11.4 14.4'

export default function render(icon) {
  const name = (icon && icon.name) || 'drill'
  const sk = skeleton(name, [
    { d: ring(7, 8, 0.4), f: BODY, plate: 'K' },
    { d: ring(8, 18.8, 0.3), plate: 'K' },
    ...VENTS.map(d => ({ d, plate: 'K' })),
    { d: ring(16.25, 8, 0.25), f: CHUCK, plate: 'A' },
  ], [TRIGGER])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // the twist bit: a pale steel rod tapering to a point, with dark spiral flutes and a lit top edge
  const [x0, y0] = tf(17.6, 8), [x1] = tf(22.6, 8), w = 0.72
  const rod = `M${x0} ${r2(y0 - w)}H${r2(x1 - 1)}L${x1} ${y0}L${r2(x1 - 1)} ${r2(y0 + w)}H${x0}Z`
  const drop = rod.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${r2(+x + 0.08)} ${r2(+y + 0.32)}`)
  nodes.push(['path', { d: drop, fill: col('shadow'), 'fill-opacity': 0.35, class: 'wm-a' }])
  nodes.push(['path', { d: rod, fill: col('tint'), stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.2, 'stroke-linejoin': 'round', class: 'wm-a' }])
  const fl = []
  for (let x = x0 + 0.55; x < x1 - 1.1; x += 0.95) fl.push(`M${r2(x)} ${r2(y0 + w - 0.08)}L${r2(x + 0.7)} ${r2(y0 - w + 0.08)}`)
  nodes.push(['path', { d: fl.join(''), stroke: col('shadow'), 'stroke-opacity': 0.75, 'stroke-width': 0.38, 'stroke-linecap': 'round', fill: 'none', class: 'wm-a' }])
  nodes.push(['path', { d: `M${r2(x0 + 0.2)} ${r2(y0 - w + 0.22)}H${r2(x1 - 1.3)}`, stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.24, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }])
  return nodes
}
