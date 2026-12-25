// forge/hand/brutal/rainbow.mjs — a banded rainbow between two white clouds
import { P, draw, cloud } from '../../styles/_brutal-hand-2.mjs'
const arc = r => `M${12 - r} 17.4V14A${r} ${r} 0 0 1 ${12 + r} 14V17.4Z`
export default function render() {
  return draw([
    P('R', arc(9.4), { w: 1.4 }), P('Y', arc(7), { w: 1.2, inner: true }), P('B', arc(4.6), { w: 1.2, inner: true }), P('W', arc(2.2), { w: 1.2, inner: true }),
    P('W', cloud(6.6, 17.2, 0.48), { w: 1.3, cls: 'wm-a' }), P('W', cloud(17.4, 17.2, 0.48), { w: 1.3, cls: 'wm-a' }),
  ], { order: 'RYB' })
}
