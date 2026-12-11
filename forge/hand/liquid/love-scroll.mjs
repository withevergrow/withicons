// forge/hand/liquid/love-scroll.mjs — a clear-glass parchment with rolled ends (grooves part the rolls from the sheet) and a violet-glass heart on it, with an accent-glass quill standing apart in the right corner (the generated quill crossed the scroll edge and clashed with it).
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
// one glass piece: the sheet with a wider rolled end at the top and bottom
const SCROLL = roundPoly([[2, 2.75], [14, 2.75], [14, 6.5], [13, 6.5], [13, 17.5], [14, 17.5], [14, 21.25], [2, 21.25], [2, 17.5], [3, 17.5], [3, 6.5], [2, 6.5]], [1.75, 1.75, 0.5, 0, 0, 0.5, 1.75, 1.75, 0.5, 0, 0, 0.5])
const HEART = 'M8 15C6 13.6 4.9 12.3 4.9 10.9C4.9 9.75 5.75 8.9 6.8 8.9C7.35 8.9 7.75 9.15 8 9.6C8.25 9.15 8.65 8.9 9.2 8.9C10.25 8.9 11.1 9.75 11.1 10.9C11.1 12.3 10 13.6 8 15Z'
// quill: a leaf-shaped vane with a shaft running down to the nib at the bottom left of the corner
const VANE = 'M16.25 18C15.75 12.5 17.5 6.5 21.75 2.5C22.5 8 20.75 14 16.25 18Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'love-scroll'
  return deepen(build(skeleton(name, [
    { d: SCROLL, plate: 'K', fill: true, line: false },
    { d: 'M3.5 6.5H12.5', plate: 'K' },
    { d: 'M3.5 17.5H12.5', plate: 'K' },
    { d: HEART, plate: 'A', fill: true, line: false },
    { d: 'M8 11.5V12.25', plate: 'A' },
    { d: VANE, plate: 'S', fill: true, line: false },
    { d: 'M15.5 21.25L17.75 15.5', plate: 'S' },
  ])))
}
