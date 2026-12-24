// forge/hand/coquette/wifi-low.mjs — only the lowest arc and its heart are lit in ribbon red; the two outer arcs are unlit, a faint flat rose
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const arc = r => { const c = Math.SQRT1_2 * r; return `M${12 - c} ${18.4 - c} A${r} ${r} 0 0 1 ${12 + c} ${18.4 - c}` }

export default function render() {
  return paint([
    k.fill(k.tube(`${arc(9.1)} ${arc(13.3)}`, 2.5), 'c2', { op: 0.38 }),
    k.satin(k.tube(arc(4.9), 2.5), { plate: 'K' }),
    k.heart(12, 18.7, 4.4, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
