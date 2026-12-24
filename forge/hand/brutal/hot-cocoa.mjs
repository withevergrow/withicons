// forge/hand/brutal/hot-cocoa.mjs — a red mug of cocoa with marshmallows, a white heart and a curl of steam.
import { P, rot, E, R, heart, join, draw } from '../../styles/_brutal-hand-3.mjs'

const steam = x => P(`M${x} 6.6C${x - 2} 5 ${x + 2} 3.8 ${x} 2.2`)
export default () => draw('RDWKP', [
  { t: join(steam(8), steam(13.4)), w: 2.7, o: 1, c: 'K' },
  { t: P('M16.6 12.4H18.4C21.8 12.4 21.8 18 18.4 18H16.6'), w: 3.8, c: 'R' },
  { s: P('M3 10.4H18V17.4C18 20.4 16.4 21.8 13.8 21.8H7.2C4.6 21.8 3 20.4 3 17.4Z'), c: 'R' },
  { s: E(10.5, 10.6, 7.9, 2.9), c: 'D' },
  { s: rot(R(6.2, 8.2, 3.8, 3.4, 1), -12, 8, 10), c: 'W' }, { s: rot(R(10.6, 7.8, 3.8, 3.4, 1), 14, 12.4, 9.6), c: 'P' },
  { s: heart(10.5, 17.2, 4.4), c: 'W', bare: true },
], { w: 1.25 })
