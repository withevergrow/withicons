// forge/hand/brutal/atom.mjs — three coloured orbits round a red nucleus, with electrons
import { P, T, draw, ell, turn } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    [['B', 90], ['Y', 30], ['G', -30]].map(([c, a]) => T(c, turn(ell(12, 12, 9.7, 3.9), a), { t: 2.8, p: 0.82, cls: 'wm-a' })),
    P('R', ell(12, 12, 2.6), { w: 1.4 }),
  ], { order: 'BRYG' })
}
