// forge/hand/brutal/megaphone.mjs: a bullhorn with a flared mouth, handle and sound
import { brutal, p, l, c, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('RKWP', [p(po('7 13 10.8 13 11.8 20.4 8.4 20.4', [0, 0, 1, 1]), 'K', 1.4), p('M4.6 7.8L9 7.8L17.4 3.4L17.4 18.2L9 14.2L4.6 14.2Q2.8 14.2 2.8 12.4L2.8 9.6Q2.8 7.8 4.6 7.8Z', 'R'), c('M4.6 8.55L8.3 8.55L8.3 13.45L4.6 13.45Q3.55 13.45 3.55 12.4L3.55 9.6Q3.55 8.55 4.6 8.55Z', 'W'), l('M8.8 8.2V13.8', 1.3), p(rr(16.4, 2.8, 3, 16, 1.4), 'K', 1.4)])
}
