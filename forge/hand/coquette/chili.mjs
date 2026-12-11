// forge/hand/coquette/chili.mjs — a curved ribbon-red chili pepper swinging from a gold stem cap at the top-left down to a
// tapering tip that flicks up at the right, satin sheen along its back, one gold twinkle in the free corner.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const body = k.path('M4.4 9.4 C5 7.4 8.8 6.8 10.4 8.6 C11.8 10.2 12 12.8 13.8 14.8 C15.6 16.6 18.4 17.2 20.8 16.6 C21.6 16.4 21.9 17.3 21.2 17.8 C18 20.6 12.4 20.6 8.6 17.4 C5.8 15 4 12 4.4 9.4 Z')
  const cap = k.path('M3.8 9.8 C4.2 7.2 8.6 6 11 8.4 C10.2 9.6 9 9.2 8.2 10.2 C7.4 9.4 6.4 10.6 5.4 10 C4.8 10.6 4.2 10.4 3.8 9.8 Z')
  return paint([
    k.body(body, { mat: 'ribbon' }),
    k.gold(k.union(cap, k.tube('M7.2 8 C7 5.8 6 4.2 4 3.4', 1.7)), { plate: 'A' }),
    k.sparkle(18.2, 6.2, 1.8),
  ].flat(Infinity).filter(Boolean))
}
