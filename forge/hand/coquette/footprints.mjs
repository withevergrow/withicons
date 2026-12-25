// forge/hand/coquette/footprints.mjs — two bare footprints walking up the page: round little toes and a soft arch each
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const SOLE = 'M7.4 9 C10 9 11.2 11 10.9 13.4 C10.5 14.9 9.6 15.6 9.6 17.2 C9.6 18.4 10 19 10 20 C10 21.4 9 22.2 7.8 22.2 C6.3 22.2 5.5 21.2 5.3 19.8 C5 17.6 3.8 15.6 3.8 13.2 C3.8 10.8 5.2 9 7.4 9 Z'
const TOES = [[9.7, 7, 1.75], [6.8, 6.1, 1.35], [4.4, 6.9, 1.2], [2.8, 8.9, 1.1]]
const toes = (mx, dy) => TOES.map(([x, y, r]) => k.body(k.disc(mx ? 24 - x : x, y + dy, r), { ow: 0.5 }))
const sole = k.path(SOLE)

export default function render() {
  return paint([
    k.body(sole), toes(false, 0),
    k.body(k.move(k.mirrorX(sole, 12), 0, -3.4)), toes(true, -3.4),
  ].flat(Infinity).filter(Boolean))
}
