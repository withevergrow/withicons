// forge/hand/clay/avatar-person-wheelchair.mjs: a person in a clean blue clay wheelchair, side view facing right: a
// round light-skin head ball, a teal shirt torso with the arm resting forward and the legs bent over the seat, sitting in
// front of a blue chair: big wheel ring, back, push handle, seat and a small front caster (the generated figure was muddy
// brown with an oversized wheel). Same model and light as the generator (_clay-core.mjs).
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

const COL = { c1: '#2CC0A8', tint: '#D0F7F0', shadow: '#0E2D70', c2: '#4EA8FF', c3: '#F6CDA8', ink: '#2A1D3C' }
const TORSO = 'M10.4 6.8H12.2A1.6 1.6 0 0 1 13.8 8.4V12.4H9.2V8A1.2 1.2 0 0 1 10.4 6.8Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'avatar-person-wheelchair'
  const nodes = build(skeleton(name, [
    // the person: shirt torso, arm resting forward, thigh and shin bent over the seat
    { d: TORSO, plate: 'K', fill: true },
    { d: 'M10.4 11.8H15.4L16.8 17.4H18.8', plate: 'K' },
    { d: 'M12 8.6L12.8 11H14.6', plate: 'K' },
    // the chair behind: big wheel ring, push handle, back and seat, front caster
    { d: circ(9.2, 16.6, 4.4), plate: 'A' },
    { d: 'M4.6 6.8H6.6V13.8H14.4', plate: 'A' },
    { d: circ(18.6, 20.2, 1.2), plate: 'A', fill: true },
    { d: circ(11.2, 3.6, 2.3), plate: 'S' },               // head
  ]))
  const [ex, ey] = tf(12.4, 3.4)
  nodes.push(['path', { d: circ(ex, ey, 0.32), fill: 'var(--with-clay-ink, #2A1D3C)', class: 'wm-s' }])
  return nodes.map(n => recolor(n, COL))
}
