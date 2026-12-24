// forge/hand/brutal/folder-pen.mjs — a folder with a full pencil laid over its corner
import { art, rr, P, S } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('O', 'M2.8 7 V5.4 Q2.8 3.8 4.4 3.8 H8.4 L10.8 6.4 H19 Q20.8 6.4 20.8 8.2 V12 H2.8 Z'),
  P('Y', rr(2.8, 8.2, 18, 11.6, 1.8)),
  S(P('N', 'M10.6 21.8 L11.8 17.6 L14.8 20.6 Z', { w: 1.15 }), P('O', 'M11.8 17.6 L18.4 11 L21.4 14 L14.8 20.6 Z', { w: 1.15 }), P('P', 'M18 11.4 L19 10.4 Q20.2 9.2 21.4 10.4 L22 11 Q23.2 12.2 22 13.4 L21 14.4 Z', { w: 1.15 })),
], 'YONPK')
