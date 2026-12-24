// forge/hand/brutal/usb.mjs — a USB plug seen face on: metal shell with two windows, blue grip with the trident, cable.
import { P, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('BK', [
  { t: P('M12 18V21.2'), w: 4.2, c: 'K' },
  { s: R(7, 2.1, 10, 8, 0.7), c: 'K' },
  { i: P('M9.2 4.4H10.8V6H9.2ZM13.2 4.4H14.8V6H13.2Z'), fill: true },
  { s: P('M5.4 8.4H18.6Q19.7 8.4 19.7 9.5V15.6Q19.7 19.6 15.7 19.6H8.3Q4.3 19.6 4.3 15.6V9.5Q4.3 8.4 5.4 8.4Z'), c: 'B' },
  { t: P('M12 11.6V16.6M12 15.4L9.4 14V12.8M12 14.4L14.6 13.2V12.4'), w: 1.1, c: 'W', bare: true },
  { s: C(12, 16.9, 1).concat(C(9.4, 12.4, 0.8), P('M13.8 11.2H15.4V12.8H13.8ZM12 9.9L13.1 11.8H10.9Z')), c: 'W', bare: true },
], { w: 1.35, at: [0.97, 0, -0.2] })
