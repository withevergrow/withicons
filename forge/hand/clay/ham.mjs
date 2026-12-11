// forge/hand/clay/ham.mjs: a glazed clay ham leg: a plump roast drumstick shape, its wide end cut flat to show a pink
// face with a pale fat rim and marbling, tapering up to a cream bone with a double knuckle (the generated ham read as a
// bomb or a fruit). Same model and light as the generator (_clay-core.mjs); the cut face is drawn on top.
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
import { K } from '../../styles/_clay-model.mjs'
import { ellD } from '../../styles/_clay-core.mjs'

const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const GLAZE = { c1: '#E07A4E', tint: '#FFDCC4', shadow: '#55190A', c2: '#FFF3E2', c3: '#DCC3A0', c4: '#FF8FA3', accent: '#FFE2E6' }
const LEG = 'M4.75 19.25C2.25 16.75 2.5 12 6 8.75C8.5 6.5 11.75 6 14 7.25L16.75 10C17.75 12.5 17 15.5 14.75 17.75C11.5 21 7.25 21.75 4.75 19.25Z'
// the glazed band: a crease running round the leg below the bone
const BAND = 'M12.25 6.75C13.25 8.75 15 10.5 17.25 11.5'

export default function render(icon) {
  const name = (icon && icon.name) || 'ham'
  const nodes = build(skeleton(name, [
    { d: disc(10, 13, 1.5), f: LEG, plate: 'K' },
    { d: 'M15.5 8.5L17.9 6.1', plate: 'A' },
    { d: disc(18.6, 4.35, 0.2), f: disc(18.6, 4.35, 0.2), plate: 'A' },
    { d: disc(19.65, 5.4, 0.2), f: disc(19.65, 5.4, 0.2), plate: 'A' },
  ], [BAND]))
  // the cut face at the wide end: pink meat with a pale fat rim and two marbling streaks
  const [cx, cy] = tf(6, 17.5), s = K.SCALE
  nodes.push(
    ['path', { d: ellD(r2(cx + 0.2), r2(cy + 0.35), r2(3.4 * s), r2(2.5 * s), 45), fill: 'var(--with-clay-shadow, #55190A)', 'fill-opacity': 0.28, class: 'wm-k' }],
    ['path', { d: ellD(cx, cy, r2(3.4 * s), r2(2.5 * s), 45), fill: 'var(--with-clay-accent, #FFE2E6)', stroke: 'var(--with-clay-c4, #FF8FA3)', 'stroke-width': 0.3, class: 'wm-k' }],
    ['path', { d: ellD(r2(cx + 0.1), r2(cy + 0.1), r2(2.65 * s), r2(1.8 * s), 45), fill: 'var(--with-clay-c4, #FF8FA3)', class: 'wm-k' }],
    ['path', { d: `M${r2(cx - 1.3)} ${r2(cy - 0.2)}C${r2(cx - 0.6)} ${r2(cy - 0.4)} ${r2(cx - 0.2)} ${r2(cy + 0.4)} ${r2(cx + 0.6)} ${r2(cy + 0.3)}`, stroke: 'var(--with-clay-accent, #FFE2E6)', 'stroke-width': 0.4, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: `M${r2(cx - 0.2)} ${r2(cy - 1.2)}C${r2(cx + 0.2)} ${r2(cy - 0.9)} ${r2(cx + 0.9)} ${r2(cy - 1.1)} ${r2(cx + 1.2)} ${r2(cy - 0.6)}`, stroke: 'var(--with-clay-accent, #FFE2E6)', 'stroke-width': 0.35, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: `M${r2(cx - 1.9)} ${r2(cy + 0.3)}A${r2(2.3)} ${r2(1.6)} 45 0 1 ${r2(cx - 0.2)} ${r2(cy - 1.75)}`, stroke: 'var(--with-clay-shine, #FFFFFF)', 'stroke-width': 0.4, 'stroke-linecap': 'round', fill: 'none', 'stroke-opacity': 0.8, class: 'wm-shine' }],
  )
  return nodes.map(n => recolor(n, GLAZE))
}
