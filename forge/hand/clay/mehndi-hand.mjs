// forge/hand/clay/mehndi-hand.mjs — a clay mehndi hand: an open warm-skin palm facing us, four fingers spread a little and
// a thumb out to the side, painted in deep henna with a mandala on the palm (a ring of petals round a dot), henna-dipped
// fingertips with a fine band under each, and dots on the thumb. The generated hand was a pink glove with a yellow blob; the skin
// hand with fine henna reads as mehndi at 24px.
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


// skin (c1 / tint / shadow), henna (c3)
const FB = { c1: '#F4C29B', tint: '#FFE6D3', shadow: '#5E2E1C', c3: '#B34A1E' }
const FINGERS = [[7.75, 12, 5.6], [10.7, 11.5, 3.5], [13.65, 11.5, 4.1], [16.5, 12.4, 6.4]]
const PALM = 'M6.55 11H17.75V16.3C17.75 19.4 15.6 21.6 12.4 21.6C9.2 21.6 6.55 19.6 6.55 16.6Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'mehndi-hand'
  const hand = unionSets([area(PALM), ...FINGERS.map(([x, y0, y1]) => tube(`M${x} ${y0}V${y1}`, 2.45)), tube('M7.2 17L3.9 12.6', 2.5)])
  const cuts = ['M9.2 11.4V8.4', 'M12.15 11.2V7.6', 'M15.1 11.4V8.6']
  return clay(name, [
    { fills: [hand], cuts, cls: 'wm-k' },
    {
      after: (out, col) => {
        const S = K.SCALE, ink = { fill: 'none', stroke: col('c3'), 'stroke-linecap': 'round', class: 'wm-a' }
        const C = tf(12.2, 16.1)
        // the mandala: a ring, eight petals round it and a centre dot
        out.push(['path', { d: ellD(C[0], C[1], 1.45 * S, 1.45 * S), ...ink, 'stroke-width': 0.4 }])
        for (let i = 0; i < 8; i++) {
          const t = i * Math.PI / 4, p = tf(12.2 + 2.45 * Math.cos(t), 16.1 + 2.45 * Math.sin(t))
          out.push(['path', { d: ellD(p[0], p[1], 0.62 * S, 0.3 * S, r2(i * 45)), fill: col('c3'), class: 'wm-a' }])
        }
        out.push(['path', { d: ellD(C[0], C[1], 0.6 * S, 0.6 * S), fill: col('c3'), class: 'wm-a' }])
        // henna-dipped fingertips: each tip capped in henna, a fine band under it
        const W = 1.22
        const caps = FINGERS.map(([x, , y1]) => { const a = tf(x - W, y1 + 0.9), b = tf(x + W, y1 + 0.9); return `M${a.join(' ')}V${r2(tf(0, y1)[1])}A${r2(W * S)} ${r2(W * S)} 0 0 1 ${b[0]} ${r2(tf(0, y1)[1])}V${b[1]}Q${tf(x, y1 + 1.3).join(' ')} ${a.join(' ')}Z` }).join('')
        out.push(['path', { d: caps, fill: col('c3'), class: 'wm-a' }])
        const bands = FINGERS.map(([x, , y1]) => `M${tf(x - 0.75, y1 + 2.1).join(' ')}Q${tf(x, y1 + 2.5).join(' ')} ${tf(x + 0.75, y1 + 2.1).join(' ')}`).join('')
        out.push(['path', { d: bands, ...ink, 'stroke-width': 0.38 }])
        // the thumb: a dipped tip and a vine of dots
        const tt = tf(3.9, 12.6)
        out.push(['path', { d: ellD(tt[0], tt[1], 1.2 * S, 1.2 * S), fill: col('c3'), class: 'wm-a' }])
        out.push(['path', { d: [[5.3, 14.4], [6.1, 15.5]].map(([x, y]) => `M${tf(x, y).join(' ')}L${tf(x + 0.01, y).join(' ')}`).join(''), ...ink, 'stroke-width': 0.6 }])
      },
    },
  ], FB)
}
