// forge/hand/clay/hot-dog.mjs — a clay hot dog in side view: a golden bun cradling a plump red sausage that pokes
// out past both ends, with a zigzag of yellow mustard piped along the top. The generated drawing was two merged curved
// blobs with no bun, sausage or mustard to read; here the bun is the body (K), the sausage is pressed into it (A, so it
// still shuffles in the bun) and the mustard is piped on. Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
// recolour the fallbacks of the given roles (palettes still set the roles)
function recolor(n, FB) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-([a-z0-9]+), (#[0-9A-Fa-f]+)\)/g, (m, r, h) => `var(--with-clay-${r}, ${FB[r] || h})`) : a[k]
  return kids ? [tag, b, kids.map(k => recolor(k, FB))] : [tag, b]
}

// natural fallbacks (palettes still set the roles: c1 bun, c2 sausage, c4 sausage shade, accent mustard)
const FB = { c1: '#F2AE5E', tint: '#FFE8C8', shadow: '#6B2C0C', c2: '#E0503F', c4: '#9E2A22', accent: '#FFD23F' }
// the bun: a deep boat, its back rim showing above the sausage
const BUN = 'M4.6 9.4H19.4A1.4 1.4 0 0 1 20.8 10.8C20.8 15.6 18.6 18.2 15 18.2H9C5.4 18.2 3.2 15.6 3.2 10.8A1.4 1.4 0 0 1 4.6 9.4Z'
// the sausage: a long capsule lying in the bun, longer than the bun at both ends
const DOG = 'M2.6 11.2H21.4A0.9 0.9 0 0 1 21.4 13H2.6A0.9 0.9 0 0 1 2.6 11.2Z'
// mustard: a zigzag piped along the top of the sausage
const MUSTARD = [[5.6, 11.6], [7.1, 10.6], [8.6, 11.6], [10.1, 10.6], [11.6, 11.6], [13.1, 10.6], [14.6, 11.6], [16.1, 10.6], [17.6, 11.6], [18.8, 10.9]]

export default function render(icon) {
  const name = (icon && icon.name) || 'hot-dog'
  const nodes = build(skeleton(name, [
    { d: BUN, plate: 'K', fill: true },
    { d: DOG, plate: 'A', fill: true },
  ]))
  if (!nodes) return nodes
  // the sausage rolls into its own deep shade, not into the bun's c3
  for (const g of nodes[0][0] === 'defs' ? nodes[0][2] : []) for (const st of g[2]) if (/clay-c3/.test(st[1]['stop-color'])) st[1]['stop-color'] = 'var(--with-clay-c4, #9E2A22)'
  const out = nodes.map(n => recolor(n, FB))
  const zz = 'M' + MUSTARD.map(p => tf(...p).join(' ')).join('L')
  const sh = zz.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, x, y) => `${r2(+x + 0.1)} ${r2(+y + 0.25)}`)
  const round = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }
  out.push(['path', { d: sh, stroke: `var(--with-clay-shadow, ${FB.shadow})`, 'stroke-opacity': 0.3, 'stroke-width': 0.95, ...round }])
  out.push(['path', { d: zz, stroke: `var(--with-clay-accent, ${FB.accent})`, 'stroke-width': 0.95, ...round }])
  out.push(['path', { d: zz, stroke: 'var(--with-clay-shine, #FFFFFF)', 'stroke-opacity': 0.45, 'stroke-width': 0.3, ...round, class: 'wm-shine' }])
  return out
}
