// forge/hand/luxe/lion-head.mjs — a lion-dance lion head: a bold scalloped crimson-enamel mane round a polished gold face with two dark
// jewel eyes and a jewel nose in gold bezels and an engraved muzzle (the generated busy gold face read as a goblin).
import { parsePath, polyD } from '../../kernel/geom.mjs'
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

TUNE['lion-head'] = { tone: { c1: '#C9282F', c3: '#66090F', shadow: '#1E0306', edge: '#FFB8A8' }, c2: '#3A1206', wk: 0.5, wa: 0.4, ws: 0.4, aFront: true }

const f2 = n => Math.round(n * 100) / 100
const C = [12, 12.25]
// the mane: 12 round scallops on a ring
let MANE = ''
{
  const n = 12, R = 8.1, r = 1.75, pts = []
  for (let i = 0; i < n; i++) {
    const a0 = (i - 0.5) / n * 2 * Math.PI - Math.PI / 2, a1 = (i + 0.5) / n * 2 * Math.PI - Math.PI / 2
    const p0 = [C[0] + (R - 0.6) * Math.cos(a0), C[1] + (R - 0.6) * Math.sin(a0)]
    const p1 = [C[0] + (R - 0.6) * Math.cos(a1), C[1] + (R - 0.6) * Math.sin(a1)]
    if (!i) MANE += `M${f2(p0[0])} ${f2(p0[1])}`
    MANE += ` A${r} ${r} 0 0 1 ${f2(p1[0])} ${f2(p1[1])}`
  }
  MANE += ' Z'
}
const ring = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const FACE = ring(C[0], C[1], 5.6)
const EYE_L = ring(9.6, 11.1, 0.75), EYE_R = ring(14.4, 11.1, 0.75)
const NOSE = 'M10.9 13.6 H13.1 Q13.1 14.2 12 15 Q10.9 14.2 10.9 13.6 Z'
const G = {
  paths: [
    { d: MANE, plate: 'K' },
    { d: FACE, plate: 'A' },
    { d: EYE_L, plate: 'S' }, { d: EYE_R, plate: 'S' }, { d: NOSE, plate: 'S' },
  ],
  fills: [MANE, FACE, EYE_L, EYE_R, NOSE],
  cutouts: [
    // the muzzle, engraved into the gold face
    'M12 15.6 V16.3 M10.2 16.1 Q11.1 17.2 12 16.3 Q12.9 17.2 13.8 16.1',
  ],
}

// the eyes and nose carry the motion part A (forge/motion/lion-head.json blinks them): retag the jewels as wm-a and the gold face
// as body
export default function render(icon) {
  return build(prep(icon.name, G)).map(n => {
    const c = n[1] && n[1].class
    return c === 'wm-s' || c === 'wm-a' ? [n[0], { ...n[1], class: c === 'wm-s' ? 'wm-a' : 'wm-k' }, ...n.slice(2)] : n
  })
}
