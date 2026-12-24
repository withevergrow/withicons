// forge/hand/brutal/receipt.mjs: a torn till slip with lines and a total
import { brutal, a, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WG', [p('M4.8 4.4Q4.8 2.8 6.4 2.8L17.6 2.8Q19.2 2.8 19.2 4.4L19.2 21L16.8 19L14.4 21L12 19L9.6 21L7.2 19L4.8 21Z', 'W'), a(l('M8.2 7H15.8M8.2 10.2H12.6', 1.3), c(rr(8, 13, 8, 2.8, 0.6), 'G'), l(rr(8, 13, 8, 2.8, 0.6), 1.1))])
}
