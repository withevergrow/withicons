// forge/hand/clay/megaphone-off.mjs — a violet clay megaphone facing right (a small back cap, a clean flaring cone,
// an orange handle underneath) crossed by one pink candy slash from top left to bottom right. The generated drawing was a
// mushy cone with fragments of handle round the slash; here the megaphone is drawn whole first, sized so the slash's moat
// leaves two clean halves. Same model and light as the generator (_clay-core.mjs).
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

// one mass: the back cap and the cone flaring to a wide mouth
const BODY = 'M3.4 9.2H7L17.2 4.4Q19.6 3.4 19.6 5.8V16.2Q19.6 18.6 17.2 17.6L7 12.8H3.4A0.8 0.8 0 0 1 2.6 12V10A0.8 0.8 0 0 1 3.4 9.2Z'
const HANDLE = 'M8.4 14.2V18.6'
const SLASH = 'M3.2 3.2L20.8 20.8'

export default function render(icon) {
  const name = (icon && icon.name) || 'megaphone-off'
  return build(skeleton(name, [
    { d: BODY, plate: 'K', fill: true },
    { d: HANDLE, plate: 'A' },
    { d: SLASH, plate: 'S' },
  ]))
}
