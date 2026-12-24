// forge/hand/brutal/keyboard.mjs: white keys on a steel deck, one coloured key
import { brutal, a, p, rr } from '../../styles/_brutal-hand-1.mjs'

const K = (x, y, w, q) => p(rr(x, y, w, 2.5, 0.5), q, 1.05)

export default function render() {
  return brutal('KWPB', [p(rr(2.4, 5, 19.2, 14, 1.8), 'K'), a(...[4.9, 8.9, 12.9, 16.9].map((x, i) => K(x, 7.2, 2.4, i ? 'W' : 'P')), ...[4.9, 8.9, 12.9, 16.9].map((x, i) => K(x, 10.8, 2.4, i > 2 ? 'B' : 'W')), K(7.4, 14.4, 9.2, 'W'))])
}
