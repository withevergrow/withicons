// forge/hand/clay/caravan.mjs — a sky-blue clay caravan in side view: a long rounded trailer body with a recessed
// glass window at the front, a gold door pressed on at the back, a pressed waist stripe, one chunky gold wheel set in an
// arch cut clear of the body and a tow bar with a ball hitch. The generated caravan was a lumpy body with stray window,
// pillar and hitch blobs; here it is one clean trailer silhouette. Same model and light as the generator (_clay-core.mjs).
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

// natural fallbacks: the house sky clay (as car and bus), gold door and wheel
const SKY = { c1: '#4EA8FF', tint: '#DCEEFF', shadow: '#0E2D70', c2: '#FFC53D', c3: '#FF8B42' }
// the front (right) rounds down to the tow bar; the back (left) is squarer
const BODY = 'M4.4 5H14.6C18 5 20 7.8 20 11.2V15.2A1.8 1.8 0 0 1 18.2 17H3.8A1.8 1.8 0 0 1 2 15.2V7.4C2 6.1 3.1 5 4.4 5Z'
const WIN = [10.6, 7.6, 17.6, 11.4]
const WINDOW = `M${WIN[0] + 0.8} ${WIN[1]}H${WIN[2] - 0.8}A0.8 0.8 0 0 1 ${WIN[2]} ${WIN[1] + 0.8}V${WIN[3] - 0.8}A0.8 0.8 0 0 1 ${WIN[2] - 0.8} ${WIN[3]}H${WIN[0] + 0.8}A0.8 0.8 0 0 1 ${WIN[0]} ${WIN[3] - 0.8}V${WIN[1] + 0.8}A0.8 0.8 0 0 1 ${WIN[0] + 0.8} ${WIN[1]}Z`
const DOOR = 'M5.6 8H6.6A0.7 0.7 0 0 1 7.3 8.7V14.6H4.9V8.7A0.7 0.7 0 0 1 5.6 8Z'
const HITCH = 'M19.8 15.6L22 16.2'
const WX = 11.6, WY = 17.8
const ARCH = disc(WX, WY, 3.4)
const WHEEL = disc(WX, WY, 1.6)

export default function render(icon) {
  const name = (icon && icon.name) || 'caravan'
  const nodes = build(skeleton(name, [
    { d: BODY, plate: 'K', fill: true },
    { d: HITCH, plate: 'K' },
    { d: DOOR, plate: 'A', fill: true },
    { d: WHEEL, plate: 'A', fill: true },
  ], [WINDOW, ARCH]))
  if (!nodes) return nodes
  const out = nodes.map(n => recolor(n, SKY))
  const P = pts => 'M' + pts.map(p => tf(...p).join(' ')).join('L') + 'Z'
  // pale glass in the window recess, with a shine streak
  out.push(['path', { d: P([[WIN[0] + 0.4, WIN[1] + 0.4], [WIN[2] - 0.4, WIN[1] + 0.4], [WIN[2] - 0.4, WIN[3] - 0.4], [WIN[0] + 0.4, WIN[3] - 0.4]]), fill: `var(--with-clay-tint, ${SKY.tint})`, 'fill-opacity': 0.92, class: 'wm-k' }])
  out.push(['path', { d: P([[WIN[0] + 1.6, WIN[1] + 0.4], [WIN[0] + 2.8, WIN[1] + 0.4], [WIN[0] + 0.9, WIN[3] - 0.4], [WIN[0] + 0.4, WIN[3] - 0.4], [WIN[0] + 0.4, WIN[3] - 1.3]]), fill: 'var(--with-clay-shine, #FFFFFF)', 'fill-opacity': 0.75, class: 'wm-shine' }])
  // the door handle: a small dark knob
  const [hx, hy] = tf(6.6, 11.6)
  out.push(['path', { d: ellD(hx, hy, 0.38, 0.38), fill: `var(--with-clay-shadow, ${SKY.shadow})`, 'fill-opacity': 0.75, class: 'wm-a' }])
  // pale hubcap
  const [cx, cy] = tf(WX, WY)
  out.push(['path', { d: ellD(cx + 0.1, cy + 0.14, 0.86, 0.86), fill: `var(--with-clay-shadow, ${SKY.shadow})`, 'fill-opacity': 0.3, class: 'wm-a' }])
  out.push(['path', { d: ellD(cx, cy, 0.84, 0.84), fill: `var(--with-clay-tint, ${SKY.tint})`, class: 'wm-a' }])
  return out
}
