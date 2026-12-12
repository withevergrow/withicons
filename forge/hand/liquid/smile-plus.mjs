// forge/hand/liquid/smile-plus.mjs — a large clear-glass face with an ink face (two glinting dot eyes and one smile arc, as liquid smile) filling the frame, and an accent-glass plus badge in the top-right corner standing clear of it (the generated face was small and the plus collided with its edge).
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
import { L } from '../../styles/_liquid-core.mjs'

const C = [10.25, 13.25], R = 8.75
const tf = (x, y) => [r2((x - 12) * L.SCALE + 12 + L.TX), r2((y - 12) * L.SCALE + 12 + L.TY)]
const pt = (x, y) => tf(x, y).join(' ')

export default function render(icon) {
  const name = (icon && icon.name) || 'smile-plus'
  const nodes = deepen(build(skeleton(name, [
    { d: circ(C[0], C[1], R - 1.5), plate: 'K', fill: true },
    { d: 'M19.75 1.5V7M17 4.25H22.5', plate: 'S' },
  ])))
  // the face in ink (currentColor) so it holds contrast on light and dark
  const ink = 'currentColor', er = r2(1.5 * L.SCALE)
  for (const x of [7.25, 13.25]) {
    const [cx, cy] = tf(x, 11)
    nodes.push(['circle', { cx, cy, r: er, fill: ink, class: 'wm-k' }])
    nodes.push(['circle', { cx: r2(cx - 0.45), cy: r2(cy - 0.45), r: 0.38, fill: 'var(--with-liquid-shine, #FFFFFF)', class: 'wm-shine' }])
  }
  nodes.push(['path', { d: `M${pt(6.25, 15.25)}A${r2(4.6 * L.SCALE)} ${r2(4.6 * L.SCALE)} 0 0 0 ${pt(14.25, 15.25)}`, stroke: ink, 'stroke-width': 1.6, 'stroke-linecap': 'round', class: 'wm-k' }])
  return nodes
}
