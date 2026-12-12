// forge/hand/pastel/reindeer.mjs — a front-facing reindeer head: a big peach face with a cream muzzle and a red (S) nose,
// two leaf ears, and two thick butter antlers that fork into two tines each; the generated drawing had spindly crowded
// antlers over a tiny face and read as a plant.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const antler = s => [s, P.flipX(s)]
  const L = P.bar([[9.5, 8.5], [7.5, 5.5], [4.75, 3.75]], 2)
  const T = P.bar([[7.5, 5.5], [7.75, 2.25]], 2)
  const head = P.unite(P.ellipse(12, 12.25, 5.25, 4.75), P.ellipse(12, 16.75, 4, 4))
  const E = entriesOf([
    ['butter@K', P.unite(...antler(L), ...antler(T))],
    ['peach@K', P.lens(7.75, 11, 2.5, 9.25, 1.6), P.lens(16.25, 11, 21.5, 9.25, 1.6)],
    ['peach@K', head],
    ['paper.flat@K', P.ellipse(12, 17.5, 3.25, 2.75)],
    ['ink@K', P.circle(9.5, 12.5, 0.95), P.circle(14.5, 12.5, 0.95)],
    ['blush@S', P.ellipse(12, 16.25, 1.9, 1.6)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, {
    hues: {
      butter: deeper('butter'),
      peach: { ...swatch('#F2C49E', '#C98B5C', '#8A5228'), rim: '#D19A6E' },
      paper: { ...swatch('#FFF8EE', '#E2B48F', '#8A5228'), rim: '#E5BF9F' },
      blush: { ...swatch('#FF9AA6', '#E25F72', '#A8344A'), rim: '#EC7787' },
    },
    glint: true,
  })
}
