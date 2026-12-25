// forge/hand/brutal/avatar-cat.mjs — an orange tabby: pink inner ears, three brow stripes, white muzzle and fine whiskers.
import { P, both, C, E, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('OPWY', [
  { s: P('M3.4 2.6L9 5.4C11 4.8 13 4.8 15 5.4L20.6 2.6L20.6 12C20.6 17.6 17 20.8 12 20.8C7 20.8 3.4 17.6 3.4 12Z'), c: 'O' },
  { s: both(P('M5.4 5.4L8 6.8L5.6 9.4Z')), c: 'P', bare: true },
  { i: P('M12 5.8V8.4M9.6 6.4V7.8M14.4 6.4V7.8'), w: 1 },
  { s: E(12, 16.2, 4.6, 3.2), c: 'W', bare: true },
  { i: P('M8 11.8h.01M16 11.8h.01'), dot: 1.05 }, { s: join(C(8.35, 11.4, 0.35), C(16.35, 11.4, 0.35)), c: 'W', bare: true },
  { s: P('M10.7 14H13.3L12 15.6Z'), c: 'P', o: 0.7 }, { i: P('M9.6 16.6C10.4 17.8 11.6 17.6 12 16.4C12.4 17.6 13.6 17.8 14.4 16.6'), w: 0.8 },
  { i: both(P('M1.4 13.6L5.6 14.4M1.8 17.4L5.8 16.6')), w: 0.95, out: true },
], { w: 1.35 })
