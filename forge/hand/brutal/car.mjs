// forge/hand/brutal/car.mjs: a side-on hatchback with two windows, lamp and hubbed wheels
import { brutal, p, l, c, ci, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('RTYK', [p('M2.6 12.8Q2.6 11 4.4 10.8L5.6 10.6L7.6 6.2Q8 5.4 9 5.4L14.2 5.4Q15 5.4 15.5 6L18.8 10.6L20 10.9Q21.6 11.3 21.6 13L21.6 16.4Q21.6 17.6 20.4 17.6L3.8 17.6Q2.6 17.6 2.6 16.4Z', 'R'), c('M7.4 10.7L8.8 7.6Q9 7.1 9.6 7.1L11.1 7.1L11.1 10.7ZM12.6 7.1L13.7 7.1Q14.2 7.1 14.5 7.5L16.8 10.7L12.6 10.7Z', 'T'), l('M7.4 10.7L8.8 7.6Q9 7.1 9.6 7.1L11.1 7.1L11.1 10.7ZM12.6 7.1L13.7 7.1Q14.2 7.1 14.5 7.5L16.8 10.7L12.6 10.7Z', 1.05), p(rr(18.8, 12.4, 2.4, 1.9, 0.6), 'Y', 1), l('M10.8 13.4H12.2', 1.1), p(ci(7.2, 17.6, 2.5), 'K', 1.6), p(ci(16.8, 17.6, 2.5), 'K', 1.6)])
}
