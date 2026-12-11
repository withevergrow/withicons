// forge/hand/anime/hand-grab.mjs - a grabbing fist seen from the front: four curled cream fingers side by side with
// knuckle creases and tucked fingertips, a thumb laid across them and a sky cuff at the wrist.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const xs = [5.4, 8.6, 11.8, 15]
  return compose([
    k.surf(k.rr(6.2, 11, 18.2, 19.2, 2.4), 'tint', { shine: 'none' }),
    ...xs.map((x, i) => k.surf(k.rr(x, 4.4 + (i === 0 ? 1.4 : i === 3 ? 0.8 : 0), x + 3.6, 13.6, 1.7), 'tint', { shine: 'none', ol: 0.45, shade: 0.8 })),
    k.ink(xs.map((x, i) => [[x + 0.9, 9.2 + (i === 0 ? 0.8 : 0)], [x + 2.7, 9.2 + (i === 0 ? 0.8 : 0)]]), { w: 0.5, taper: 0.4, shift: 0, role: 'shadow', op: 0.7 }),
    k.surf(k.path('M3.6 12.4 C3.6 10.8 5.4 10.4 6.6 11.2 L13.4 13.4 C14.8 13.9 14.6 15.8 13.2 15.9 L7.4 16 C5.2 16 3.6 14.6 3.6 12.4 Z'), 'tint', { shine: 'none', ol: 0.45 }),
    k.surf(k.rr(7, 18.4, 17.4, 22, 1.2), 'c1', { shine: 'none', ol: 0.5 }),
    k.shine(k.lens(9.4, 5.6, 9.4, 8.2, 0.35)),
  ], { seed: icon.name })
}
