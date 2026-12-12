// forge/hand/clay/thandai.mjs — a tall clay tumbler of thandai: a tapering glass full to the brim with milky saffron
// cream, its frothy pale surface scattered with green pistachio slivers and orange saffron threads (the floating garnish,
// wm-a), and a striped straw leaning out at the back. The generated drawing was an orange mug with a face-like band.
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


// fallbacks: saffron cream (c1), pistachio (c2), saffron (c3)
const FB = { c1: '#F6D39A', tint: '#FFF5E2', shadow: '#7A4210', c2: '#86C04A', c3: '#FF7A1A' }
const GLASS = 'M4.05 6.75A0.9 0.9 0 0 1 4.6 5.4A7.6 1.75 0 0 1 19.4 5.4A0.9 0.9 0 0 1 19.95 6.75L18.1 20.4A1.75 1.75 0 0 1 16.35 22H7.65A1.75 1.75 0 0 1 5.9 20.4Z'
const STRAW = 'M14.25 6L17.75 0.9'

export default function render(icon) {
  const name = (icon && icon.name) || 'thandai'
  const s = K.SCALE
  return clay(name, [
    {
      fills: [tube(STRAW, 1.8)], roles: { c1: 'c3', tint: 'c3' }, cls: 'wm-k',
      after: (out, col) => {
        // two pale bands round the straw
        for (const t of [0.35, 0.72]) {
          const x = 14.25 + 3.5 * t, y = 6 - 5.1 * t
          out.push(['path', { d: 'M' + tf(x - 0.62, y - 0.43).join(' ') + 'L' + tf(x + 0.62, y + 0.43).join(' '), stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.5, class: 'wm-k' }])
        }
      },
    },
    {
      fills: [area(GLASS)], cuts: ['M6.9 9.75V17.5'], cls: 'wm-k',
      after: (out, col) => {
        // the frothy surface: a pale oval at the brim
        const [cx, cy] = tf(12, 6.1)
        out.push(['path', { d: ellD(cx, cy + 0.12, 7.1 * s, 1.45 * s), fill: col('shadow'), 'fill-opacity': 0.16, class: 'wm-k' }])
        out.push(['path', { d: ellD(cx, cy, 6.95 * s, 1.35 * s), fill: col('tint'), class: 'wm-k' }])
        // garnish floating on it: pistachio slivers and saffron threads
        for (const [x, y, rot] of [[8.9, 6.1, -20], [13.2, 6.65, 25], [15.6, 5.65, -10]]) {
          const [gx, gy] = tf(x, y)
          out.push(['path', { d: ellD(gx, gy, 0.95 * s, 0.42 * s, rot), fill: col('c2'), class: 'wm-a' }])
          out.push(['path', { d: ellD(gx - 0.15, gy - 0.1, 0.45 * s, 0.15 * s, rot), fill: col('shine'), 'fill-opacity': 0.6, class: 'wm-shine' }])
        }
        for (const [x0, y0, x1, y1] of [[10.9, 5.35, 11.9, 5.85], [6.9, 6.55, 7.6, 6.05], [16.9, 6.7, 17.8, 6.25], [12.2, 6.9, 11.4, 6.85]]) {
          out.push(['path', { d: 'M' + tf(x0, y0).join(' ') + 'L' + tf(x1, y1).join(' '), stroke: col('c3'), 'stroke-width': 0.38, 'stroke-linecap': 'round', class: 'wm-a' }])
        }
      },
    },
  ], FB)
}
