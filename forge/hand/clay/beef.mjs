// forge/hand/clay/beef.mjs: a raw steak in clay: a plump cut whose pale fat cap shows as a rim along the top and right,
// the red lean pressed into it with a round cream bone (beige marrow), in warm meat tones
// (the generated beef was a violet swirl). Same model and light as the generator (_clay-core.mjs) for the cut.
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

const MEAT = { c1: '#FFEDE2', tint: '#FFFFFF', shadow: '#5E0F24', c2: '#E8475E', c3: '#B42A40', accent: '#F4C9B4', ink: '#4A0E1C' }
// the cut: its outline is the fat cap; the lean is pressed into it, leaving a pale rim along the top and right
const SLAB = 'M3.4 10.6C3.4 6.6 7 4.4 11.6 4.6C16.4 4.8 20.6 7 20.6 11.4C20.6 14.6 18.8 16.2 16.4 17.6C14.6 18.8 13 19.8 10.6 19.8C6.6 19.8 3.4 15.8 3.4 10.6Z'
const LEAN = 'M4.4 11.2C4.4 8.2 7.4 6.4 11.4 6.5C15.2 6.6 18.6 8.2 18.6 11.6C18.6 14 17.4 15.4 15.6 16.6C14 17.6 12.6 18.8 10.6 18.8C7 18.8 4.4 15.6 4.4 11.2Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'beef'
  const nodes = build(skeleton(name, [
    { d: SLAB, plate: 'K', fill: true },
    { d: LEAN, plate: 'A', fill: true },
  ]))
  // the bone: a round cream cross-section with a beige marrow, set low in the lean
  const [bx, by] = tf(8.6, 13.4), s = K.SCALE
  nodes.push(
    ['path', { d: circ(r2(bx + 0.15), r2(by + 0.3), r2(2.15 * s)), fill: 'var(--with-clay-shadow, #5E0F24)', 'fill-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: circ(bx, by, r2(2.1 * s)), fill: 'var(--with-clay-c1, #FFEDE2)', stroke: 'var(--with-clay-accent, #F4C9B4)', 'stroke-width': 0.35, class: 'wm-k' }],
    ['path', { d: circ(r2(bx + 0.1), r2(by + 0.12), r2(0.95 * s)), fill: 'var(--with-clay-accent, #F4C9B4)', class: 'wm-k' }],
    ['path', { d: `M${r2(bx - 1.25)} ${r2(by - 0.2)}A${r2(1.4)} ${r2(1.4)} 0 0 1 ${r2(bx - 0.2)} ${r2(by - 1.3)}`, stroke: 'var(--with-clay-shine, #FFFFFF)', 'stroke-width': 0.45, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }],
  )
  return nodes.map(n => recolor(n, MEAT))
}
