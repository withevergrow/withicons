// skeuo / mistletoe: a hanging sprig: a glossy red ribbon bow at the top, a short stem, two pairs of plump oval green
// leaves fanning out, and a cluster of pearly white berries in the middle. The generated blue leaves and red blob were
// not recognisable.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const LEAF = { c: '#4E8B3A', ink: '#1E3F14', f: 'gloss' }
const STEM = { c: '#A5C98E', ink: '#3A5A28', f: 'satin' }
const RIBBON = { c: '#C62828', ink: '#5A0A0A', f: 'satin' }
const BERRY = { c: '#F4F1E6', ink: '#6A6450', f: 'ceramic' }
const n = x => +x.toFixed(2)
// an oblong leaf from its narrow base p0 out to its round tip p1, hw = half width
const leafD = (x0, y0, x1, y1, hw) => {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L
  const a = (t, s) => [n(x0 + dx * t + nx * s), n(y0 + dy * t + ny * s)].join(' ')
  return `M${x0} ${y0}C${a(0.3, hw * 1.25)} ${a(1.12, hw * 1.05)} ${x1} ${y1}C${a(1.12, -hw * 1.05)} ${a(0.3, -hw * 1.25)} ${x0} ${y0}Z`
}
const LEAVES = [[11.2, 9.8, 3.2, 12.2], [12.8, 9.8, 20.8, 12.2], [11.4, 12.4, 7.2, 20], [12.6, 12.4, 16.8, 20]]
const VEIN = (x0, y0, x1, y1) => `M${n(x0 + (x1 - x0) * 0.15)} ${n(y0 + (y1 - y0) * 0.15)}L${n(x0 + (x1 - x0) * 0.8)} ${n(y0 + (y1 - y0) * 0.8)}`

export default function render() {
  const out = new Out()
  const leaves = LEAVES.map(([x0, y0, x1, y1]) => shape(leafD(x0, y0, x1, y1, 2.2)))
  const veins = join(...LEAVES.map(L => rod(VEIN(...L), 0.32)))
  const stem = rod('M12 5.4V12', 1.1)
  const bow = join(shape('M12 4.4C10.4 2.4 7.4 1.6 7 3.4C6.6 5.2 9.6 5.6 12 4.4Z'), shape('M12 4.4C13.6 2.4 16.6 1.6 17 3.4C17.4 5.2 14.4 5.6 12 4.4Z'),
    rod('M11.6 4.8L10 8', 1.1), rod('M12.4 4.8L14 8', 1.1), dot(12, 4.4, 1.1))
  const berries = join(dot(10.65, 11.3, 1.4), dot(13.35, 11.3, 1.4), dot(12, 13.5, 1.4))
  const all = join(...leaves.map(F.copy), F.copy(stem), F.copy(bow), F.copy(berries))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, stem, 'c4', STEM, { thin: true })
  for (const L of leaves.slice(2)) piece(out, L, 'c1', LEAF)
  for (const L of leaves.slice(0, 2)) piece(out, L, 'c1', LEAF)
  out.fill(F.intersect(veins, join(...leaves.map(F.copy))), v('ink', LEAF.ink), 0.4)
  piece(out, bow, 'c2', RIBBON, { noHot: true })
  out.cls = 'wm-s'
  contact(out, berries, join(...leaves.map(F.copy)), 0.5, 0.35)
  piece(out, berries, 'c3', BERRY)
  return out.nodes
}
