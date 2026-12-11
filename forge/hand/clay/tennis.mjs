// forge/hand/clay/tennis.mjs — a clay tennis racket and ball: an oval orange frame tilted along the diagonal with a pale
// string bed and a neat string grid, a slim throat and shaft running to a dark wrapped grip at the lower right, and a
// round optic-yellow ball with a white seam at the upper right. The generated racket was lumpy with a thick handle.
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


// fallbacks: optic-yellow ball (c1, as the palettes set it), orange frame (c2), pale strings (c3), dark grip (c4)
const FB = { c1: '#D9EC3A', tint: '#F6FCD0', c2: '#FF8B42', c3: '#FFF4E6', c4: '#6A5FB0', shadow: '#5A2A0A' }
const S2 = Math.SQRT1_2
const C = [8.9, 8.9], A = 6.5, B = 5.2
// head frame: u along the racket (towards the handle), v across
const P = (u, v) => [C[0] + (u - v) * S2, C[1] + (u + v) * S2]
const oval = (a, b) => Array.from({ length: 72 }, (_, i) => { const t = i / 72 * 2 * Math.PI; return P(a * Math.cos(t), b * Math.sin(t)) })
const seg = (p, q) => 'M' + tf(...p).join(' ') + 'L' + tf(...q).join(' ')

export default function render(icon) {
  const name = (icon && icon.name) || 'tennis'
  const ring = differenceSets(setOf([oval(A, B)]), setOf([oval(A - 1.5, B - 1.5)]))
  const shaft = unionSets([tube(`M${P(A - 0.6, -1.4).join(' ')}L${P(A + 2.4, 0).join(' ')}L${P(A - 0.6, 1.4).join(' ')}`, 1.3), tube(`M${P(A + 2, 0).join(' ')}L${P(A + 7, 0).join(' ')}`, 1.7)])
  const grip = tube(`M${P(A + 6.75, 0).join(' ')}L${P(A + 10.9, 0).join(' ')}`, 2.4)
  return clay(name, [
    // the string bed and its grid
    {
      fills: [setOf([oval(A - 1, B - 1)])], roles: { c1: 'c3', tint: 'c3' }, cls: 'wm-k',
      after: (out, col) => {
        const a = A - 1.4, b = B - 1.4
        for (let u = -4; u <= 4; u += 1.6) { const h = b * Math.sqrt(1 - (u * u) / (a * a)); out.push(['path', { d: seg(P(u, -h), P(u, h)), stroke: col('c2'), 'stroke-opacity': 0.55, 'stroke-width': 0.32, 'stroke-linecap': 'round', class: 'wm-k' }]) }
        for (let v = -3.2; v <= 3.2; v += 1.6) { const h = a * Math.sqrt(1 - (v * v) / (b * b)); out.push(['path', { d: seg(P(-h, v), P(h, v)), stroke: col('c2'), 'stroke-opacity': 0.55, 'stroke-width': 0.32, 'stroke-linecap': 'round', class: 'wm-k' }]) }
      },
    },
    { fills: [unionSets([ring, shaft])], roles: { c1: 'c2', tint: 'c2' }, cls: 'wm-k' },
    { fills: [grip], roles: { c1: 'c4', tint: 'c4' }, cls: 'wm-k' },
    {
      fills: [disc(18.75, 5.25, 2.9)], cls: 'wm-a',
      after: (out, col) => {
        const [x0, y0] = tf(16.6, 3.6), [x1, y1] = tf(17.4, 7.9), [cx, cy] = tf(20.4, 5.2)
        out.push(['path', { d: `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`, stroke: col('shine'), 'stroke-opacity': 0.95, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-a' }])
      },
    },
  ], FB)
}
