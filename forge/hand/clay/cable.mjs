// forge/hand/clay/cable.mjs: a clay USB cable: a chunky violet plug housing standing upright with a steel connector
// tip (two dark contact slots) on top, and a smooth S-curved cord swinging down to the bottom left (the generated cable
// was a tangled tube). Same model and light as the generator (_clay-core.mjs); the connector is the A part.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

// a skeleton in the shape the clay model expects: parts [{ d, plate, fill }], closed cutouts become pits / dents / creases
function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = p.set ? [] : parsePath(p.d); return { d: p.d, subs, set: p.set || setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// natural clay colours for this object: only the fallbacks change, every colour stays a role variable
function recolor(n, MAP) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-(\w+), #[0-9A-Fa-f]+\)/g, (m, r) => MAP[r] ? `var(--with-clay-${r}, ${MAP[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, MAP))] : [tag, b]
}
const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const circ = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`

const USB = { c2: '#C9D1E2', c3: '#8D97B2' }
const PLUG = 'M14.2 8.2H19.8A1.4 1.4 0 0 1 21.2 9.6V14.4A2.4 2.4 0 0 1 18.8 16.8H15.2A2.4 2.4 0 0 1 12.8 14.4V9.6A1.4 1.4 0 0 1 14.2 8.2Z'
const TIP = 'M14.6 2.8H19.4V8.6H14.6Z'
const CORD = 'M17 16.8C17 20.2 14 20.6 11.6 18.8C9.4 17.2 9.4 14 7.2 13.2C5.4 12.6 3.6 14 3.6 16.4V21'

export default function render(icon) {
  const name = (icon && icon.name) || 'cable'
  const nodes = build(skeleton(name, [
    { d: PLUG, plate: 'K', fill: true },
    { d: CORD, plate: 'K' },
    { d: TIP, plate: 'A', fill: true },
  ]))
  // the connector's two contact slots: dark glossy pits on the steel tip
  for (const x of [15.9, 17.4]) {
    const [x0, y0] = tf(x, 4.2), w = r2(0.8 * K.SCALE), h = r2(1.3 * K.SCALE)
    nodes.push(['path', { d: `M${x0} ${y0}h${w}v${h}h${-w}Z`, fill: 'var(--with-clay-ink, #2A1D5C)', class: 'wm-a' }])
  }
  return nodes.map(n => recolor(n, USB))
}
