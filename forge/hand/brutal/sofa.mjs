// forge/hand/brutal/sofa.mjs — a two-seat sofa: tufted back, pink seat cushions, round arms, wooden feet
import { P, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('N', box(4.2, 18, 2.8, 3.4, 0.6), { w: 1.2 }), P('N', box(17, 18, 2.8, 3.4, 0.6), { w: 1.2 }),
    P('V', box(4, 3, 16, 12, 3)),
    I('M12 3.4V12M8.2 7V7.02M15.8 7V7.02', { w: 1.3 }),
    P('V', box(4, 13.6, 16, 5.4, 0.8)),
    P('P', box(5.6, 10.6, 6.4, 4.4, 1.2), { cls: 'wm-a', inner: true }), P('P', box(12, 10.6, 6.4, 4.4, 1.2), { cls: 'wm-a', inner: true }),
    P('V', box(1.9, 8.8, 4.4, 10.2, 2.2)), P('V', box(17.7, 8.8, 4.4, 10.2, 2.2)),
  ])
}
