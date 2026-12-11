// forge/hand/clay/sleigh.mjs — a clay Santa sleigh in profile facing right: a red body with a tall rounded seat back, a
// gold cushion on the seat and a gold stripe along its side, its front sweeping up into a curled gold scroll, riding on
// two gold struts and one long gold runner that curls up at the front. The generated sleigh was a lumpy yellow shape that
// read as a shoe; the seat back, scroll and runner say sleigh.
import { parsePath, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'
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
const poly = pts => setOf([pts])
const ring = (cx, cy, rx, ry = rx, rot = 0, n = 48) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI, c = Math.cos(rot), s = Math.sin(rot), x = rx * Math.cos(t), y = ry * Math.sin(t); return [cx + x * c - y * s, cy + x * s + y * c] })
// a pointed leaf / petal from base a to tip b, half-width w at its widest (bulge 0..1 along the axis)
function leaf(a, b, w, bulge = 0.42, n = 24) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], v = [-u[1], u[0]]
  const half = t => w * Math.pow(Math.sin(Math.PI * Math.pow(t, Math.log(0.5) / Math.log(bulge))), 0.85)
  const side = s => Array.from({ length: n + 1 }, (_, i) => { const t = s > 0 ? i / n : 1 - i / n, h = half(t) * s; return [a[0] + u[0] * L * t + v[0] * h, a[1] + u[1] * L * t + v[1] * h] })
  return setOf([[...side(1), ...side(-1).slice(1, -1)]])
}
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
// layers: [{ fills, lines, cuts, roles: { c1: 'c2', tint: 'c2' }, cls, after(out, col) }], FB: fallback hex per role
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
    if (L.fills || L.lines) take(build(skeleton(name, L.fills || [], L.lines || [], L.cuts || [])), nd => !/wm-shadow/.test(nd[1].class || ''), L.roles)
    if (L.cls) for (let i = n0; i < out.length; i++) if (out[i][1].class !== 'wm-shine') out[i][1].class = L.cls
    if (L.after) L.after(out, col)
  }
  return [['defs', {}, grads], ...out]
}
// a small candy ball laid on (a bead, a dot): soft shade under it, the ball, a glint
function ball(out, col, x, y, r, role, cls = 'wm-k') {
  const [bx, by] = tf(x, y), s = r * K.SCALE
  out.push(['path', { d: ellD(bx + 0.08, by + 0.16, s, s), fill: col('shadow'), 'fill-opacity': 0.28, class: cls }])
  out.push(['path', { d: ellD(bx, by, s, s), fill: col(role), class: cls }])
  if (s > 0.45) out.push(['path', { d: ellD(bx - s * 0.32, by - s * 0.36, s * 0.32, s * 0.2, -40), fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }])
}
// a set (skeleton coords) as drawing path data
const setD = set => set.map(r => 'M' + r.map(p => tf(p[0], p[1]).join(' ')).join('L') + 'Z').join('')


// red body (c1), gold runner, scroll, stripe and cushion (c2)
const FB = { c1: '#E8434F', tint: '#FF8C96', shadow: '#5A0F22', c2: '#FFC53D', accent: '#FFE07A' }
const BODY = 'M3 7C3 5.6 4 4.75 5.25 4.75C6.5 4.75 7.5 5.6 7.5 7V10.5H15C16.6 10.5 17.6 9.6 18.2 8.3L20.6 9.4C20.2 13.4 17.6 16.25 13.8 16.25H5C3.9 16.25 3 15.4 3 14.3Z'
const RUNNER = 'M2.25 19.5H17.5C19.9 19.5 21.5 18.1 21.5 16.4C21.5 15.2 20.6 14.5 19.6 14.9'

export default function render(icon) {
  const name = (icon && icon.name) || 'sleigh'
  const gold = { c1: 'c2', tint: 'accent' }
  return clay(name, [
    { fills: [unionSets([tube(RUNNER, 1.5), tube('M6.5 16V19.5M14.5 16V19.5', 1.3)])], roles: gold, cls: 'wm-k' },
    { fills: [area(BODY)], cls: 'wm-k' },
    { fills: [unionSets([rrect(7.25, 15, 8.9, 10.9, 1), tube('M18.6 8.7C18.4 6.9 19.8 5.8 21.1 6.4C22.1 6.9 22 8.3 21 8.5', 1.5), rrect(4.5, 16.2, 12.6, 13.9, 0.65)])], roles: gold, cls: 'wm-k' },
  ], FB)
}
