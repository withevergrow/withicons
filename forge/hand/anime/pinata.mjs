// forge/hand/anime/pinata.mjs - a party pinata donkey hanging on a string: sakura body with gold, sky and leaf fringe
// bands, a raised head with two tall ears and an eye, four short legs and a tassel tail (the string sways).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const body = k.unite(k.rr(3.4, 9.4, 15.6, 15.6, 2.6), k.rr(12.6, 4.2, 16.4, 12, 1.6), k.rr(13, 4.2, 20.8, 8.6, 2))
  const legs = k.join(...[4.6, 7.2, 10.6, 13.2].map(x => k.rr(x, 14, x + 2, 20.2, 0.9)))
  const band = (y0, y1) => k.clip(k.path(`M0 ${y0} H24 V${y1 - 0.6} L22.8 ${y1} L21.6 ${y1 - 0.6} L20.4 ${y1} L19.2 ${y1 - 0.6} L18 ${y1} L16.8 ${y1 - 0.6} L15.6 ${y1} L14.4 ${y1 - 0.6} L13.2 ${y1} L12 ${y1 - 0.6} L10.8 ${y1} L9.6 ${y1 - 0.6} L8.4 ${y1} L7.2 ${y1 - 0.6} L6 ${y1} L4.8 ${y1 - 0.6} L3.6 ${y1} L2.4 ${y1 - 0.6} V${y1} H0 Z`), body)
  return compose([
    k.ink([[[9, 0.8], [9, 9.4]]], { w: 0.85, taper: false, part: 'a' }),
    k.ink([[[3.6, 11], [1.8, 13.4]]], { w: 1, taper: 0.6 }),
    k.surf(legs, 'c3', { shine: 'none', ol: 0.5 }),
    k.surf(k.join(k.poly([[13.8, 4.8], [13.4, 1.2], [15.6, 4.4]], 0.4), k.poly([[16.2, 4.6], [17.6, 1], [18.2, 4.6]], 0.4)), 'c2', { shine: 'none', ol: 0.45 }),
    k.surf(body, 'c2', { shine: 'none' }),
    k.paint(band(10.6, 12.2), 'c3'),
    k.paint(band(12.2, 13.9), 'c1'),
    k.paint(band(13.9, 15.6), 'c4'),
    k.paint(k.ellipse(17, 6.3, 0.55, 0.75), 'ink'),
    k.shine(k.circle(16.85, 6.05, 0.22)),
    k.paint(k.ellipse(20.2, 7.6, 0.3, 0.4), 'ink'),
    k.shine(k.lens(4.8, 10.2, 11.4, 10.2, 0.35)),
  ], { seed: icon.name })
}
