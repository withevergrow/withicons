// forge/hand/coquette/chart-gantt.mjs — a rose axis (left spine and baseline) with three staggered satin task bars,
// blush, rose and blush, stepping down to the right, and a small bow tied on the top bar's end.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.tube('M3.4 2.8 V20.6 H21.4', 1.5), { plate: 'K', ow: 0.35 }),
    k.body(k.pill(5.2, 3.8, 13.6, 8), { plate: 'A' }),
    k.rose(k.pill(9.2, 9.6, 17.8, 13.8), { plate: 'A' }),
    k.body(k.pill(13, 15.2, 21.4, 19.4), { plate: 'A' }),
    k.bow(13.6, 4.6, 0.5, 18),
  ]].flat(Infinity).filter(Boolean))
}
