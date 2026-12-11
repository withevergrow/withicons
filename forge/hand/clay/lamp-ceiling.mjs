// forge/hand/clay/lamp-ceiling.mjs: a clay pendant lamp: a small ceiling canopy, a slim cord, a wide violet dome
// shade with a socket cap, and a warm yellow bulb glowing out under its rim (the generated lamp read as a bell or a
// jellyfish with little feet). Same model and light as the generator (_clay-core.mjs).
import { parsePath, resample, distToPolyline, pointInRing } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

// a fill's own plate: tiny closed rings set just inside its edge (their tubes stay within the fill), so the fill keeps its
// exact outline and is claimed by its plate rather than by whichever line runs nearest
const R = { K: 1.33, A: 1.21, S: 1.21 }
function anchors(f, plate) {
  const r = R[plate], out = []
  for (const s of parsePath(f)) {
    if (!s.closed) continue
    for (const o of resample(s.pts, 0.6, true)) {
      for (const sg of [1, -1]) {
        const p = [o.p[0] - sg * o.t[1] * (r + 0.02), o.p[1] + sg * o.t[0] * (r + 0.02)]
        if (pointInRing(p, s.pts) && distToPolyline(p, s.pts, true) >= r) out.push(p)
      }
    }
  }
  return out.map(([x, y]) => { const a = Math.round(x * 100) / 100, b = Math.round(y * 100) / 100; return `M${a} ${b}h0.02v0.02h-0.02Z` }).join('')
}
// a skeleton in the shape the clay model expects: parts { d (a line), f (a fill), plate }, cutouts are creases / pits
function skeleton(name, parts, cuts = []) {
  const P = parts.map(p => (p.d || !p.f) ? p : { ...p, d: anchors(p.f, p.plate || 'K') }).filter(p => p.d)
  const paths = P.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  // fills carry evenly spaced ring points (straight edges too), so the plate vote samples the whole outline
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.closed ? resample(s.pts, 0.25, true).map(o => o.p) : s.pts)) } })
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
// a dot: a tiny closed ring the model strokes as a ball; a disc as a closed path
const dot = (x, y) => `M${x} ${y}h0.02v0.02h-0.02Z`
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const CANOPY = 'M8.5 3.75C8.5 2.5 9.75 1.75 12 1.75C14.25 1.75 15.5 2.5 15.5 3.75Z'
const CORD = 'M11.6 3.5H12.4V8.5H11.6Z'
const CAP = 'M10.25 9.25V8.25C10.25 7.6 11 7.25 12 7.25C13 7.25 13.75 7.6 13.75 8.25V9.25Z'
const SHADE = 'M3.75 16.25C3.75 11.5 7.5 8.5 12 8.5C16.5 8.5 20.25 11.5 20.25 16.25Z'
const BULB = disc(12, 17.75, 2.25)

export default function render(icon) {
  const name = (icon && icon.name) || 'lamp-ceiling'
  const nodes = build(skeleton(name, [
    { f: CANOPY, plate: 'K' },
    { f: CORD, plate: 'K' },
    { f: CAP, plate: 'K' },
    { f: SHADE, plate: 'K' },
    { f: BULB, plate: 'A' },
  ]))
  // a soft warm glow spreading out under the rim (behind everything, flickers with the bulb)
  const defs = nodes[0][0] === 'defs' ? nodes[0][2] : null
  if (defs) {
    const id = `wg-clay-${name}-${defs.length}`
    const [cx, cy] = tf(12, 18.25)
    defs.push(['radialGradient', { id, cx, cy, r: 6, gradientUnits: 'userSpaceOnUse' }, [
      ['stop', { offset: 0, 'stop-color': 'var(--with-clay-accent, #FFD84A)', 'stop-opacity': 0.75 }],
      ['stop', { offset: 0.45, 'stop-color': 'var(--with-clay-accent, #FFD84A)', 'stop-opacity': 0.3 }],
      ['stop', { offset: 1, 'stop-color': 'var(--with-clay-accent, #FFD84A)', 'stop-opacity': 0 }],
    ]])
    nodes.splice(1, 0, ['path', { d: ellD(cx, cy, 6, 3.6), fill: `url(#${id})`, class: 'wm-a' }])
  }
  return nodes.map(n => recolor(n, { c2: '#FFD24A', c3: '#FF9A2E' }))
}
