// forge/hand/pastel/database-backup.mjs — the pastel database backup: a lavender database cylinder (sky well top, two ink seams) with a small mint restore badge (S) at the bottom right behind a moat, its ink arrow turning back counter-clockwise.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { path, ellipse, circle, stroke, arc, bar, unite, flipX } = Prim
  const body = path('M2.75 5.5 V17.75 C2.75 19.55 5.9 21 9.75 21 C13.6 21 16.75 19.55 16.75 17.75 V5.5 Z')
  const top = ellipse(9.75, 5.5, 7, 2.9)
  const seam = y => stroke(`M2.75 ${y} C2.75 ${y + 1.6} 5.9 ${y + 2.75} 9.75 ${y + 2.75} C13.6 ${y + 2.75} 16.75 ${y + 1.6} 16.75 ${y}`, 1.2)
  const cx = 18, cy = 18, r = 4.75
  // counter-clockwise restore arrow: an arc from the head at upper left round to the right, arrowhead pointing back
  const a0 = 200, a1 = 470
  const ring = arc(cx, cy, 2.4, a0, a1 - 360 + 360, 1.3)
  const P = a => [cx + 2.4 * Math.cos(a * Math.PI / 180), cy + 2.4 * Math.sin(a * Math.PI / 180)]
  const tip = P(a0)
  const head = bar([[tip[0] - 0.2, tip[1] - 1.9], tip, [tip[0] + 1.8, tip[1] - 0.35]], 1.3)
  const E = entriesOf([
    ['lavender@K', unite(body, top)],
    ['sky.well@K', ellipse(9.75, 5.5, 5.5, 1.7)],
    ['ink@K', seam(9.75), seam(14)],
    ['cut', circle(cx, cy, r + 1.2)],
    ['mint@S', circle(cx, cy, r)],
    ['ink@S', ring, head],
  ], icon)
  return finish(E, ['lavender', 'sky', 'mint'])
}
