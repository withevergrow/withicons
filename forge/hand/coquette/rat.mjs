// forge/hand/coquette/rat.mjs — a side-view blush mouse facing right with a pointed snout and ribbon-red nose, a big round rose-lined ear, an ink eye, fine whiskers, little feet and a thin rose tail curling behind, with a small bow on the ear; replaces a blob hidden under a bow that read as a bird or a slug.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const BODY = 'M4.2 17.4 C3.6 12.8 7.2 9.4 11.8 9.6 C14.8 9.7 17.2 11.4 20.2 14.6 C21 15.5 20.6 16.6 19.4 16.8 C16.6 17.5 13.6 18.2 9.8 18.2 H5.6 C4.8 18.2 4.3 17.9 4.2 17.4 Z'

export default function render() {
  return paint([[
    k.rose(k.tube('M4.6 16.8 C2 17 1.4 20.2 3.8 20.6 C6.2 21 7.8 19.8 10.4 20.4', 1.1), { plate: 'K' }),
    k.rose(k.union(k.pill(6.4, 17.4, 9.4, 19.4), k.pill(13.2, 17, 16.2, 19)), { plate: 'K' }),
    k.body(k.path(BODY)),
    k.body(k.disc(14, 9, 2.7)),
    k.rose(k.disc(14.1, 9.2, 1.5), { ow: 0, plate: 'K' }),
    k.fill(k.ellipse(17, 13.3, 0.65, 0.8), 'ink'),
    k.fill(k.disc(17.2, 13, 0.22), 'shine'),
    k.satin(k.disc(20.3, 15.6, 0.9), { plate: 'K', ow: 0.35 }),
    k.ink('M18.8 16.4 L22.6 17.6 M18.6 15.6 L22.8 15.4', 0.45),
    k.bow(12.4, 6.8, 0.42, -20),
  ]].flat(Infinity).filter(Boolean))
}
