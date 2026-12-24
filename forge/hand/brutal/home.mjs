// forge/hand/brutal/home.mjs: a cottage with a chimney, big roof and a door with a knob
import { brutal, p, t, c, ci, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('YRBN', [p(rr(15.8, 2.8, 3.2, 7, 0.4), 'N', 1.4), p(po('5 10 12 4.4 19 10 19 20.8 5 20.8', [0, 0, 0, 1.6, 1.6]), 'Y'), t('M3.2 11.2L12 4L20.8 11.2', 'R', 2.2, 1.25), p('M9.4 20.8L9.4 15.6A2.6 2.6 0 0 1 14.6 15.6L14.6 20.8Z', 'B', 1.4), c(ci(13.1, 17.6, 0.5), 'Y')])
}
