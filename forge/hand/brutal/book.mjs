// forge/hand/brutal/book.mjs: a hardback with a title plate, page block and bookmark
import { brutal, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BWYR', [p('M7.2 2.8L18.2 2.8Q19.8 2.8 19.8 4.4L19.8 21.2L7.2 21.2Q4.2 21.2 4.2 18.2L4.2 5.8Q4.2 2.8 7.2 2.8Z', 'B'), p('M19.8 16.2L7.2 16.2Q4.9 16.2 4.9 18.6Q4.9 20.6 7.2 20.6L19.8 20.6Z', 'W', 1.3), p(rr(8, 6, 8, 4.6, 0.6), 'Y', 1.3), c(rr(13, 16.8, 3, 3.2, 0), 'R'), l('M13 16.4V20.4M16 16.4V20.4', 1.1)])
}
