// forge/hand/clay/jingle-bells.mjs — clay jingle bells: two round gold sleigh bells side by side, each with a ridge round
// its middle, a dark slit with round ends at its foot and a small loop on top, hung on two red ribbon tails from a
// plump red bow. The generated bells were two red blobs fused under a violet bow; separate gold bells on a red bow read
// as jingle bells at 16px.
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


// red bow and ribbon (c1), gold bells (c2, accent lights them)
const FB = { c2: '#FFC53D', accent: '#FFF0B0', c4: '#B8740F' }
const BOW_L = 'M12 6.2C10.6 4.3 8.6 3 7.2 3.6C6 4.2 6.2 6.4 7.4 7.4C8.6 8.4 10.6 7.9 12 6.2Z'
const BOW_R = 'M12 6.2C13.4 4.3 15.4 3 16.8 3.6C18 4.2 17.8 6.4 16.6 7.4C15.4 8.4 13.4 7.9 12 6.2Z'
const slot = (x, y) => `M${x - 2.1} ${y - 0.45}H${x + 2.1}A0.45 0.45 0 0 1 ${x + 2.1} ${y + 0.45}H${x - 2.1}A0.45 0.45 0 0 1 ${x - 2.1} ${y - 0.45}Z`
const BELLS = [[7.4, 15.9], [16.6, 15.9]]

export default function render(icon) {
  const name = (icon && icon.name) || 'jingle-bells'
  const R = 4.25
  return clay(name, [
    { fills: [unionSets([tube('M12 6.6L8.2 11.4M12 6.6L15.8 11.4', 1.5)])], cls: 'wm-k' },
    ...BELLS.map(([x, y]) => ({
      fills: [unionSets([disc(x, y, R), tube(`M${x - 0.9} ${y - R + 0.2}A0.95 0.95 0 1 1 ${x + 0.9} ${y - R + 0.2}`, 0.85)])],
      roles: { c1: 'c2', tint: 'accent', shadow: 'c4' }, cuts: [slot(x, y + 1.9), `M${x - R + 0.5} ${y - 0.5}Q${x} ${y + 0.6} ${x + R - 0.5} ${y - 0.5}`], cls: 'wm-a',
    })),
    { fills: [unionSets([area(BOW_L), area(BOW_R)])], cls: 'wm-k' },
    { after: (out, col) => ball(out, col, 12, 6.3, 1.25, 'c1') },
  ], FB)
}
