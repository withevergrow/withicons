// forge/hand/gothic/rat.mjs: a rat side-on facing right: an arched grey stone body tapering to a pointed snout with
// a gilt nose, a round ruby-lined ear, a dark eye, small feet and a long gilt tail curling back underneath.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const BODY = 'M3.6 17.6 C3.2 12.4 6.6 8.6 11.4 8.6 C14.6 8.6 16.6 10.2 18 12.2 L21.4 14.6 C22 15.1 21.7 15.9 21 16 L17.6 16.8 C16.4 17.5 15 17.6 13.6 17.6 Z'

export default function render() {
  return paint([
    g.gilt(g.stroke([[4.2, 16.6], [2.2, 17.6], [2.4, 20.2], [5.4, 20.9], [9.6, 20.6], [12.4, 21]], 0.75), { thin: true, outline: 0.3, glint: false }),
    g.stone(g.union(g.rr(6.2, 16.6, 8.6, 19.2, 0.9), g.rr(12.4, 16.6, 14.8, 19.2, 0.9)), { thin: true }),
    g.stone(g.path(BODY), { ticks: [[[8.6, 9], [6.6, 17.6]]] }),
    g.stone(g.circle(14.6, 9.2, 2.3), { thin: true, outline: 0.4 }),
    g.glass(g.circle(14.6, 9.2, 1.3), 'c1', { outline: 0.22, glint: false, glow: 0.3 }),
    g.recess(g.circle(17.4, 12.6, 0.62), { outline: 0 }),
    g.shine(g.dot(17.2, 12.4, 0.2), { op: 0.9 }),
    g.gilt(g.circle(21.2, 15.3, 0.75), { thin: true, outline: 0.3, glint: false }),
  ].flat(Infinity).filter(Boolean))
}
