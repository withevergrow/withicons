// forge/hand/coquette/user.mjs — the common person: a round blush head resting on a rounded shoulder arc (no gap, no
// dotted hem) with one small satin bow tied in the hair; replaces the floating head over a pearl-hemmed dome.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.body(k.path('M3.6 21.6 C3.6 16.4 7.2 13.2 12 13.2 C16.8 13.2 20.4 16.4 20.4 21.6 Z')),
    k.body(k.disc(12, 8.2, 4.6)),
    k.bow(15.6, 4.4, 0.5, 20),
  ]].flat(Infinity).filter(Boolean))
}
