// forge/hand/brutal/hot-dog.mjs — a sausage in a split bun with a mustard zigzag
import { art, rr, P, F } from '../../styles/_brutal-hand-5.mjs'

const o = { r: [-35, 12, 12] }

export default () => art(1.4, [
  P('N', rr(3.4, 5.6, 17.2, 7.4, 3.6), o),
  P('N', rr(3.4, 11.2, 17.2, 7.6, 3.6), o),
  P('R', rr(1.6, 9.2, 20.8, 5.4, 2.7), o),
  F('Y', [['M4.6 12.6 L6.8 10.9 L9.2 12.9 L11.8 10.9 L14.4 12.9 L17 10.9 L19.2 12.6', 1.25]], o),
  F('C', [['M6.6 7.4 H11.6', 1]], { ...o, free: 1 }),
], 'NRY')
