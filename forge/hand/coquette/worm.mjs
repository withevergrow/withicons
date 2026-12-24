// forge/hand/coquette/worm.mjs — a plump blush earthworm wriggling in an S, with a rose saddle, fine rings and a small red bow at its neck
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const b = k.tube('M3.6 18.2 V12.8 A4 4 0 0 1 11.6 12.8 V14.6 A3.9 3.9 0 0 0 19.4 14.6 V7.6', 4.5)
  const saddle = k.inter(b, k.poly([[7.6, 12.6], [5.4, 3], [14, 3], [16, 10.4]], 0))
  const tick = (cx, cy, a, r0, r1) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [[cx + r0 * c, cy + r0 * s], [cx + r1 * c, cy + r1 * s]] }
  const rings = [[[1.4, 16.6], [5.8, 16.6]], [[1.4, 14], [5.8, 14]], tick(7.6, 12.8, 205, 1.6, 6.4), tick(15.5, 14.6, 150, 1.6, 6.2), tick(15.5, 14.6, 110, 1.6, 6.2), tick(15.5, 14.6, 70, 1.6, 6.2), tick(15.5, 14.6, 30, 1.6, 6.2)]
  return paint([
    k.body(b, { detail: k.inter(k.union(...rings.map(p => k.tube(p, 0.65))), b) }),
    k.rose(saddle, { plate: 'K' }),
    k.ink(k.union(k.disc(18.4, 7.4, 0.62), k.disc(20.5, 7.4, 0.62)), 0),
    k.bow(19.4, 11.4, 0.5, 0),
  ].flat(Infinity).filter(Boolean))
}
