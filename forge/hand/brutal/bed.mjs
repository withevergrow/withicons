// forge/hand/brutal/bed.mjs — a bed from the side: wooden headboard, plump pillow, a big blue blanket over the mattress
import { P, C, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('N', box(2, 4.6, 2.9, 16.8, 1), { w: 1.3 }), P('N', box(19.4, 10.4, 2.6, 11, 1), { w: 1.3 }),
    P('W', box(4.9, 8.6, 6.2, 5.4, 2), { w: 1.3, in: [] }),
    P('W', 'M4.9 13.2H11V17.8H4.9Z', { w: 1.3 }),
    P('B', 'M9.2 12.4A2.4 2.4 0 0 1 11.6 10H16.8A2.6 2.6 0 0 1 19.4 12.6V17.8H9.2Z', { w: 1.4, cls: 'wm-a', in: [C('T', 'M9.2 14.6H19.4V17.8H9.2Z')] }),
    P('N', box(4.9, 16.8, 14.5, 2.7, 0), { w: 1.3 }),
  ], { order: 'BWNT' })
}
