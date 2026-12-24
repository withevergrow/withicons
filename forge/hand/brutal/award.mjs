// forge/hand/brutal/award.mjs — a rosette medal: scalloped gold badge with a star, red ribbon tails
import { P, draw, ell, poly, star, polar, mir } from '../../styles/_brutal-hand-2.mjs'
const seal = Array.from({ length: 12 }, (_, i) => { const [x, y] = polar(12, 9, 6.3, i * 30 - 75), [a, b] = polar(12, 9, 6.3, i * 30 - 105); return (i ? '' : `M${a.toFixed(2)} ${b.toFixed(2)}`) + `A1.75 1.75 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}` }).join('') + 'Z'
export default function render() {
  return draw([
    P('R', poly([[7, 12], [4.4, 20.6], [8.2, 19.8], [10.4, 22], [12.6, 14]], 0.4), { cls: 'wm-a' }), P('R', mir(poly([[7, 12], [4.4, 20.6], [8.2, 19.8], [10.4, 22], [12.6, 14]], 0.4)), { cls: 'wm-a' }),
    P('Y', seal), P('W', ell(12, 9, 4.7), { w: 1.2, inner: true }), P('O', star(12, 9.2, 3.1, 0.5, 5, 0.4), { w: 1, inner: true }),
  ], { order: 'YRO' })
}
