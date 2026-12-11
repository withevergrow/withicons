// forge/hand/clay/candy-cane.mjs: a clay candy cane: a white hooked cane with bold red diagonal stripes painted
// all the way round the hook and down the shaft, with deep red shading at its edges so it reads on white (the generated
// cane was pale with dark dashes). Same model and light (_clay-core.mjs); the stripes are the cane cut by diagonal bands.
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
import { intersectSets } from '../../kernel/bool.mjs'

const CANDY = { c1: '#FFF6F4', tint: '#FFFFFF', shadow: '#7A1026', c2: '#F0384E', c3: '#B81F35' }
const CANE = 'M16.1 20.4V8A5.6 5.6 0 0 0 4.9 8V10.4A1.6 1.6 0 0 0 8.1 10.4V8A2.4 2.4 0 0 1 12.9 8V20.4A1.6 1.6 0 0 0 16.1 20.4Z'
// stripes: the cane intersected with diagonal bands (x + y = c .. c + w)
function stripes() {
  const cane = parsePath(CANE).map(s => s.pts)
  const out = []
  for (let c = 9.4; c < 38; c += 3.6) {
    const band = [[c - 30, 30], [c + 30, -30], [c + 1.9 + 30, -30], [c + 1.9 - 30, 30]]
    const set = intersectSets(setOf(cane), [band])
    if (set.length) out.push(set)
  }
  return out
}

export default function render(icon) {
  const name = (icon && icon.name) || 'candy-cane'
  const nodes = build(skeleton(name, [
    { d: CANE, plate: 'K', fill: true },
  ]))
  // the stripes lie on the cane's lit face: after its shading, under its highlights
  const d = stripes().flat().map(r => 'M' + r.map(p => tf(p[0], p[1]).join(' ')).join('L') + 'Z').join('')
  let at = -1
  nodes.forEach((n, i) => { if (n[0] !== 'defs' && n[1].class === 'wm-k') at = i })
  nodes.splice(at + 1, 0,
    ['path', { d, fill: 'var(--with-clay-c2, #F0384E)', class: 'wm-k' }],
    ['path', { d, fill: 'var(--with-clay-shadow, #7A1026)', 'fill-opacity': 0.12, stroke: 'var(--with-clay-c3, #B81F35)', 'stroke-width': 0.2, 'stroke-linejoin': 'round', class: 'wm-k' }])
  return nodes.map(n => recolor(n, CANDY))
}
