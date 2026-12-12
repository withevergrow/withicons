// forge/hand/pastel/candy-bucket.mjs — a trick-or-treat pumpkin pail: a round peach pumpkin with a carved jack-o'-lantern
// face, a clean lavender arc handle pivoting at the top, and two wrapped sweets (mint, blush) poking out of the open
// rim; the generated drawing tangled the handle with the contents into one lump.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

// a wrapped sweet: a round middle with two pinched twists, laid along angle deg
const sweet = (cx, cy, deg) => P.rot(P.unite(
  P.ellipse(cx, cy, 2.2, 1.85),
  P.poly([[cx - 1.25, cy], [cx - 4, cy - 1.75], [cx - 4, cy + 1.75]], 0.5),
  P.poly([[cx + 1.25, cy], [cx + 4, cy - 1.75], [cx + 4, cy + 1.75]], 0.5),
), deg, cx, cy)

export default function render(icon) {
  const pail = P.clip(P.unite(P.ellipse(7.6, 16.6, 4.9, 5.1), P.ellipse(16.4, 16.6, 4.9, 5.1), P.ellipse(12, 16.75, 5.25, 5)), P.rect(0, 12, 24, 24))
  const E = entriesOf([
    ['peach@K', pail],
    ['mint@K', sweet(8.75, 9.25, -38)],
    ['blush@K', sweet(15.25, 9, 40)],
    ['peach.flat@K', P.ellipse(12, 12.1, 7.75, 1)],
    ['ink@K', P.poly([[7, 16.5], [10.25, 16.5], [8.6, 13.75]], 0.35), P.poly([[13.75, 16.5], [17, 16.5], [15.4, 13.75]], 0.35),
      P.stroke('M7.5 18.25 L9 19.25 L10.5 18.5 L12 19.5 L13.5 18.5 L15 19.25 L16.5 18.25', 1.3)],
    ['lavender.flat', P.arc(12, 12.25, 9.25, 190, 350, 2), P.circle(3.15, 13.4, 1.15), P.circle(20.85, 13.4, 1.15)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { peach: deeper('peach'), mint: deeper('mint'), blush: deeper('blush'), lavender: deeper('lavender') }, glint: true })
}
