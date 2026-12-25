// forge/hand/brutal/check-check.mjs — two bold overlapping ticks
import { T, draw } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([T('T', 'M8.8 14.6L11.4 17.2L21 7.2', { t: 4.2, p: 1.1 }), T('G', 'M3 12.4L7.6 17.2L16.2 7.2', { t: 4.2, p: 1.1, cls: 'wm-a' })], { order: 'GT', w: 1.5, x: -0.1 })
}
