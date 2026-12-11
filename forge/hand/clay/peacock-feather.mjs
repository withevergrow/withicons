// forge/hand/clay/peacock-feather.mjs — a clay peacock feather: a long green vane swelling towards its rounded tip and
// leaning up to the right, split into loose barbs at its base, with the eye near the tip (a gold ring round a teal ring
// round a deep blue heart, the twinkling part, wm-a), and a pale curved quill out of the base. The generated feather was a
// green teardrop with a yellow ball on a stem and read as a lollipop.
import { parsePath, circle, ribbon } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, intersectSets, roundStrokeSet } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { colorsFor } from '../../styles/_clay-color.mjs'
import { K } from '../../styles/_clay-model.mjs'

// ---- clay in layers: each layer is one material built by the generator's own model and light (_clay-core build),
// recoloured by role (palettes still set every role), stacked back to front under one ground shadow
const r2 = n => Math.round(n * 100) / 100
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const T = d => d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (m, a, b) => tf(+a, +b).join(' '))
const area = d => setOf(parsePath(d).map(s => s.pts))
const tube = (d, w) => unionSets(parsePath(d).map(s => roundStrokeSet(s.pts, w, s.closed)))
const disc = (x, y, r) => setOf([circle(x, y, r, 0.2)])
// a rounded rectangle as a smooth sampled ring (map: frame -> page)
function rrect(x0, x1, y0, y1, r, map = (x, y) => [x, y]) {
  const out = [], c = [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180], [x1 - r, y0 + r, 270]]
  for (const [cx, cy, a0] of c) for (let k = 0; k <= 8; k++) { const a = (a0 + k * 90 / 8) * Math.PI / 180; out.push(map(cx + r * Math.cos(a), cy + r * Math.sin(a))) }
  return setOf([out])
}
function skeleton(name, fills, lines = [], cuts = []) {
  return {
    name, paths: [],
    lines: lines.flatMap(d => parsePath(d).map(s => ({ pts: s.pts, closed: s.closed, plate: 'K' }))).map((l, i) => ({ ...l, pathId: 'p' + i })),
    fills: fills.filter(s => s && s.length).map(set => ({ set })),
    cutouts: cuts.map(d => ({ subs: parsePath(d) })),
  }
}
function paint(n, fn) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? fn(a[k]) : a[k]
  return kids ? [tag, b, kids.map(c => paint(c, fn))] : [tag, b]
}
// layers: [{ fills, lines, cuts, roles: { c1: 'c2', tint: 'c2' } }], FB: fallback hex per role
function clay(name, layers, FB = {}) {
  const P = { ...colorsFor({ name }).P, ...FB }
  const col = r => `var(--with-clay-${r}, ${P[r]})`
  const fix = s => s.replace(/var\(--with-clay-([a-z0-9]+), #[0-9A-Fa-f]+\)/g, (m, r) => `var(--with-clay-${r}, ${P[r]})`)
  const grads = [], out = []
  let gid = 0
  const take = (nodes, keep, roles = {}) => {
    if (!nodes) return
    const [defs, ...rest] = nodes[0][0] === 'defs' ? nodes : [['defs', {}, []], ...nodes]
    const kept = rest.filter(keep)
    const used = new Set(kept.flatMap(nd => Object.values(nd[1]).join(' ').match(/wg-clay-[a-z0-9-]+?-\d+(?=\))/g) || []))
    const map = {}
    for (const g of defs[2]) if (used.has(g[1].id)) { map[g[1].id] = `wg-clay-${name}-${gid++}`; grads.push(g) }
    const re = s => fix(s.replace(/wg-clay-[a-z0-9-]+?-\d+(?=[)"]|$)/g, m => map[m] || m)
      .replace(/var\(--with-clay-([a-z0-9]+),/g, (m, r) => `var(--with-clay-${roles[r] || r},`))
    for (let i = grads.length - Object.keys(map).length; i < grads.length; i++) grads[i] = paint(grads[i], re)
    for (const nd of kept) out.push(paint(nd, re))
  }
  // one ground shadow under the whole silhouette
  take(build(skeleton(name, [unionSets(layers.flatMap(l => [...(l.fills || []), ...(l.lines || []).map(d => tube(d, 3))]))])), nd => /wm-shadow/.test(nd[1].class || ''))
  for (const L of layers) {
    const n0 = out.length
    if (L.fills || L.lines)     take(build(skeleton(name, L.fills || [], L.lines || [], L.cuts || [])), nd => !/wm-shadow/.test(nd[1].class || ''), L.roles)
    if (L.cls) for (let i = n0; i < out.length; i++) if (out[i][1].class !== 'wm-shine') out[i][1].class = L.cls
    if (L.after) L.after(out, col)
  }
  return [['defs', {}, grads], ...out]
}


// fallbacks: green vane (c1), teal eye ring (c2), deep blue heart (c3), gold eye rim (c4), cream quill (accent)
const FB = { c2: '#22C3C9', c3: '#24308F', c4: '#FFC53D', accent: '#FFF1D6' }
const B = [5.25, 18.5], L = 20.25, S2 = Math.SQRT1_2
const P = (u, v) => [B[0] + (u + v) * S2, B[1] + (v - u) * S2]
const w = t => 5.3 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.8)
const vane = () => {
  const n = 60, up = [], lo = []
  for (let i = 0; i <= n; i++) { const t = i / n; up.push(P(t * L, w(t))); lo.push(P(t * L, -w(t))) }
  return setOf([[...up, ...lo.reverse()]])
}
// loose barbs: narrow wedges cut in from the lower edges
const wedge = (u, side) => setOf([[P(u - 0.5, side * 6), P(u + 1.5, side * 6), P(u + 2.5, side * 1)]])
const EYE = [14.3, 0]

export default function render(icon) {
  const name = (icon && icon.name) || 'peacock-feather'
  const s = K.SCALE
  const body = differenceSets(vane(), unionSets([wedge(2.4, 1), wedge(4, -1), wedge(6.3, 1)]))
  const [ex, ey] = P(...EYE)
  const eye = setOf([Array.from({ length: 60 }, (_, i) => { const t = i / 60 * 2 * Math.PI; return P(EYE[0] + 3.75 * Math.cos(t), 3.1 * Math.sin(t)) })])
  return clay(name, [
    { fills: [tube(`M${P(-4.25, -0.9).join(' ')}Q${P(-1.5, 0.1).join(' ')} ${P(3, 0).join(' ')}`, 1.2)], roles: { c1: 'accent', tint: 'accent' }, cls: 'wm-k' },
    { fills: [body], cuts: [`M${P(1.5, 0).join(' ')}L${P(10, 0).join(' ')}`], cls: 'wm-k' },
    {
      fills: [eye], roles: { c1: 'c4', tint: 'c4' }, cls: 'wm-a',
      after: (out, col) => {
        const [cx, cy] = tf(ex - 0.15, ey + 0.1)
        out.push(['path', { d: ellD(cx, cy, 2.7 * s, 2.15 * s, -45), fill: col('c2'), class: 'wm-a' }])
        out.push(['path', { d: ellD(cx + 0.05, cy + 0.05, 1.5 * s, 1.15 * s, -45), fill: col('c3'), class: 'wm-a' }])
        out.push(['path', { d: ellD(cx - 0.35, cy - 0.3, 0.42, 0.26, -40), fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }])
      },
    },
  ], FB)
}
