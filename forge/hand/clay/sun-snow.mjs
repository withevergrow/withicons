// forge/hand/clay/sun-snow.mjs — a bold gold clay sun at the top left with seven short orange candy rays, and a
// smaller sky-blue clay snowflake standing clear of it at the bottom right. The generated drawing overlapped the two at the same
// size with fragmented orange rays, muddy at 24px; here the sun leads and the snowflake (A, so it still spins on its
// own centre) sits apart. Same model and light as the generator (_clay-core.mjs).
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

// natural fallbacks: the house gold sun, a sky-blue snowflake rolling into a deeper blue
const FB = { c1: '#FFC53D', tint: '#FFF4C6', shadow: '#7A3600', c2: '#4EA8FF', c3: '#FF8B42', c4: '#1F6FD6' }
const SX = 8.6, SY = 8.6
const SUN = disc(SX, SY, 3.1)
// rays all round except the one that would point at the snowflake
const RAYS = [0, 90, 135, 180, 225, 270, 315].map(a => {
  const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t)
  return `M${r2(SX + c * 6.5)} ${r2(SY + s * 6.5)}L${r2(SX + c * 7.6)} ${r2(SY + s * 7.6)}`
}).join('')
const FX = 17.9, FY = 17.7, FR = 3.9
const ARMS = [30, 90, 150].map(a => {
  const t = a * Math.PI / 180, c = Math.cos(t) * FR, s = Math.sin(t) * FR
  return `M${r2(FX - c)} ${r2(FY - s)}L${r2(FX + c)} ${r2(FY + s)}`
}).join('')
export default function render(icon) {
  const name = (icon && icon.name) || 'sun-snow'
  const nodes = build(skeleton(name, [
    { d: SUN, plate: 'K', fill: true },
    { d: RAYS, plate: 'S' },
    { d: ARMS, plate: 'A' },
  ]))
  if (!nodes) return nodes
  // the snowflake rolls into its own deeper blue, not into the rays' c3
  for (const g of nodes[0][0] === 'defs' ? nodes[0][2] : []) {
    if (g[2].some(st => /clay-c2/.test(st[1]['stop-color']))) for (const st of g[2]) if (/clay-c3/.test(st[1]['stop-color'])) st[1]['stop-color'] = `var(--with-clay-c4, ${FB.c4})`
  }
  return nodes.map(n => recolor(n, FB))
}
