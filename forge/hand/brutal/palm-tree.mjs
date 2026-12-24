// forge/hand/brutal/palm-tree.mjs — a palm on a sand island: curved ringed trunk, five drooping fronds, two coconuts
import { P, I, draw, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', 'M3.4 21.4C4.2 18.6 7.4 17.4 11 17.4C15 17.4 18.6 18.6 19.4 21.4Z'),
    P('N', 'M9 18.8C10.6 15.4 11 12 10.8 8.4L13.6 8.2C14 12 13.4 15.8 12.4 18.8Z', { in: [I('M10.6 11.4L14 12.1M9.8 14.9L13.6 15.6', { w: 1 })] }),
    P('G', 'M12 8.2C14 7 18.4 8 19 14.6C16.2 14.6 13 12 12 8.2Z', { cls: 'wm-a' }),
    P('G', 'M12.4 8.2C10.4 6.8 5.6 7.6 5 14C8 14 11.2 12 12.4 8.2Z', { cls: 'wm-a' }),
    P('G', 'M11.8 8.4C13.2 3.8 19.4 2.6 22 8.8C18.6 7.6 14.8 9.4 11.8 8.4Z', { cls: 'wm-a' }),
    P('G', 'M12.6 8.4C11.4 3.6 4.8 2.4 2 8.6C5.4 7.4 9.4 9.4 12.6 8.4Z', { cls: 'wm-a' }),
    P('O', ell(10.8, 9.8, 1.5), { w: 1.1 }), P('O', ell(13.8, 9.9, 1.5), { w: 1.1 }),
  ], { w: 1.25, order: 'GNY' })
}
