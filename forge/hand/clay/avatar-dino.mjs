// forge/hand/clay/avatar-dino.mjs: a chunky green clay T-rex in profile facing right: a big round head with a wide
// snout, a round belly, short tail, three orange back plates peeking out along its spine, a dark glossy eye, a nostril,
// a rosy cheek and an inked smile (the generated dino was a flat spiky lump). Same model and light (_clay-core.mjs).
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

const DINO = { c1: '#7CDB6A', tint: '#E1F9DA', shadow: '#164A2A', c2: '#FFB257', c3: '#F08A3A', ink: '#163020' }
const BODY = 'M2.6 17.6C5 17.8 6.6 16.6 7.4 14C8.4 10.6 9.6 6.4 13 4.6C15.4 3.4 18.6 3.6 20.2 5.2C21.8 6.8 21.8 9.6 20 10.6C19 11.2 17.6 11.4 16.6 11.8C17.6 13.2 18 15 17.6 17C17.2 19.6 15.2 21 12.4 21H8.4C6 21 4.2 19.8 2.6 17.6Z'
const PLATES = [
  'M7.2 15.2L8.4 11.2L4 11.6Z',
  'M8.6 10.6L10.2 7L5.6 6.6Z',
  'M10.6 6.6L13.4 4.4L9.4 2.2Z',
]

export default function render(icon) {
  const name = (icon && icon.name) || 'avatar-dino'
  const nodes = build(skeleton(name, [
    { d: BODY, plate: 'K', fill: true },
    ...PLATES.map(d => ({ d, plate: 'A', fill: true })),
  ], [circ(16.2, 6.8, 0.95), circ(20, 6.2, 0.4)]))
  const P = (x, y) => tf(x, y).join(' ')
  nodes.push(
    // belly patch, cheek, smile with a lit lip
    ['path', { d: `M${P(10.2, 15.4)}C${P(10.8, 13)} ${P(14.6, 12.6)} ${P(15.4, 15.2)}C${P(16, 17.6)} ${P(14.4, 19.8)} ${P(12.4, 19.8)}C${P(10.6, 19.8)} ${P(9.8, 17.6)} ${P(10.2, 15.4)}Z`, fill: 'var(--with-clay-tint, #E1F9DA)', 'fill-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: circ(...tf(16.8, 9), 0.65), fill: 'var(--with-clay-c3, #F08A3A)', 'fill-opacity': 0.4, class: 'wm-k' }],
    ['path', { d: `M${P(17.4, 8.9)}C${P(18.4, 9.9)} ${P(19.8, 9.7)} ${P(20.6, 8.6)}`, stroke: 'var(--with-clay-ink, #163020)', 'stroke-width': 0.6, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
  )
  return nodes.map(n => recolor(n, DINO))
}
