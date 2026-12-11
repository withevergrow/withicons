// forge/hand/liquid/handshake.mjs — the clasp from the line design in liquid glass: a slanted violet-glass cuff on each wrist parted from the hands by a clear gap, and the clasped hands in clear glass with a thumb groove across the top and three finger seams over a scalloped row of fingertips (the generated hands melted into a lumpy mass and lost their cuffs).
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
// scale a path (M L C Z, and A with uniform scale) about (12, 13) to fill the frame
const Z = 1.12, CX = 12, CY = 13.2
function sc(d) {
  const toks = d.match(/[A-Za-z]|-?\d*\.?\d+/g)
  let out = '', cmd = '', args = []
  const p = (x, y) => `${r2((x - CX) * Z + CX)} ${r2((y - CY) * Z + CY)}`
  const flush = () => {
    if (!cmd) return
    if (cmd === 'A') for (let i = 0; i < args.length; i += 7) out += `A${r2(args[i] * Z)} ${r2(args[i + 1] * Z)} ${args[i + 2]} ${args[i + 3]} ${args[i + 4]} ${p(args[i + 5], args[i + 6])}`
    else if (cmd === 'Z') out += 'Z'
    else { out += cmd; for (let i = 0; i < args.length; i += 2) out += (i ? ' ' : '') + p(args[i], args[i + 1]) }
  }
  for (const t of toks) { if (/[A-Za-z]/.test(t)) { flush(); cmd = t; args = [] } else args.push(+t) }
  flush()
  return out
}
const HANDS = 'M7.6 9.8L10.6 8.5C12.6 7.9 14.6 9.3 16.4 8.9L18.6 13.2L17.4 14.7A1.15 1.15 0 0 1 15.9 16.4A1.15 1.15 0 0 1 14.3 18C13.4 19 12.6 19.5 11.8 19.4L11 19.3A1.15 1.15 0 0 1 9.3 18.2A1.15 1.15 0 0 1 7.6 16.8A1.15 1.15 0 0 1 5.9 15.2L5.1 14.1Z'
const CUFF_L = 'M4.4 7.7L5.6 8.4L3.9 12.1L2.6 11.4Z'
const CUFF_R = 'M19.6 7.7L18.4 8.4L20.1 12.1L21.4 11.4Z'
const THUMB = 'M9.2 11.2C8.9 12.2 10 12.6 11 11.8L12.4 10.7L16.2 13.4'
const SEAMS = ['M9.4 17.4L10.7 15.9', 'M11.2 18.5L12.5 16.9', 'M14.2 15.3L16 16.2']

export default function render(icon) {
  const name = (icon && icon.name) || 'handshake'
  return deepen(build(skeleton(name, [
    { d: sc(HANDS), plate: 'K', fill: true, line: false },
    { d: sc(THUMB), plate: 'K' },
    ...SEAMS.map(d => ({ d: sc(d), plate: 'K' })),
    { d: sc(CUFF_L), plate: 'A', fill: true },
    { d: sc(CUFF_R), plate: 'A', fill: true },
  ])))
}
