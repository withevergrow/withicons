// forge/hand/brutal/avatar-dog.mjs — a brown puppy: floppy dark ears, cream muzzle, a big nose and a pink tongue.
import { P, both, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('NDCP', [
  { s: P('M12 3.4C17 3.4 19.4 6.6 19.2 11.4C19 17 16.4 20.4 12 20.4C7.6 20.4 5 17 4.8 11.4C4.6 6.6 7 3.4 12 3.4Z'), c: 'N' },
  { s: P('M10.2 17H13.8V20C13.8 22.6 10.2 22.6 10.2 20Z'), c: 'P' },
  { s: P('M12 11.6C15.4 11.6 17.4 13.6 17.2 15.6C17 18 14.6 18.8 12 17.6C9.4 18.8 7 18 6.8 15.6C6.6 13.6 8.6 11.6 12 11.6Z'), c: 'C' },
  { s: both(P('M8.4 3.8C4.6 2.4 1.6 5.4 1.8 10C2 13.4 3.2 15.8 5 15.6C7.4 15.2 7 8.8 8.4 3.8Z')), c: 'D' },
  { i: P('M9.1 9h.01M14.9 9h.01'), dot: 1.05 }, { s: join(C(9.45, 8.6, 0.35), C(15.25, 8.6, 0.35)), c: 'W', bare: true },
  { i: E(12, 13.2, 1.9, 1.3), fill: true }, { i: P('M12 14V17.2'), w: 0.95 },
], { w: 1.3 })
