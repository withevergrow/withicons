// forge/hand/coquette/shankh.mjs — a lying conch: a rose spiral cap at the left, a blush body with ridge lines tapering
// to a pointed tip at the right and a cream flared lip below; replaces the smooth pink blob with no spiral.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const body = k.path('M5 11.6 C5 7.8 8.6 5.6 12.2 6.2 C15.8 6.8 19 9.4 22 13.2 C18.6 15.6 15 17.6 11.6 17.6 C8 17.6 5 15.4 5 11.6 Z')
  return paint([[
    k.cream(k.path('M8.4 15 C10.6 20.6 16.8 20.4 21.8 13.4 C17.6 18 12.8 19.4 8.4 15 Z'), { ow: 0.45 }),
    k.body(body),
    k.ink('M13.4 6.7 Q12.2 12 13.4 17.3 M16.8 8.4 Q15.9 12.2 16.9 15.9', 0.75),
    k.rose(k.disc(6.8, 11.4, 4.2), { plate: 'A' }),
    k.ink('M6.8 11.4 m0.9 0 a0.9 0.9 0 1 0 -1.8 0 a1.6 1.6 0 0 0 3.2 0 a2.4 2.4 0 0 0 -4.8 0 a3 3 0 0 0 2.6 3', 0.8, { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
