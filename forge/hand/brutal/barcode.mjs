// forge/hand/brutal/barcode.mjs: a printed label with bars of different widths
import { brutal, p, t, c, s, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WR', [p(rr(2.6, 4.6, 18.8, 14.8, 1.6), 'W'), ...[[5, 1.4], [7.4, 0.8], [9.2, 2], [12.2, 0.8], [14, 1.4], [16.4, 0.8], [18, 1]].map(([x, k]) => c(rr(x, 7.2, k, 9.6, 0), 'I')), s(t('M2.8 12H21.2', 'R', 1.2, 0.95))])
}
