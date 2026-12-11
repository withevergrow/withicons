// forge/hand/clay/lighthouse.mjs: a tall clay lighthouse: a tapered red tower with two cream bands, a gallery ledge,
// a glowing yellow lamp room under a red cap, and a slim yellow beam on each side (the generated tower was tiny with
// detached pink wing-like beams). Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

// a skeleton in the shape the clay model expects: parts { d (a line), f (a fill), plate }, cutouts are creases / pits
function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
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
// a disc as a closed path (an anchor dot or a round fill)
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

const RED = { c1: '#FF5B6E', tint: '#FFDCE1', shadow: '#6A0F2E', c2: '#FFF7EE', c3: '#FFD24A' }
const ROOF = 'M9.75 6.75L12 3.75L14.25 6.75Z'
const GALLERY = 'M9.25 9.75H14.75V11H9.25Z'
const TOWER = 'M10.1 11H13.9L15.25 20.75H8.75Z'
const LAMP = 'M10.5 6.75H13.5V9.75H10.5Z'
// slim beams, narrow at the lamp, wide out at sea
const BEAM_L = 'M9 8.25L2.75 6.25V10Z'
const BEAM_R = 'M15 8.25L21.25 6.25V10Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'lighthouse'
  const nodes = build(skeleton(name, [
    { d: disc(12, 17, 1), plate: 'K' },
    { d: disc(12, 5.5, 0.05), plate: 'K' },
    { f: ROOF, plate: 'K' }, { f: GALLERY, plate: 'K' }, { f: TOWER, plate: 'K' },
    // two cream bands round the tower
    { d: disc(12, 13.5, 0.05), f: 'M9.75 12.75H14.25L14.45 14.25H9.55Z', plate: 'A' },
    { d: disc(12, 17.25, 0.05), f: 'M9.2 16.5H14.8L15 18H9Z', plate: 'A' },
    { d: disc(12, 8.25, 0.2), f: LAMP, plate: 'S' },
    { d: disc(3.9, 8.1, 0.05), f: BEAM_L, plate: 'S' },
    { d: disc(20.1, 8.1, 0.05), f: BEAM_R, plate: 'S' },
  ]))
  return nodes.map(n => recolor(n, RED))
}
