// forge/hand/gothic/signature.mjs — one confident gilt flourish ending in a dark iron pen nib, written above a carved
// stone base line (the moving part); no stray marks, one heavy weight.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const RAD = Math.PI / 180
// nib with its tip at (x, y) pointing at angle a (deg), length 6
function nib(x, y, a) {
  const T = ([u, v]) => [x + u * Math.cos(a * RAD) - v * Math.sin(a * RAD), y + u * Math.sin(a * RAD) + v * Math.cos(a * RAD)]
  return g.poly([[0, 0], [-3.2, -1.7], [-4.6, -1.7], [-6.2, -1.2], [-6.2, 1.2], [-4.6, 1.7], [-3.2, 1.7]].map(T))
}

export default function render() {
  const F = g.stroke('M2.8 16.6 C6 15 9.4 11.4 9.4 7.6 C9.4 4.6 6.2 4.6 6.2 7.6 C6.2 11 7.2 16.4 9 16.4 C10.4 16.4 11 13.2 12.4 13.2 C13.8 13.2 14 16 15.4 16', 2)
  const N = nib(15.8, 15.8, 135)
  return paint([
    g.stone(g.rr(2.6, 19.4, 21.4, 21.6, 1.1), { thin: true, plate: 'A', ticks: [[[8.8, 19], [8.8, 22]], [[15.2, 19], [15.2, 22]]] }),
    g.gilt(F, { thin: true }),
    g.cut(g.grow(N, 0.6)),
    g.iron(N, { outline: 0.3 }),
    g.lead([[[15.8, 15.8], [18.2, 13.4]]], { w: 0.4, role: 'shine' }),
    g.glass(g.circle(18.3, 13.3, 0.6), 'c1', { outline: 0.18, glint: false }),
  ].flat(Infinity).filter(Boolean))
}
