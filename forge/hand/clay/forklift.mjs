// forge/hand/clay/forklift.mjs — an orange clay forklift in side view, facing right: a heavy body with a tall cab and a
// recessed glass window, two chunky gold wheels with pale hubs set in arches cut clear of the body, and a violet mast with an L of forks
// carrying a pink candy crate. The generated forklift was a mass of blobs with no fork and merged wheels; here cab,
// wheels, mast, forks and load are each their own piece. Same model and light as the generator (_clay-core.mjs).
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

// natural fallbacks: the house orange clay (as truck and package), the mast and forks a deep violet, the crate pink
const FB = { c1: '#FF8B42', tint: '#FFE1C9', shadow: '#6B1E05', c2: '#5B4CE0', c3: '#FF5C97' }
// body: a low chassis with the cab rising at the back; the cab roof overhangs a little at the front
const BODY = 'M3.6 10.4H5V5.4A1 1 0 0 1 6 4.4H12.4A1 1 0 0 1 13.4 5.4V16.4H3.4A1 1 0 0 1 2.4 15.4V11.6A1.2 1.2 0 0 1 3.6 10.4Z'
const WINDOW = 'M6.8 6.4H11.6V10.4H6.8Z'
const WX = [5.2, 11.8], WY = 17.9
const ARCHES = WX.map(x => disc(x, WY, 2.8))
const WHEELS = WX.map(x => disc(x, WY, 1.15)).join('')
// mast and forks: one L, the forks running out low to the right
const MAST = 'M16 3.6V19.6H21.8'
// the crate sitting on the forks
const CRATE = 'M18.4 12.6H21V16.2H18.4Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'forklift'
  const nodes = build(skeleton(name, [
    { d: BODY, plate: 'K', fill: true },
    { d: MAST, plate: 'A' },
    { d: CRATE, plate: 'S', fill: true },
  ], [WINDOW, ...ARCHES]))
  if (!nodes) return nodes
  // the tyres: a second clay piece in gold (its own pass so the arches can cut the body without cutting them),
  // its gradients renumbered after the body's and its ground shadow dropped
  const tyres = build(skeleton(name, [{ d: WHEELS, plate: 'K', fill: true }])) || []
  const defs = nodes[0][0] === 'defs' ? nodes[0][2] : null
  const n0 = defs ? defs.length : 0
  const renum = n => JSON.parse(JSON.stringify(n).replace(/wg-clay-([a-z-]+)-(\d+)/g, (m, k, i) => `wg-clay-${k}-${+i + n0}`).replace(/--with-clay-c1, #[0-9A-Fa-f]+/g, '--with-clay-accent, #FFC53D'))
  for (const t of tyres) {
    if (t[0] === 'defs' || /wm-shadow/.test(t[1].class || '')) continue
    nodes.push(renum(t))
  }
  // only the gradients the tyres still use come along
  const used = JSON.stringify(nodes)
  if (defs && tyres[0] && tyres[0][0] === 'defs') for (const g of renum(tyres[0])[2]) if (used.includes(`#${g[1].id})`)) defs.push(g)
  const out = nodes.map(n => recolor(n, FB))
  const P = pts => 'M' + pts.map(p => tf(...p).join(' ')).join('L') + 'Z'
  out.push(['path', { d: P([[7.2, 6.8], [11.2, 6.8], [11.2, 10], [7.2, 10]]), fill: `var(--with-clay-tint, ${FB.tint})`, 'fill-opacity': 0.92, class: 'wm-k' }])
  out.push(['path', { d: P([[8.4, 6.8], [9.6, 6.8], [7.2, 9.2], [7.2, 8]]), fill: 'var(--with-clay-shine, #FFFFFF)', 'fill-opacity': 0.75, class: 'wm-shine' }])
  for (const x of WX) {
    const [cx, cy] = tf(x, WY)
    out.push(['path', { d: ellD(cx, cy, 0.6, 0.6), fill: `var(--with-clay-tint, ${FB.tint})`, 'fill-opacity': 0.85, class: 'wm-k' }])
  }
  return out
}
