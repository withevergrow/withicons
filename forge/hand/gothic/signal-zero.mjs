// forge/hand/gothic/signal-zero.mjs: no signal: the four rising bars of signal-high at full size, but empty: carved
// stone frames round dark unlit wells, so it keeps signal-high's weight and reads as zero bars.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const BARS = [[3.4, 15.4], [8.2, 11.6], [13, 7.8], [17.8, 4]]

export default function render() {
  const F = g.union(...BARS.map(([x, top]) => g.rr(x, top, x + 2.8, 20.6, 1.2)))
  return paint([
    g.recess(F, { outline: 0 }),
    g.stone(g.rim(F, 0.95), { thin: true }),
  ].flat(Infinity).filter(Boolean))
}
