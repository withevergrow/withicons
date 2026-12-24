// forge/hand/brutal/qr-code.mjs: three finder squares and chunky modules on one label
import { brutal, p, c, rr } from '../../styles/_brutal-hand-1.mjs'

const F3 = [[5.2, 5.2], [13.4, 5.2], [5.2, 13.4]]

export default function render() {
  return brutal('WB', [p(rr(2.6, 2.6, 18.8, 18.8, 2), 'W'), ...F3.flatMap(([x, y]) => [c(rr(x, y, 5.4, 5.4, 0.5), 'I'), c(rr(x + 1.1, y + 1.1, 3.2, 3.2, 0.2), 'B')]), ...[[13.4, 13.4], [17, 13.4], [15.2, 15.2], [13.4, 17], [17, 17]].map(([x, y]) => c(rr(x, y, 1.8, 1.8, 0), 'I'))])
}
