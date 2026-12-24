// forge/hand/brutal/vr-headset.mjs: goggles with one shiny visor, side pads and a head strap
import { draw, s, t, i, l, A, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M4.8 9.4C5.6 3.4 18.4 3.4 19.2 9.4', 'K', 3.8), s(r(1.8, 10, 4, 6.4, 1.2), 'P'), s(r(18.2, 10, 4, 6.4, 1.2), 'P'),
  s('M7.6 7.4H16.4A3.4 3.4 0 0 1 19.8 10.8V15.8A3.4 3.4 0 0 1 16.4 19.2H15.4C14 19.2 13.4 17 12 17C10.6 17 10 19.2 8.6 19.2H7.6A3.4 3.4 0 0 1 4.2 15.8V10.8A3.4 3.4 0 0 1 7.6 7.4Z', 'V'),
  A(i('M7.2 9.8H16.8A1.4 1.4 0 0 1 18.2 11.2V13.4A1.4 1.4 0 0 1 16.8 14.8H7.2A1.4 1.4 0 0 1 5.8 13.4V11.2A1.4 1.4 0 0 1 7.2 9.8Z', 'T')), A(l('M8 13L9.4 11.6M10.4 13L11.8 11.6', 1, { fill: 'W' })),
], { c: 'VTK' })
