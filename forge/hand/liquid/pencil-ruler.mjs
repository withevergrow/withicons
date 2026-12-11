// forge/hand/liquid/pencil-ruler.mjs — a clear-glass ruler and a violet-glass pencil crossed in an X: the ruler runs up-right with tick grooves along one edge, the pencil runs down-right to a sharpened point, each in its own glass so they no longer merge into one slab.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_liquid-core.mjs'

// a prepared skeleton for the liquid model: parts [{ d, plate, fill, line }], cutouts [d]
function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d), fillOnly: p.line === false }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.filter(p => !p.fillOnly).flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = n => Math.round(n * 100) / 100
// polygon with rounded corners (radius per vertex)
function roundPoly(pts, rs) {
  const n = pts.length
  let d = ''
  for (let i = 0; i < n; i++) {
    const v = pts[i], a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n], r = Array.isArray(rs) ? rs[i] : rs
    const la = Math.hypot(a[0] - v[0], a[1] - v[1]), lb = Math.hypot(b[0] - v[0], b[1] - v[1])
    const ka = Math.min(r, la / 2) / la, kb = Math.min(r, lb / 2) / lb
    const p1 = [v[0] + (a[0] - v[0]) * ka, v[1] + (a[1] - v[1]) * ka], p2 = [v[0] + (b[0] - v[0]) * kb, v[1] + (b[1] - v[1]) * kb]
    d += `${i ? 'L' : 'M'}${r2(p1[0])} ${r2(p1[1])}Q${r2(v[0])} ${r2(v[1])} ${r2(p2[0])} ${r2(p2[1])}`
  }
  return d + 'Z'
}
const circ = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const line = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${r2(p[0])} ${r2(p[1])}`).join('')

// lift the glass out of the white (as liquid bell / ship): deeper clear and coloured tint, firmer hairline
const DEEP = { 0: [0.24, 0.48, 0.74], 1: [0.46, 0.88] }
function deepen(nodes) {
  return nodes.map(n => {
    if (n[0] === 'defs') {
      return ['defs', {}, n[2].map(g => {
        const k = +g[1].id.split('-').pop()
        if (!DEEP[k]) return g
        return [g[0], g[1], g[2].map((s, i) => ['stop', { ...s[1], 'stop-opacity': DEEP[k][i] }])]
      })]
    }
    let a = n[1]
    if (a.stroke === 'currentColor' && a['stroke-opacity'] === 0.3) a = { ...a, 'stroke-opacity': 0.5, 'stroke-width': 0.28 }
    if (String(a.fill).includes('liquid-accent') && a['fill-opacity'] === 0.75) a = { ...a, 'fill-opacity': 0.92 }
    return a === n[1] ? n : [n[0], a]
  })
}
const S2 = Math.SQRT1_2
// ruler axis: lower-left -> upper-right; R(t, w): t along it, w across it (positive = lower-right side)
const R = (t, w) => [12 + (t + w) * S2, 12 + (-t + w) * S2]
// pencil axis: upper-left -> lower-right; Q(t, w)
const Q = (t, w) => [12 + (t - w) * S2, 12 + (t + w) * S2]

export default function render(icon) {
  const name = (icon && icon.name) || 'pencil-ruler'
  const ticks = [-8.25, -6, 6, 8.25].map((t, i) => line([R(t, -4), R(t, i % 2 ? -1.25 : -0.25)]))
  return deepen(build(skeleton(name, [
    { d: roundPoly([R(-10.5, -3), R(10.5, -3), R(10.5, 2.25), R(-10.5, 2.25)], 0.9), plate: 'K', fill: true, line: false },
    // (an inner loop of the same glass, hidden in the ruler, keeps the ruler in clear glass)
    { d: line([R(-9, -1.5), R(9, -1.5), R(9, 0.75), R(-9, 0.75)]) + 'Z', plate: 'K' },
    // pencil: eraser end up-left, body, sharpened tip down-right with a ferrule groove and a groove where the wood is sharpened
    { d: roundPoly([Q(-10, -2.25), Q(4, -2.25), Q(9.75, 0), Q(4, 2.25), Q(-10, 2.25)], [1, 0.3, 0.5, 0.3, 1]), plate: 'A', fill: true, line: false },
    { d: line([Q(-8, 0), Q(3, 0)]), plate: 'A' },
  ], [...ticks, roundPoly([Q(-7.25, -1.4), Q(-6.5, -1.4), Q(-6.5, 1.4), Q(-7.25, 1.4)], 0.2), roundPoly([Q(3.6, -1.4), Q(4.35, -1.4), Q(4.35, 1.4), Q(3.6, 1.4)], 0.2)])))
}
