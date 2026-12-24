// forge/hand/brutal/swords.mjs: two crossed steel swords with gold guards and brown grips
import { draw, s, l, rot } from '../../styles/_brutal-hand-4.mjs'

export default () => {
  const one = (x, y, a) => [
    s(rot(x, y, a, 17.4, -1.35, 23.4, -1.35, 23.4, 1.35, 17.4, 1.35), 'N', { w: 1.1 }), s(rot(x, y, a, 0, 0, 2.8, -1.9, 17, -1.9, 17, 1.9, 2.8, 1.9), 'K'), l(rot(x, y, a, 4.4, 0, 12.6, 0), 1),
    s(rot(x, y, a, 16.8, -3.1, 19.2, -3.1, 19.2, 3.1, 16.8, 3.1), 'Y', { w: 1.1 }),
  ]
  return draw([...one(21, 2.4, 135), ...one(3, 2.4, 45)], { w: 1.25, c: 'KYN' })
}
