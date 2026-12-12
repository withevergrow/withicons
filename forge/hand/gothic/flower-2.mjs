// forge/hand/gothic/flower-2.mjs: a tulip in stained glass: a ruby three-petal cup leaded into petals on a carved stone
// stem, with two separate emerald glass leaves (one each side) and a moat between leaf and stem; replaces the gilt lump.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const CUP = g.path('M7 3.6 L9.6 6 L12 2.6 L14.4 6 L17 3.6 L17 8.4 C17 11.2 14.8 13 12 13 C9.2 13 7 11.2 7 8.4 Z')
  const STEM = g.stroke([[12, 12.4], [12, 21.6]], 1.9)
  const LEFT = g.path('M11 21.2 C7.4 20.8 5 18 4.6 13.8 C8 14.4 10.4 17 11 21.2 Z')
  const RIGHT = g.path('M13 19.8 C16.4 19.6 19 17.2 19.4 13.4 C16 13.8 13.6 16.2 13 19.8 Z')
  const parts = [
    g.glass(LEFT, 'c4', { tracery: [[[10.6, 20.6], [6.2, 15.4]]], outline: 0.42, glow: 0.25 }),
    g.glass(RIGHT, 'c4', { tracery: [[[13.4, 19.3], [18, 14.8]]], outline: 0.42, glow: 0.25 }),
    g.cut(g.grow(STEM, 0.6)),
    g.stone(STEM, { thin: true }),
    g.cut(g.grow(CUP, 0.6)),
    g.glass(CUP, 'c1', { tracery: [[[9.6, 6], [9.9, 9], [10.8, 12.7]], [[14.4, 6], [14.1, 9], [13.2, 12.7]]], outline: 0.45, glow: 0.3 }),
  ]
  return paint(parts.flat(Infinity).filter(Boolean))
}
