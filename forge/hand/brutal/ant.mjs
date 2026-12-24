// forge/hand/brutal/ant.mjs — an ant from the side: three glossy segments, bent legs, elbowed feelers
import { art, ci, el, P, I, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.3, [
  P('O', [['M10.8 13.4 L7.8 16.4 L7.6 20.4', 2.3], ['M12 13.4 V20.4', 2.3], ['M13.2 13.4 L16.2 16.4 L16.4 20.4', 2.3]], { w: 1.1 }),
  P('O', [['M16.8 8.4 L15.8 4.8 L17.8 3.2', 2.1], ['M19 8.6 L19.6 5.4 L21.6 4.4', 2.1]], { w: 1.05 }),
  P('R', el(5.9, 11, 4.1, 3.6), { r: [-14, 5.9, 11] }),
  P('R', el(11.8, 11.8, 2.9, 2.5)),
  P('R', el(17.8, 11, 3.8, 3.5)),
  F('F', [['M3.8 10.4 C4.2 9.4 5 8.8 6 8.7', 1.1]], { free: 1 }),
  I(ci(19, 10.4, 0.95)),
], 'ROF')
