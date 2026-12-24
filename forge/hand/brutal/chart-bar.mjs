// forge/hand/brutal/chart-bar.mjs — three chunky bars of different height on an ink baseline
import { P, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', box(3.4, 11.4, 5.2, 9.4, 0.8), { w: 1.5 }), P('P', box(15.4, 7.6, 5.2, 13.2, 0.8), { w: 1.5, cls: 'wm-a' }), P('B', box(9.4, 2.9, 5.2, 17.9, 0.8), { w: 1.5, cls: 'wm-a' }),
    I('M2.2 20.8H21.8', { w: 1.6, sil: true }),
  ], { order: 'BPY' })
}
