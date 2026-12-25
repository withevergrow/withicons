// forge/hand/brutal/paint-bucket.mjs: open can of blue paint, dripping over the rim, with a falling drop
import { draw, s, t, e } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s('M3.4 7.4L4.8 19C5 20.6 7.4 21.4 10.4 21.4C13.4 21.4 15.8 20.6 16 19L17.4 7.4Z', 'K'),
  s('M3.4 7.2L3.8 10.4C4.4 12 6.2 11.6 6.6 13.4V15A1.5 1.5 0 0 0 9.6 15V13.6C9.8 12 12.2 12 12.4 13.2A1.5 1.5 0 0 0 15.2 13C15.4 11.6 16.8 11.6 17 10.4L17.4 7.2Z', 'B', { w: 1.3 }),
  s(e(10.4, 7, 7, 2.9), 'T'), t('M3.4 7C3.6 1 17.2 1 17.4 7', 'O', 3.1, { w: 0.9 }),
], { c: 'KBTO', s: [s('M19.4 13.6C20.8 15.6 21.6 16.8 21.6 18.2A2.2 2.2 0 0 1 17.2 18.2C17.2 16.8 18 15.6 19.4 13.6Z', 'B', { w: 1.3 })] })
