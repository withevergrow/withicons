// forge/hand/liquid/cable.mjs — a thick violet-glass cord looping between two bold clear-glass ends: a two-prong plug at the top left and a chunky connector with a narrower nose at the bottom right (the generated cable was a thin squiggle between a tiny plug and socket).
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
// plug (top left): body with two prongs; connector (bottom right): body with a nose pointing down
const PLUG = roundPoly([[2.5, 6.5], [10.5, 6.5], [10.5, 10.5], [8.75, 12.5], [4.25, 12.5], [2.5, 10.5]], [0.9, 0.9, 0.6, 0.6, 0.6, 0.6])
const PRONGS = [roundPoly([[4.35, 2], [5.75, 2], [5.75, 6.75], [4.35, 6.75]], 0.4), roundPoly([[7.25, 2], [8.65, 2], [8.65, 6.75], [7.25, 6.75]], 0.4)]
const CONN = roundPoly([[14, 13.5], [21, 13.5], [21, 18], [14, 18]], 1)
const NOSE = roundPoly([[15.25, 17.5], [19.75, 17.5], [19.75, 21.75], [15.25, 21.75]], 0.6)
const CORD = 'M6.5 12.5V14C6.5 19 12.25 19 12.25 13.5C12.25 8 17.5 7.75 17.5 13.5'

export default function render(icon) {
  const name = (icon && icon.name) || 'cable'
  return deepen(build(skeleton(name, [
    { d: PLUG, plate: 'K', fill: true, line: false },
    ...PRONGS.map(d => ({ d, plate: 'K', fill: true, line: false })),
    { d: CONN, plate: 'K', fill: true, line: false },
    { d: NOSE, plate: 'K', fill: true, line: false },
    // (closed inner loops of the same glass, hidden in each end, keep them in clear glass)
    { d: 'M5.5 8.5H7.5V9.5H5.5Z', plate: 'K' },
    { d: 'M16.5 15.25H18.5V16.25H16.5Z', plate: 'K' },
    { d: CORD, plate: 'A' },
  ])))
}
