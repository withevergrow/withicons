// forge/hand/brutal/spell-check.mjs: two letters approved by a bold green tick
import { draw, t, bigA } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([t(bigA(2.6, 3.4, 7.6, 10.6), 'V', 3.5, { w: 1 }), t('M13.8 3.2V14H16.4C18.8 14 20 13 20 11.2C20 9.5 18.8 8.4 16.4 8.4H13.8M13.8 3.2H16C18 3.2 19.2 4.2 19.2 5.8C19.2 7.4 18 8.4 16 8.4', 'P', 3.1, { w: 0.9 })],
  { c: 'VPG', s: [t('M9.6 17.4L13.2 20.8L21 13.8', 'G', 4.2)] })
