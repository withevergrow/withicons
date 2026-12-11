// forge/hand/pastel/shankh.mjs — a cream conch shell lying on a diagonal: a spiral spire of stepped whorls ending in a
// blush mouthpiece (upper left), a plump body tapering to the siphon (lower right) and a flaring blush lip around the
// opening; the generated drawing was a green blob with ridges that read as a leaf.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  // drawn upright (spire up, siphon down), then laid on the diagonal
  const T = s => P.move(P.scale(P.rot(s, -55, 12, 12), 1.2, 12, 12), 0.6, 0.4)
  const body = P.path('M6.25 10.5 C6.25 8.25 9 7.25 12 7.25 C15 7.25 17.75 8.25 17.75 10.5 C17.75 14.25 15 18 12.75 22.25 C12.4 22.75 11.9 22.75 11.6 22.25 C9.25 18 6.25 14.25 6.25 10.5 Z')
  const spire = P.unite(P.rr(7.75, 5.5, 16.25, 9, 1.75), P.rr(9.25, 3.25, 14.75, 6.25, 1.5))
  const lip = P.path('M13.5 8.5 C17.5 8 21.25 10 20.75 13.25 C20.25 16.25 16.75 18.5 13.25 20.25 C14.75 16.5 15.25 12.5 13.5 8.5 Z')
  const opening = P.path('M13.75 10.25 C16.5 10.5 18.25 11.75 18 13.5 C17.75 15.25 16.25 16.5 14.25 17.75 C15.25 15.25 15.25 12.75 13.75 10.25 Z')
  const E = entriesOf([
    ['peach@K', T(body)],
    ['peach@K', T(spire)],
    ['blush@K', T(lip)],
    ['blush.well@K', T(opening)],
    ['ink', T(P.stroke('M8 11.25 C9.75 12.25 11.5 12.25 13.25 11.5', 1.2)),
      T(P.stroke('M8.75 8.6 C10.75 9.5 13.25 9.5 15.25 8.4', 1.1)), T(P.stroke('M10 5.9 C11.25 6.6 13 6.6 14.25 5.8', 1.1))],
    ['blush.flat@A', T(P.rr(10.75, 1.75, 13.25, 4.25, 1))],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, {
    hues: { peach: { ...swatch('#FFF2DE', '#EBBF92', '#B47A45'), rim: '#EDC69E' }, blush: deeper('blush') },
    
    glint: true,
  })
}
