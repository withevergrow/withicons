// forge/hand/pastel/kalash.mjs — a puja kalash: a round butter-gold pot with a neck and rim, a blush cloth collar with a
// scalloped hem, a fan of five mint mango leaves (A) and a peach coconut sitting on top; the generated drawing fused
// pot, leaves and coconut into one green bowl.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const T = s => P.scale(s, 1.13, 12, 12)
  const pot = P.unite(P.ellipse(12, 16.25, 7, 5.5), P.rr(9.25, 10.5, 14.75, 13, 0.5))
  const rim = P.rr(7.75, 9.75, 16.25, 11.75, 1)
  // the cloth: a band over the shoulder with a scalloped hem
  const cloth = P.unite(P.rr(6.5, 12.25, 17.5, 14.25, 0.75), ...[7.75, 10.5, 13.5, 16.25].map(x => P.circle(x, 14.25, 1.35)))
  const leaves = P.join(
    P.lens(11, 9.5, 3, 7.75, 1.9), P.lens(11.25, 9, 5.5, 3.75, 1.9),
    P.lens(13, 9.5, 21, 7.75, 1.9), P.lens(12.75, 9, 18.5, 3.75, 1.9),
  )
  const E = entriesOf([
    ['butter@K', pot],
    ['mint@A', leaves],
    ['butter@K', rim],
    ['blush@K', P.clip(cloth, P.ellipse(12, 16.25, 7.5, 6))],
    ['peach@K', P.ellipse(12, 6.75, 3.25, 3.6)],
    ['peach.flat@K', P.circle(12, 2.9, 0.9)],
    ['ink', P.stroke('M6.25 16.75 C10 17.4 14 17.4 17.75 16.75', 1.3)],
  ].map(([k, ...ss]) => [k, ...ss.map(T)]), icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, {
    hues: { butter: deeper('butter'), mint: deeper('mint'), blush: deeper('blush'), peach: { ...swatch('#F2C49E', '#C98B5C', '#8A5228'), rim: '#D19A6E' } },
    glint: true,
  })
}
