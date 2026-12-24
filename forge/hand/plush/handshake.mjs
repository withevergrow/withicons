// forge/hand/plush/handshake.mjs: a warm felt handshake. A tomato hand comes in from the right and folds four plump
// fingers down over a sunflower hand from the left, whose thumb lies across the top; its fingertips peek out below.
// Sky and mint cuffs slant in from the sides, so the two arms, the two hands and the clasp read apart at once.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

// the left hand: the palm behind the fingers, then the wrist running out into the thumb in front of them
const PALM = 'M5 8 L12 8 L12 16 L7.6 15.6 L3.8 13.2 Z'
const THUMB = 'M5.6 6.8 L9.4 6.9 C11.6 7.2 13.7 8.1 15.5 9.2 C16.7 10 16.5 11.9 14.9 12.2 C13.2 12.3 11.6 11.3 10.2 11.4 C9.2 11.5 8.4 12.6 7 13.2 L3.6 12.6 Z'
const RIGHT = 'M18.2 6.8 C16.4 7.1 14.6 6 12.7 6.3 C11 6.6 9.8 7.6 8.8 9.4 L13.8 17 C15.6 17.4 17.8 16 20.2 13.2 Z'

export default function render(icon) {
  const P = ctxOf(icon)
  const o = { stitch: false }
  const finger = (x0, y0, x1, y1, w) => P.felt('c1', P.seg(x0, y0, x1, y1, w), { ...o, part: 'K' })
  const pieces = [
    P.felt('c2', P.round(P.path(PALM), 0.8), { ...o, part: 'A' }),
    P.felt('c2', P.unite(P.circle(17.2, 15.7, 1.75), P.circle(15.4, 17.9, 1.75)), { ...o, part: 'A' }),
    P.felt('c1', P.round(P.path(RIGHT), 0.9), { ...o, part: 'K' }),
    finger(14.8, 14.8, 13, 19.1, 2.9),
    finger(13, 13, 10.4, 17.9, 2.9),
    finger(11.4, 11.4, 8.2, 16, 2.9),
    finger(9.8, 10.2, 6.5, 13.9, 2.7),
    P.felt('c2', P.round(P.path(THUMB), 0.8), { ...o, part: 'A' }),
    P.felt('c3', P.poly([[3.9, 4.5], [7.2, 6.3], [4, 14.4], [0.8, 12.7]], 1.1), { ...o, part: 'A' }),
    P.felt('c4', P.poly([[20.1, 4.5], [16.8, 6.3], [20, 14.4], [23.2, 12.7]], 1.1), { ...o, part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}
