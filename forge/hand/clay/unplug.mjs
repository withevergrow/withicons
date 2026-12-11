// forge/hand/clay/unplug.mjs — a cable pulled apart: a violet clay plug at the lower left with two pale prongs pointing
// up-right across a small gap at an orange cable socket at the upper right, each trailing its own cable of the same clay to a corner, and
// two candy sparks (wm-s) jumping out of the gap. The generated drawing was a muddled diagonal blob with tiny dots.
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


// a frame along the diagonal: u runs from the lower left (-) to the upper right (+), v across it
const S2 = Math.SQRT1_2
const P = (u, v) => [12 + (u + v) * S2, 12 + (v - u) * S2]
const box = (u0, u1, v0, v1, r) => rrect(u0, u1, v0, v1, r, P)
const line = (u0, v0, u1, v1) => `M${P(u0, v0).map(r2).join(' ')}L${P(u1, v1).map(r2).join(' ')}`

export default function render(icon) {
  const name = (icon && icon.name) || 'unplug'
  const plug = unionSets([box(-8.75, -1.5, -4.25, 4.25, 1.6), box(-10.5, -7, -2, 2, 0.8)])
  const sock = unionSets([box(2.5, 9, -4.25, 4.25, 1.6), box(7, 10.5, -2, 2, 0.8)])
  return clay(name, [
    { fills: [unionSets([tube(line(-2.5, -2, 0.9, -2), 1.45), tube(line(-2.5, 2, 0.9, 2), 1.45)])], roles: { c1: 'tint' }, cls: 'wm-k' },
    { fills: [unionSets([plug, tube(line(-10, 0, -12.9, 0), 2.2)])], cuts: [line(-6.75, -2, -6.75, 2)], cls: 'wm-k' },
    { fills: [unionSets([sock, tube(line(10, 0, 12.9, 0), 2.2)])], roles: { c1: 'c2', tint: 'c2' }, cls: 'wm-k' },
    {
      // sparks: short flat candy rays jumping out of the gap on both sides
      after: (out, col) => {
        for (const sg of [1, -1]) for (const [a, b] of [[[1.7, 5.4], [1.7, 7.9]], [[0.2, 5.6], [-0.9, 7.3]], [[3.2, 5.6], [4.3, 7.3]]]) {
          const d = 'M' + tf(...P(a[0], sg * a[1])).join(' ') + 'L' + tf(...P(b[0], sg * b[1])).join(' ')
          out.push(['path', { d, stroke: col('shadow'), 'stroke-opacity': 0.25, 'stroke-width': 1.25, 'stroke-linecap': 'round', class: 'wm-s' }])
          out.push(['path', { d, stroke: col('accent'), 'stroke-width': 0.95, 'stroke-linecap': 'round', class: 'wm-s' }])
        }
      },
    },
  ])
}
