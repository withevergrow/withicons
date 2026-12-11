// forge/hand/clay/paste.mjs — paste in clay, matching the clipboard family: a violet clipboard with an orange clip on top
// (the nodding part, wm-a) and a cream sheet laid over its lower right with two pressed text lines, set apart from the
// board by a clear gap. The generated drawing was overlapping purple blocks with orange tags.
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


// fallbacks: cream sheet (c2), orange clip (c3), as the clipboard family paints them
const FB = { c2: '#FFF5E8', c3: '#FFB257' }
const SHEET = [10.75, 21.25, 10.25, 22, 1.6]

export default function render(icon) {
  const name = (icon && icon.name) || 'paste'
  const sheet = rrect(...SHEET)
  const gap = rrect(SHEET[0] - 1.2, SHEET[1] + 1.2, SHEET[2] - 1.2, SHEET[3] + 1.2, SHEET[4] + 1.2)
  const board = differenceSets(rrect(2.75, 16.75, 3.75, 21.25, 2.2), gap)
  return clay(name, [
    { fills: [board], cls: 'wm-k' },
    { fills: [rrect(6.25, 13.25, 1.75, 6, 1.3)], cuts: ['M8.5 3.9H11'], roles: { c1: 'c3', tint: 'c3' }, cls: 'wm-a' },
    { fills: [sheet], cuts: ['M13.5 14H18.5', 'M13.5 16.75H18.5', 'M13.5 19.5H16.25'], roles: { c1: 'c2', tint: 'c2' }, cls: 'wm-k' },
  ], FB)
}
