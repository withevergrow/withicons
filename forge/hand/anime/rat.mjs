// forge/hand/anime/rat.mjs - a lavender-grey rat in side profile facing right: long body tapering to a pointed snout
// with a pink nose and whiskers, a round pink-lined ear, a catch-lit eye, four little feet and a long curling tail.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#A9A4C8', c2: '#FF9AB8' }
export default function render(icon) {
  const body = k.path('M3.6 16.4 C3.6 12 7 9.4 11.4 9.4 C14.6 9.4 16.6 10.6 18.4 12.4 C19.6 13.6 21 14.2 21.8 15 C22.4 15.6 22 16.4 21.2 16.6 C18.6 17.4 15.6 18.4 11.4 18.4 H5.6 C4.4 18.4 3.6 17.6 3.6 16.4 Z')
  const feet = k.join(...[[5.6, 19], [8.4, 19.2], [13, 19.2], [15.6, 18.8]].map(([x, y]) => k.ellipse(x, y, 1.15, 0.75)))
  return compose([
    k.tube(['M4.2 16.2 C1.6 16 1.2 12.6 2.6 10.6 C3.8 8.8 6.2 8.2 7.4 6.4'], 'c2', { w: 0.95, ol: 0.4 }),
    k.surf(feet, 'c2', { shine: 'none', ol: 0.42, shade: 0 }),
    k.surf(body, 'c1', { shineSize: 0.8 }),
    k.surf(k.circle(15, 9.4, 2.4), 'c1', { shine: 'none', ol: 0.45 }),
    k.paint(k.circle(15, 9.6, 1.35), 'c2', { op: 0.85 }),
    k.paint(k.ellipse(17.6, 13.2, 0.6, 0.8), 'ink'),
    k.shine(k.circle(17.45, 12.9, 0.24)),
    k.surf(k.circle(21.7, 15.3, 0.75), 'c2', { shine: 'none', ol: 0.35, shade: 0 }),
    k.ink([[[19.4, 15.8], [17.4, 17.6]], [[19.8, 15.4], [16.8, 15.6]]], { w: 0.4, taper: 0.5, shift: 0, op: 0.8 }),
  ], { seed: icon.name, hex })
}
