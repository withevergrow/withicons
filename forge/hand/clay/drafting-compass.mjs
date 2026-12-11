// forge/hand/clay/drafting-compass.mjs — a violet clay drafting compass: a round pivot head with a dark pin and a
// small orange knob on top, two thick legs that taper apart, a dark steel needle at the foot of the left leg and an
// orange pencil with a graphite point on the right. The generated compass had thin legs and a tiny wedge that vanished
// at 24px; here the legs carry the clay weight and both tips read. Same model and light as _clay-core.mjs.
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

const HEAD = disc(12, 6.2, 2.3)
const PIN = disc(12, 6.2, 0.6)
const KNOB = 'M12 2V2.6'
// legs: from under the head out to the tips, wide at the top, narrowing down
const LEG_L = 'M10.4 8.4L11.6 9.2L7.4 17.6L6.6 17.2Z'
const LEG_R = 'M13.6 8.4L12.4 9.2L16.4 17L17.2 16.6Z'
// the pencil on the right leg
const PENCIL = 'M16.9 17.4L18.7 20.2'

export default function render(icon) {
  const name = (icon && icon.name) || 'drafting-compass'
  const nodes = build(skeleton(name, [
    { d: HEAD, plate: 'K', fill: true },
    { d: LEG_L, plate: 'K', fill: true },
    { d: LEG_R, plate: 'K', fill: true },
    { d: KNOB, plate: 'A' },
    { d: PENCIL, plate: 'A' },
  ], [PIN]))
  if (!nodes) return nodes
  const ink = 'var(--with-clay-ink, #2A1D5C)'
  const round = { fill: 'none', 'stroke-linecap': 'round', class: 'wm-k' }
  // the needle: a fine steel spike under the left leg, with a lit edge
  const [a, b] = [tf(6.6, 19.2), tf(6.1, 21.4)]
  nodes.push(['path', { d: `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, stroke: ink, 'stroke-width': 0.85, ...round }])
  // a pale steel core so the needle also reads on a dark ground
  nodes.push(['path', { d: `M${a[0]} ${a[1]}L${r2(b[0] + (a[0] - b[0]) * 0.25)} ${r2(b[1] + (a[1] - b[1]) * 0.25)}`, stroke: 'var(--with-clay-tint, #E3DEFF)', 'stroke-width': 0.35, ...round, class: 'wm-shine' }])
  // the pencil's graphite point
  const [p, q] = [tf(18.9, 20.6), tf(19.4, 21.5)]
  nodes.push(['path', { d: `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`, stroke: ink, 'stroke-width': 0.9, ...round }])
  nodes.push(['path', { d: `M${p[0]} ${p[1]}L${r2((p[0] + q[0]) / 2)} ${r2((p[1] + q[1]) / 2)}`, stroke: 'var(--with-clay-tint, #E3DEFF)', 'stroke-opacity': 0.6, 'stroke-width': 0.3, ...round, class: 'wm-shine' }])
  return nodes
}
