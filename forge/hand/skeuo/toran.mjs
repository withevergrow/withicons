// skeuo / toran: a festive door hanging: a red thread strung with orange and yellow marigold beads across the top,
// and five glossy green mango leaves hanging point-down from it, the middle one longest. The generated grey rail with
// purple and silver blades read as a curtain.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const n = x => +x.toFixed(2)
// a pointed leaf from p0 to p1, hw = its half width
const leafD = (x0, y0, x1, y1, hw) => {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, h = hw / 0.75
  const a = (t, s) => [n(x0 + dx * t + nx * h * s), n(y0 + dy * t + ny * h * s)].join(' ')
  return `M${x0} ${y0}C${a(0.3, 1)} ${a(0.75, 1)} ${x1} ${y1}C${a(0.75, -1)} ${a(0.3, -1)} ${x0} ${y0}Z`
}
const THREAD = { c: '#C62828', ink: '#631414', f: 'satin' }
const LEAF = { c: '#43A047', ink: '#14481A', f: 'gloss' }
const MARI = { c: '#FF9800', ink: '#7A3A06', f: 'satin' }
const MARI2 = { c: '#FFC107', ink: '#7A5A06', f: 'satin' }
const LEAVES = [[4, 6, 3.4, 15.6], [8, 6.4, 7.8, 18.4], [12, 6.6, 12, 21.4], [16, 6.4, 16.2, 18.4], [20, 6, 20.6, 15.6]]

export default function render() {
  const out = new Out()
  const thread = rod('M1.6 4.6Q12 6.4 22.4 4.6', 0.9)
  const leaves = LEAVES.map(([x0, y0, x1, y1]) => shape(leafD(x0, y0, x1, y1, 1.75)))
  const ribs = join(...LEAVES.map(([x0, y0, x1, y1]) => rod(`M${x0} ${y0 + 1}L${n(x0 + (x1 - x0) * 0.8)} ${n(y0 + (y1 - y0) * 0.8)}`, 0.32)))
  // marigold beads between the leaves, alternating orange and yellow
  const xs = [2, 6, 10, 14, 18, 22].map(x => [x, n(4.6 + 1.8 * (1 - ((x - 12) / 10.4) ** 2))])
  // each marigold a ruffled ball: a core and eight petal lobes round it
  const bloom = (x, y) => join(dot(x, y, 1.05), ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => dot(n(x + 0.95 * Math.cos(k * Math.PI / 4)), n(y + 0.95 * Math.sin(k * Math.PI / 4)), 0.6)))
  const orange = join(...xs.filter((_, i) => i % 2 === 0).map(([x, y]) => bloom(x, y)))
  const yellow = join(...xs.filter((_, i) => i % 2 === 1).map(([x, y]) => bloom(x, y)))
  const all = join(F.copy(thread), ...leaves.map(F.copy), F.copy(orange), F.copy(yellow))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-a'
  for (const L of leaves) piece(out, L, 'c2', LEAF, { noHot: true })
  const r = F.intersect(ribs, join(...leaves.map(F.copy)))
  out.fill(r, v('ink', LEAF.ink), 0.45)
  out.cls = 'wm-k'
  piece(out, thread, 'c1', THREAD, { thin: true })
  piece(out, orange, 'c3', MARI, { thin: true })
  piece(out, yellow, 'c4', MARI2, { thin: true })
  // petal ruffles: a darker ring dot in every bloom
  out.fill(join(...xs.map(([x, y]) => dot(x + 0.15, y + 0.2, 0.42))), v('ink', '#7A3A06'), 0.3)
  return out.nodes
}
