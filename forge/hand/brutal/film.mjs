// forge/hand/brutal/film.mjs: a strip with real sprocket holes and one lit frame
import { brutal, p, c, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VKY', [p(rr(2.6, 4, 18.8, 16, 1.6), 'K'), ...[4.6, 8.7, 12.8, 16.9].flatMap(x => [c(rr(x, 5.6, 2.3, 1.8, 0.4), 'I'), c(rr(x, 16.6, 2.3, 1.8, 0.4), 'I')]), p(rr(2.6, 8.9, 18.8, 6.2, 0), 'V', 1.3), p(po('10.4 10 10.4 14 14.2 12', 0.4), 'Y', 1.1)])
}
