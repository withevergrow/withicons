// forge/hand/clay/pichkari.mjs — a Holi pichkari in clay: a red cylinder barrel tilted up to the right with two gold
// bands, a gold nozzle tapering out of its front, a gold plunger rod with a T-handle out of its back, and a blue jet of
// water arcing out of the nozzle into drops (the jet is the flickering part, wm-s). The generated drawing read as a
// syringe or a candy, with no clear plunger.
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


// fallbacks: red barrel (c1), gold fittings (c2), blue water (c4)
const FB = { c4: '#4EA8FF' }
const O = [10.5, 13.75], A = -25 * Math.PI / 180
const D = [Math.cos(A), Math.sin(A)], N = [-Math.sin(A), Math.cos(A)]
const P = (u, v) => [O[0] + u * D[0] + v * N[0], O[1] + u * D[1] + v * N[1]]
const box = (u0, u1, v0, v1, r) => rrect(u0, u1, v0, v1, r, P)
const quad = pts => setOf([pts.map(([u, v]) => P(u, v))])

export default function render(icon) {
  const name = (icon && icon.name) || 'pichkari'
  const s = K.SCALE
  const fittings = unionSets([
    box(-9.5, -4, -0.75, 0.75, 0.7),            // plunger rod
    box(-10.25, -8.75, -3.4, 3.4, 0.75),        // T-handle
    quad([[3.5, -1.9], [7.6, -0.7], [7.6, 0.7], [3.5, 1.9]]), // nozzle
    disc(...P(7.6, 0), 0.7),
  ])
  const bands = unionSets([box(-5.4, -4.1, -3.55, 3.55, 0.65), box(2.4, 3.7, -3.55, 3.55, 0.65)])
  return clay(name, [
    { fills: [fittings], roles: { c1: 'c2', tint: 'c2' }, cls: 'wm-k' },
    { fills: [box(-5.25, 3.6, -3.1, 3.1, 1.5)], cls: 'wm-k' },
    { fills: [bands], roles: { c1: 'c2', tint: 'c2' }, cls: 'wm-k' },
    {
      after: (out, col) => {
        // the jet: a stream arcing up out of the nozzle and falling into drops
        const [x0, y0] = tf(...P(8.4, 0)), [cx, cy] = tf(21.9, 4.25), [x1, y1] = tf(22.9, 11)
        const jet = `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`
        out.push(['path', { d: jet, stroke: col('shadow'), 'stroke-opacity': 0.18, 'stroke-width': 1.6, 'stroke-linecap': 'round', fill: 'none', class: 'wm-s' }])
        out.push(['path', { d: jet, stroke: col('c4'), 'stroke-width': 1.25, 'stroke-linecap': 'round', fill: 'none', class: 'wm-s' }])
        out.push(['path', { d: jet, stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.3, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }])
        for (const [x, y, r] of [[22.75, 14, 0.85], [20.75, 15.5, 0.6]]) {
          const [dx, dy] = tf(x, y)
          out.push(['path', { d: ellD(dx, dy, r * s, r * s * 1.15), fill: col('c4'), class: 'wm-s' }])
          out.push(['path', { d: ellD(dx - 0.15, dy - 0.2, r * s * 0.3, r * s * 0.22, -40), fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }])
        }
      },
    },
  ], FB)
}
