// forge/hand/liquid/gift-stack.mjs — two glass presents stacked with a clear gap: a wide clear box below with an overhanging lid (no ribbon) and a narrower box on top carrying the only violet ribbon and bow (the generated stack fused boxes and ribbons into one mass).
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
const LID = roundPoly([[2.75, 13.25], [21.25, 13.25], [21.25, 16.5], [2.75, 16.5]], 1)
const LOW = roundPoly([[4, 16], [20, 16], [20, 21.5], [4, 21.5]], 1.25)
const TOP = roundPoly([[7.25, 8.25], [16.75, 8.25], [16.75, 10.5], [7.25, 10.5]], 0.25)
const BOW_L = 'M12 6.75C9.5 7 6.5 5.75 7 3.5C7.5 1.5 10.75 3.5 12 6.75Z'
const BOW_R = 'M12 6.75C14.5 7 17.5 5.75 17 3.5C16.5 1.5 13.25 3.5 12 6.75Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'gift-stack'
  return deepen(build(skeleton(name, [
    { d: LID, plate: 'K', fill: true, line: false },
    { d: LOW, plate: 'K', fill: true, line: false },
    { d: TOP, plate: 'K', fill: true },
    { d: 'M2.75 16.5H21.25', plate: 'K' },
    { d: 'M12 7.5V11.5', plate: 'A' },
    { d: BOW_L, plate: 'A' },
    { d: BOW_R, plate: 'A' },
  ])))
}
