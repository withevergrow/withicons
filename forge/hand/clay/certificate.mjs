// forge/hand/clay/certificate.mjs: a clay certificate: a cream landscape sheet with a title bar and three pressed text
// lines on its left, and a glossy golden rosette seal (S) with two red ribbon tails (A, the part the motion spec sways)
// at the bottom right, clear of the text (the generated seal blob covered the plaque). Same model and light (_clay-core.mjs).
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

const CERT = { c1: '#FFF3DC', tint: '#FFFFFF', shadow: '#5A3A16', c2: '#FF5B6E', c3: '#FFC53D', ink: '#5A3A16' }
const SHEET = 'M4 3.6H20A1.8 1.8 0 0 1 21.8 5.4V15.4A1.8 1.8 0 0 1 20 17.2H4A1.8 1.8 0 0 1 2.2 15.4V5.4A1.8 1.8 0 0 1 4 3.6Z'
// rosette: a scalloped disc of 12 lobes
function rosette(cx, cy, r, a) {
  let d = ''
  for (let i = 0; i <= 48; i++) {
    const t = i / 48 * Math.PI * 2, rr = r + a * Math.cos(12 * t)
    d += `${i ? 'L' : 'M'}${r2(cx + rr * Math.cos(t))} ${r2(cy + rr * Math.sin(t))}`
  }
  return d + 'Z'
}
const TAILS = 'M15.2 15.6L13.6 21.6L15.3 20.8L16.3 22.2L17.4 16.4Z M18.8 16.4L19.9 22.2L20.9 20.8L22.6 21.6L21 15.6Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'certificate'
  const nodes = build(skeleton(name, [
    { d: SHEET, plate: 'K', fill: true },
    { d: 'M5.4 7.2H14.6M5.4 10.4H12.4M5.4 13.4H10.4', plate: 'K' },
    { d: TAILS, plate: 'A', fill: true },
    { d: rosette(18.1, 13.6, 3.1, 0.35), plate: 'S' },
  ]))
  // the seal's pressed inner ring
  const [cx, cy] = tf(18.1, 13.6)
  nodes.push(['path', { d: circ(cx, cy, r2(1.6 * K.SCALE)), stroke: 'var(--with-clay-shadow, #5A3A16)', 'stroke-opacity': 0.35, 'stroke-width': 0.4, fill: 'none', class: 'wm-s' }])
  return nodes.map(n => recolor(n, CERT))
}
