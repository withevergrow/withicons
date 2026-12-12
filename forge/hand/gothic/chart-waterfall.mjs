// forge/hand/gothic/chart-waterfall.mjs: a waterfall chart on a stone plinth: a gold glass opening total, an emerald
// step up, two ruby steps down floating on gilt leaders, and a gold closing total, each a leaded glass pane.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const BARS = [[1.9, 9, 19.6, 'c3'], [6, 3.8, 9, 'c4'], [10.1, 3.8, 10.8, 'c1'], [14.2, 10.8, 15, 'c1'], [18.3, 15, 19.6, 'c3']]
const W = 3.4

export default function render() {
  const parts = [g.stone(g.rr(1.4, 19.4, 22.6, 21.6, 0.9), { thin: true })]
  const join = []
  for (let i = 0; i + 1 < BARS.length; i++) {
    const [x, a, b] = BARS[i], y = i === 0 ? a : (i === 1 ? a : b)
    join.push([[x + W - 0.2, y], [BARS[i + 1][0] + 0.2, y]])
  }
  parts.push(g.lead(join, { w: 0.35, role: 'accent' }))
  for (const [x, y0, y1, role] of BARS) parts.push(g.glass(g.rr(x, y0, x + W, y1, 0.7), role, { outline: 0.45, glow: 0.3, glint: false }))
  return paint(parts.flat(Infinity).filter(Boolean))
}
