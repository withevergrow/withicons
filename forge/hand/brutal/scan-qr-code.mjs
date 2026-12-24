// forge/hand/brutal/scan-qr-code.mjs — a QR card framed by scanner corners
import { art, rr, P, F } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  P('B', [['M3.6 7.6 V5.2 Q3.6 3.6 5.2 3.6 H7.6', 2.6], ['M16.4 3.6 H18.8 Q20.4 3.6 20.4 5.2 V7.6', 2.6], ['M20.4 16.4 V18.8 Q20.4 20.4 18.8 20.4 H16.4', 2.6], ['M7.6 20.4 H5.2 Q3.6 20.4 3.6 18.8 V16.4', 2.6]]),
  P('W', rr(6.2, 6.2, 11.6, 11.6, 1.4), { w: 1.2 }),
  F('V', [['M8.4 8.4 H10.4 V10.4 H8.4 Z M13.6 8.4 H15.6 V10.4 H13.6 Z M8.4 13.6 H10.4 V15.6 H8.4 Z', 0.95]]),
  F('B', [rr(12.9, 12.9, 1.4, 1.4, 0.2), rr(14.9, 14.9, 1.4, 1.4, 0.2)]),
], 'BWV')
