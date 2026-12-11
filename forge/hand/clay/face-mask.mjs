// forge/hand/clay/face-mask.mjs — a surgical face mask in pale-blue clay: a soft rectangle bowed at the top and bottom
// edges with three pleats pressed across it, and a thin elastic ear loop curling out of each side. The generated mask
// was a violet slab with two orange blobs and read as a pill capsule; here the pleats and loops carry the read and the
// colour is surgical blue by default (palettes still set the roles). Same model and light as the generator.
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
const SURGICAL = { c1: '#86C3EE', tint: '#E8F5FF', shadow: '#163C6A' }
function recolor(n) {
  if (!Array.isArray(n)) return
  if (typeof n[0] !== 'string') { n.forEach(recolor); return }
  const a = n[1] || {}
  for (const k in a) if (typeof a[k] === 'string') a[k] = a[k].replace(/var\(--with-clay-(c1|tint|shadow), #[0-9A-Fa-f]+\)/g, (m, r) => `var(--with-clay-${r}, ${SURGICAL[r]})`)
  if (Array.isArray(n[2])) n[2].forEach(recolor)
}

const MASK = 'M6.25 7.25C9.5 8.25 14.5 8.25 17.75 7.25Q19 6.9 19 8.25V15.25Q19 16.25 18 16.6C14.5 17.9 9.5 17.9 6 16.6Q5 16.25 5 15.25V8.25Q5 6.9 6.25 7.25Z'
// pleats: inner lines across the mask press in as creases
const PLEATS = [10.4, 12.6, 14.8].map(y => `M7 ${y}C10 ${y + 0.75} 14 ${y + 0.75} 17 ${y}`)
// ear loops (skeleton coordinates): thin elastic, from the top corner out round and back to the bottom corner
const LOOPS = ['M5.4 8.4C0.9 7.6 0.4 16.4 5.4 15.4', 'M18.6 8.4C23.1 7.6 23.6 16.4 18.6 15.4']
const tfd = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => tf(+x, +y).join(' '))
const shift = (d, dx, dy) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => `${r2(+x + dx)} ${r2(+y + dy)}`)

export default function render(icon) {
  const name = (icon && icon.name) || 'face-mask'
  const sk = skeleton(name, [
    { d: 'M12 11.5A0.6 0.6 0 1 0 12 11.49Z', f: MASK, plate: 'K' },
    ...PLEATS.map(d => ({ d, plate: 'K' })),
  ])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  const rnd = { fill: 'none', 'stroke-linecap': 'round', class: 'wm-k' }
  const loops = []
  for (const L of LOOPS) {
    const d = tfd(L)
    loops.push(['path', { d: shift(d, 0.08, 0.3), stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 1.05, ...rnd }])
    loops.push(['path', { d, stroke: col('c1'), 'stroke-width': 1.05, ...rnd }])
    loops.push(['path', { d: shift(d, -0.1, -0.18), stroke: col('shine'), 'stroke-opacity': 0.55, 'stroke-width': 0.3, ...rnd, class: 'wm-shine' }])
  }
  // the loops tuck in behind the mask: slot them in after the ground shadow
  let at = nodes.findIndex(n => n[0] !== 'defs' && n[1] && n[1].class !== 'wm-shadow')
  if (at < 0) at = nodes.length
  nodes.splice(at, 0, ...loops)
  recolor(nodes)
  return nodes
}
