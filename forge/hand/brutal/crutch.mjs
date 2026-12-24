// forge/hand/brutal/crutch.mjs — an underarm crutch: padded top, twin rails, grip, rubber foot
import { art, rr, P, T } from '../../styles/_brutal-hand-5.mjs'

const o = { r: [22, 12, 12] }

export default () => art(1.3, [
  P('K', [['M12 15.4 V21', 2.6], ['M8.6 2.6 V11 Q8.6 13.2 10.6 14.6 L12 15.8 L13.4 14.6 Q15.4 13.2 15.4 11 V2.6', 2.4]], o),
  T('R', 'M8.6 8.6 H15.4', 2.5, o),
  T('B', 'M8 2 H16', 3, o),
  P('B', rr(10, 20, 4, 3, 1), o),
], 'KBRZ')
