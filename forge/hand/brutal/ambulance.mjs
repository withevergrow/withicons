// forge/hand/brutal/ambulance.mjs — an ambulance side view: siren, red cross, red stripe, windscreen, wheels
import { P, C, draw, box, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('B', box(9.2, 2.8, 4, 3.4, 1), { w: 1.2, cls: 'wm-s' }),
    P('W', 'M3.4 5.4H14.8A1.4 1.4 0 0 1 16.1 6.2L17.8 9.6L20.9 11.2A1.8 1.8 0 0 1 21.9 12.8V17A1.4 1.4 0 0 1 20.5 18.4H3.4A1.4 1.4 0 0 1 2 17V6.8A1.4 1.4 0 0 1 3.4 5.4Z', { w: 1.5, in: [C('R', 'M2 14H22V16H2Z')] }),
    P('T', 'M12.6 7.6H14.6L16.6 11.4H12.6Z', { w: 1.1, inner: true }),
    C('R', 'M6 7H7.8V8.8H9.6V10.6H7.8V12.4H6V10.6H4.2V8.8H6Z'),
    P('K', ell(7, 18.4, 2.6), { w: 1.7 }), P('K', ell(17, 18.4, 2.6), { w: 1.7 }),
  ], { order: 'WRTBK' })
}
