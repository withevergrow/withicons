// forge/hand/liquid/satellite.mjs — a liquid-glass satellite on a clean diagonal: a violet glass body in the middle, two flat clear-glass solar panels (one groove parts each panel into two cells) on the arms up-left and down-right, and a small accent-glass dish facing down-left (the generated satellite tilted and overlapped its panels, and the dish cluttered it).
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
// axis u runs up-left -> down-right, v across it; P(t, w) = centre + t*u + w*v
const S2 = Math.SQRT1_2
const P = (t, w) => [12 + (t + w) * S2, 12 + (t - w) * S2]
const quad = (t0, t1, w0, w1) => [P(t0, w0), P(t1, w0), P(t1, w1), P(t0, w1)]

export default function render(icon) {
  const name = (icon && icon.name) || 'satellite'
  return deepen(build(skeleton(name, [
    // the boom through the body to both panels
    { d: line([P(-4.5, 0), P(4.5, 0)]), plate: 'K' },
    // solar panels (exact shapes)
    { d: roundPoly(quad(-10.25, -4.5, -4, 4), 0.75), plate: 'K', fill: true, line: false },
    { d: roundPoly(quad(4.5, 10.25, -4, 4), 0.75), plate: 'K', fill: true, line: false },
    // one groove parts each panel into two cells
    { d: line([P(-7.4, -3.25), P(-7.4, 3.25)]), plate: 'K' },
    { d: line([P(7.4, -3.25), P(7.4, 3.25)]), plate: 'K' },
    // body
    { d: roundPoly(quad(-1.75, 1.75, -1, 1), 0.4), plate: 'A', fill: true },
    // dish (accent bead) facing down-left, clear of the body
    { d: `M${P(-2.25, -3.75).map(r2).join(' ')}A2.25 2.25 0 0 0 ${P(2.25, -3.75).map(r2).join(' ')}Z`, plate: 'S', fill: true },
  ])))
}
