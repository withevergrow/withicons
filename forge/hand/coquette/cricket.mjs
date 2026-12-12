// forge/hand/coquette/cricket.mjs — a cricket bat on a diagonal (rose grip up right, a broad blush blade down left with
// a centre ridge) and a ribbon-red ball with a cream seam beside it; replaces a bat and ball merged under a bow.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.PI / 180
// the bat is drawn upright in a local frame (u across, v along; v grows toward the toe) and laid at 45 degrees
const O = [18.6, 5.4], A = 45 * D
const P = (u, v) => [O[0] + u * Math.cos(A) - v * Math.sin(A) * 1, O[1] + u * Math.sin(A) + v * Math.cos(A)]
export default function render() {
  // local v runs from the grip end (0) down-left to the toe (19); u is across the blade
  const L = (u, v) => [O[0] - v * Math.sin(A) + u * Math.cos(A), O[1] + v * Math.cos(A) + u * Math.sin(A)]
  const blade = k.poly([L(-2.7, 6), L(2.7, 6), L(2.7, 17.4), L(1.6, 18.8), L(-1.6, 18.8), L(-2.7, 17.4)], 1)
  const grip = k.tube([L(0, 0), L(0, 6.6)], 2)
  return paint([[
    k.rose(grip, { plate: 'K', ow: 0.45 }),
    k.body(blade),
    k.ink([L(0, 8.4), L(0, 16.8)], 0.6),
    k.satin(k.disc(17.4, 17.2, 3.3), { plate: 'A' }),
    k.fill(k.tube('M14.9 15.2 Q17.8 17.2 15.8 19.9 M19 14.5 Q17 17.2 19.9 19.2', 0.5), 'c4', { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
