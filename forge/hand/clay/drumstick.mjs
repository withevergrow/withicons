// forge/hand/clay/drumstick.mjs — a roast chicken drumstick in clay: a plump golden-brown meat knob, round at the top
// right and tapering down to the left into a short cream bone with a double knuckle at its end. The generated drawing
// gave a violet oval on a little orange stick, so it read as a lollipop or a balloon; here the meat is roast-coloured
// and the bone end is the unmistakable two-knob joint. Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
// roast fallbacks for the roles (palettes still set the roles): golden-brown meat, cream bone
const ROAST = { c1: '#D98A2B', tint: '#FCE3B8', shadow: '#5A2A08', c2: '#FBF1E1', c3: '#DCC3A0' }
function recolor(n) {
  if (!Array.isArray(n)) return
  if (typeof n[0] !== 'string') { n.forEach(recolor); return }
  const a = n[1] || {}
  for (const k in a) if (typeof a[k] === 'string') a[k] = a[k].replace(/var\(--with-clay-(c1|c2|c3|tint|shadow), #[0-9A-Fa-f]+\)/g, (m, r) => `var(--with-clay-${r}, ${ROAST[r]})`)
  if (Array.isArray(n[2])) n[2].forEach(recolor)
}

// the meat: a round knob tapering to a neck at the lower left
const MEAT = 'M9 15.25C7.25 11.75 8.25 6.75 12 4.75C15.75 2.75 20.5 4.5 20.75 8.75C21 13 16.5 15.75 12 16.75C10.75 17 9.6 16.4 9 15.25Z'
const MEAT_CORE = disc(14.5, 9.5, 1.2)
// the bone: a shaft out of the neck and a double knuckle across its end
const BONE = 'M10.25 14.75L5.25 19.75'
const KNUCKLES = [[5.75, 20.65], [4.35, 19.25]]

export default function render(icon) {
  const name = (icon && icon.name) || 'drumstick'
  const nodes = build(skeleton(name, [
    { d: MEAT_CORE, f: MEAT, plate: 'K' },
    { d: BONE, plate: 'A' },
    ...KNUCKLES.map(([x, y]) => ({ d: disc(x, y, 0.25), f: disc(x, y, 0.25), plate: 'A' })),
  ]))
  recolor(nodes)
  return nodes
}
