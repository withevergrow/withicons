// forge/hand/luxe/holly.mjs — two spiky jade-enamel holly leaves fanning up and out from a cluster of three ruby berries in gold
// bezels, each leaf with a gold midrib (the generated leaves lay flat and piled into a mound).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// a fill is a path string or a ready region set (rings of points)
function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.map(r => ({ pts: r, closed: true })), set: f }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(x => x.pts)) }
  })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

TUNE['holly'] = { tone: { c1: '#1E8A5C', c3: '#0B4630', shadow: '#04170F', edge: '#B6F2D2' }, wa: 1.05, ws: 1.6 }

const f2 = n => Math.round(n * 100) / 100
// a holly leaf from base b to tip t: three spines a side with concave scallops between them
function leaf(b, t, W) {
  const dx = t[0] - b[0], dy = t[1] - b[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux
  const at = (s, w) => [b[0] + ux * L * s + nx * w, b[1] + uy * L * s + ny * w]
  const half = sg => {
    const sp = [0.2, 0.47, 0.74].map(s => at(s, sg * W * Math.pow(Math.sin(Math.PI * Math.min(s, 0.9)), 0.6)))
    return sp
  }
  const P = p => `${f2(p[0])} ${f2(p[1])}`
  const ctl = (a, c, sg) => { const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; return [m[0] - nx * sg * W * 0.28 , m[1] - ny * sg * W * 0.28] }
  const L1 = half(1), R1 = half(-1)
  let d = `M${P(b)}`
  let prev = b
  for (const p of L1) { d += ` Q${P(ctl(prev, p, 1))} ${P(p)}`; prev = p }
  d += ` Q${P(ctl(prev, t, 1))} ${P(t)}`; prev = t
  for (const p of [...R1].reverse()) { d += ` Q${P(ctl(prev, p, -1))} ${P(p)}`; prev = p }
  d += ` Q${P(ctl(prev, b, -1))} ${P(b)} Z`
  return d
}
const LEFT = leaf([11, 14], [2, 4.5], 3.4)
const RIGHT = leaf([13, 14], [22, 4.5], 3.4)
const ring = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const BER = [[12, 14.4], [9.25, 18.7], [14.75, 18.7]].map(([x, y]) => ring(x, y, 1.5))
const G = {
  paths: [
    { d: LEFT, plate: 'K' }, { d: RIGHT, plate: 'K' },
    { d: 'M9.75 12.5 L4.5 7', plate: 'A' }, { d: 'M14.25 12.5 L19.5 7', plate: 'A' },
    ...BER.map(d => ({ d, plate: 'S' })),
  ],
  fills: [LEFT, RIGHT, ...BER],
  cutouts: [],
}

// the berries carry the motion part A (forge/motion/holly.json pulses them): retag the ruby as wm-a
export default function render(icon) {
  return build(prep(icon.name, G)).map(n => n[1] && n[1].class === 'wm-s' ? [n[0], { ...n[1], class: 'wm-a' }, ...n.slice(2)] : n)
}
