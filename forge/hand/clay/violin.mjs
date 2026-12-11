// forge/hand/clay/violin.mjs: a warm wooden clay violin: a big figure-8 body with two f-hole creases, a dark
// fingerboard running up into the neck and a round scroll, and a pale bow laid across it on the diagonal (the generated
// violin was a slim violet body with an orange stick, cramped at 24px). Same model and light as _clay-core.mjs.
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

const WOOD = { c1: '#D9843A', tint: '#FCE0BD', shadow: '#4A1E06', c2: '#3E2A24', c3: '#1F1310', ink: '#2A1208' }
const BODY = 'M12 9.25C15 9.25 16.75 10.5 16.75 12.5C16.75 14 15.25 14.5 15.25 15.75C15.25 16.75 17.75 17.25 17.75 19.5C17.75 21.5 15.5 22.25 12 22.25C8.5 22.25 6.25 21.5 6.25 19.5C6.25 17.25 8.75 16.75 8.75 15.75C8.75 14.5 7.25 14 7.25 12.5C7.25 10.5 9 9.25 12 9.25Z'
const NECK = 'M11 4.25H13V10.5H11Z'
const BOARD = 'M10.88 9.5H13.13V17C13.13 17.6 12.6 18 12 18C11.4 18 10.88 17.6 10.88 17Z'
// the bow: a slim stick from the frog (lower left) to the tip (upper right)
const BOW = 'M3.99 19.88L20.99 8.88L20.51 8.12L3.51 19.12Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'violin'
  const nodes = build(skeleton(name, [
    { d: disc(12, 20, 0.6), plate: 'K' },
    { d: disc(12, 11.5, 0.4), plate: 'K' },
    { f: BODY, plate: 'K' },
    { d: disc(12, 5.25, 0.05), f: NECK, plate: 'A' },
    { d: disc(12, 3.25, 0.2), f: disc(12, 3.25, 1.6), plate: 'A' },
    { d: disc(12, 14.5, 0.01), f: BOARD, plate: 'A' },
    { d: disc(5, 18.5, 0.01), f: BOW, plate: 'S' },
  ], ['M9.25 16.25C9.75 17 9.25 17.75 9.5 18.75', 'M14.75 16.25C14.25 17 14.75 17.75 14.5 18.75']))
  return nodes.map(n => recolor(n, { ...WOOD, c3: '#F6E7CF' }))
}
