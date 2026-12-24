// forge/hand/bauhaus/handshake.mjs — a handshake in flat fields: blue cuffs slanting in, a yellow hand from the right
// folding three rounded fingers down over a red hand from the left, whose thumb lies across the clasp and whose fingertips
// show below. Even page gaps separate cuffs, fingers and hands, no outlines.
import { seg2, poly, path, stroke, unite } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'

const THUMB = 'M8.6 6 L9.6 6 C12 6.2 14 7 15.4 7.9 C17 9.1 16.2 11.5 14 11.2 C12.6 10.9 11.6 10.5 10.4 10.7 C9 11 8.6 12.8 7 13 C5.6 13.1 4.8 12.3 5.3 11.1 L7.4 6.8 C7.6 6.3 8 6 8.6 6 Z'
const RIGHT = 'M14.8 4.9 C13.4 4.4 12 4.2 11.2 4.6 L11.2 7 L12 10 L15.6 10.6 L13.6 14.6 L15 17.2 C16.6 16.6 17.8 14.9 18.7 13.4 C19 12.8 18.9 12.3 18.7 11.8 L16.6 6.4 C16.3 5.6 15.7 5.2 14.8 4.9 Z'
export default function render(icon) {
  // three parallel fingers, an even gap apart; the first is one piece with the back of the hand
  const near = [15.62, 12.8, 13.5, 18.3], mid = [12.7, 10.8, 10.1, 17.1], far = [9.4, 10.1, 7.1, 15.1]
  const hand = unite(path(RIGHT), seg2(...near, 2.8))
  return compose([
    ['c1', seg2(18, 14.8, 16.4, 17.4, 3.6)],
    ['cut', hand, stroke(RIGHT, 1.5), seg2(...near, 4.3)],
    ['c2', hand],
    ['cut', seg2(...mid, 4.2)],
    ['c2', seg2(...mid, 2.7), seg2(...far, 2.7)],
    ['cut', path(THUMB), stroke(THUMB, 1.5)],
    ['c1', path(THUMB)],
    ['c3', poly([[4, 4.3], [7, 5.8], [3.8, 14.2], [0.8, 12.7]], 1.1), poly([[20, 4.3], [17, 5.8], [20.2, 14.2], [23.2, 12.7]], 1.1)],
  ], icon)
}
