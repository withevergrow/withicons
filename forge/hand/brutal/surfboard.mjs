// forge/hand/brutal/surfboard.mjs — a longboard with centre stringer and two bold bands
import { art, P, L, F } from '../../styles/_brutal-hand-5.mjs'

const o = { r: [36, 12, 12] }

export default () => art(1.5, [
  P('T', 'M12 0.6 C15.4 4 16.6 8.4 16.6 12.4 C16.6 16.6 15.6 20.2 14 22.6 Q12 23.6 10 22.6 C8.4 20.2 7.4 16.6 7.4 12.4 C7.4 8.4 8.6 4 12 0.6 Z', o),
  P('P', 'M0 5.8 H24 V8.6 H0 Z', { in: 1, w: 1.15, ...o }),
  P('Y', 'M0 16.4 H24 V19.2 H0 Z', { in: 1, w: 1.15, ...o }),
  L('M12 1 V23', 1, { in: 1, ...o }),
  F('W', [['M9.7 10.6 V14', 0.95]], { free: 1, ...o }),
], 'TYP')
