// forge/hand/clay/flag-checkered.mjs: a racing flag in clay: a flat white rectangular flag on a straight dark pole
// (A, the part the motion spec sways), its face tiled with a 6 by 5 checker of dark squares (the generated flag
// lost the checker and read as a crumpled rag). Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

// a skeleton in the shape the clay model expects: parts [{ d, plate, fill }], closed cutouts become pits / dents / creases
function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = p.set ? [] : parsePath(p.d); return { d: p.d, subs, set: p.set || setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// natural clay colours for this object: only the fallbacks change, every colour stays a role variable
function recolor(n, MAP) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-(\w+), #[0-9A-Fa-f]+\)/g, (m, r) => MAP[r] ? `var(--with-clay-${r}, ${MAP[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, MAP))] : [tag, b]
}
const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const circ = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`

const FLAG = { c1: '#F6F4FF', tint: '#FFFFFF', shadow: '#2E2A55', c2: '#4A4470', c3: '#2E2A55', ink: '#262140' }
const CLOTH = 'M6.4 3.4H19.4A1 1 0 0 1 20.4 4.4V14.6A1 1 0 0 1 19.4 15.6H6.4Z'
// checker: 6 by 5 squares over the flag face, dark where (row + col) is even (drawing coordinates)
function checker() {
  const [x0, y0] = tf(6.9, 3.9), [x1, y1] = tf(19.9, 15.1), w = (x1 - x0) / 6, h = (y1 - y0) / 5
  let d = ''
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
    if ((r + c) % 2) continue
    d += `M${r2(x0 + c * w)} ${r2(y0 + r * h)}H${r2(x0 + (c + 1) * w)}V${r2(y0 + (r + 1) * h)}H${r2(x0 + c * w)}Z`
  }
  return d
}

export default function render(icon) {
  const name = (icon && icon.name) || 'flag-checkered'
  const nodes = build(skeleton(name, [
    { d: CLOTH, plate: 'K', fill: true },
    { d: 'M5 2.4V21.6', plate: 'A' },
  ]))
  // the checker lies on the flag's lit face: after the body's shading, under its highlights
  let at = -1
  nodes.forEach((n, i) => { if (n[0] !== 'defs' && n[1].class === 'wm-k') at = i })
  nodes.splice(at + 1, 0, ['path', { d: checker(), fill: 'var(--with-clay-ink, #262140)', 'fill-opacity': 0.9, class: 'wm-k' }])
  return nodes.map(n => recolor(n, FLAG))
}
