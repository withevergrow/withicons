// forge/hand/brutal/avatar-bear.mjs — a honey-brown bear: round ears with cream centres, a cream muzzle, small nose and smile.
import { P, both, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('NCF', [
  { s: both(C(5.4, 5.8, 3.7)), c: 'N' }, { s: both(C(5.4, 5.8, 1.6)), c: 'C', bare: true },
  { s: E(12, 12.6, 9.2, 8.4), c: 'N' },
  { s: E(12, 16, 4.6, 3.5), c: 'C' },
  { i: P('M7.8 11.2h.01M16.2 11.2h.01'), dot: 1.1 }, { s: join(C(8.15, 10.8, 0.36), C(16.55, 10.8, 0.36)), c: 'W', bare: true },
  { i: E(12, 14.6, 1.6, 1.05), fill: true }, { i: P('M10.2 16.9C11 17.9 13 17.9 13.8 16.9'), w: 0.95 },
], { w: 1.4 })
