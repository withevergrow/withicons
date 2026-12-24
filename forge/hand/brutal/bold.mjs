// forge/hand/brutal/bold.mjs: a solid slab B with two counters
import { brutal, p, rr } from '../../styles/_brutal-hand-1.mjs'

const B = 'M5.4 3.4L13 3.4C16.4 3.4 18.6 5.2 18.6 8C18.6 9.8 17.8 11 16.4 11.7C18.4 12.3 19.6 13.8 19.6 16C19.6 19 17.4 20.8 13.8 20.8L5.4 20.8Z'

export default function render() {
  return brutal('VW', [p(B, 'V'), p(rr(9.4, 6.9, 5, 2.7, 1.2), 'W', 1.3), p(rr(9.4, 14, 5.8, 3, 1.3), 'W', 1.3)])
}
