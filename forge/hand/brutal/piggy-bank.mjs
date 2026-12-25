// forge/hand/brutal/piggy-bank.mjs — a pink piggy bank, ear and snout facing right, a gold coin dropping in
import { P, T, C, I, draw, box, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', ell(11, 4.2, 2.6), { w: 1.3, cls: 'wm-a' }),
    T('P', 'M4.2 11.4C2.6 11.6 1.8 10.4 2.5 9.2', { t: 2.6, p: 0.8 }),
    P('P', box(5.4, 15, 4.2, 6.6, 0.8)), P('P', box(13.6, 15, 4.2, 6.6, 0.8)),
    P('P', 'M11.4 6.2C13 6.2 14.4 6.5 15.6 7.1L18.6 5.6V9.1C19.3 9.8 19.8 10.6 20 11.4H21.2A.8 .8 0 0 1 22 12.2V15.2A.8 .8 0 0 1 21.2 16H19.4C17.8 17.9 14.8 18.8 11.4 18.8C6.8 18.8 3.4 16.2 3.4 12.5C3.4 8.8 6.8 6.2 11.4 6.2Z', { w: 1.5 }),
    I('M8.6 8.9H13.2', { w: 1.6 }), I(ell(17, 11.4, 1), { f: 1 }), C('W', ell(6.6, 11.8, 0.7, 1.1)),
  ], { order: 'PYW' })
}
